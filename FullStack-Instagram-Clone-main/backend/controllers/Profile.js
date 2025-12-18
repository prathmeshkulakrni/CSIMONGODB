const Profile = require("../models/Profile");
const cloudinary = require('cloudinary');
const User = require("../models/User");
const path = require('path');

function isFileSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

// Local file upload helper
async function uploadToLocal(file) {
    const fileName = `${Date.now()}_${file.name}`;
    const uploadPath = path.join(__dirname, '..', 'uploads', fileName);

    // Note: file.mv is provided by express-fileupload
    return new Promise((resolve, reject) => {
        file.mv(uploadPath, (err) => {
            if (err) reject(err);
            else resolve(`/uploads/${fileName}`);
        });
    });
}

exports.editAdditionalDetails = async (req, res) => {
    try {
        //1. extract data
        const { gender, dateOfBirth, about } = req.body;
        const file = req.files?.dp;


        //2. validatation
        //2. validation - REMOVED STRICT CHECK to allow partial updates

        //validation on image
        const supportedTypes = ["jpeg", "jpg", "png"];
        if (file) {
            const fileType = file ? file.name.split('.').pop().toLowerCase() : "";
            //console.log(fileType);

            //check wether the file is supported or not 
            if (!isFileSupported(fileType, supportedTypes)) {
                return res.status(400).json({
                    success: false,
                    message: "File type not supported"
                })
            }
        }


        //3. extract the current user from token
        const token = req.user;
        //validate
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Invalid token",
            })
        }

        //4. update the details in Profile models
        const updateFields = {};
        if (gender) updateFields.gender = gender;
        if (dateOfBirth) updateFields.dateOfBirth = dateOfBirth;
        if (about) updateFields.about = about;

        const updateProfile = await Profile.findOneAndUpdate(
            { user: token.id },
            updateFields,
            { new: true });

        //5. check where profile model is upated or not
        if (!updateProfile) {
            console.log("Profile not found for user:", token.id);
            return res.status(400).json({
                success: false,
                message: "User profile not updated in Profile model"
            })
        }

        //6. update the user db -> NO NEED OF UPDATING THE USER MODEL.  

        //upload the file to local storage (replacing Cloudinary)
        if (file) {
            // Use BASE_URL logic or relative path. 
            // Ideally we store full URL or just path. Let's store full URL using request header for host.
            // But for simplicity, we'll store the relative path and let frontend specific logic handle it or store absolute if possible.
            // Using absolute localhost URL for now to be safe with current frontend.

            try {
                const relativePath = await uploadToLocal(file);
                const protocol = req.protocol;
                const host = req.get('host');
                const fullUrl = `${protocol}://${host}${relativePath}`;

                const user = await User.findByIdAndUpdate(
                    token.id,
                    {
                        image: fullUrl
                    },
                    { new: true }
                );
            } catch (err) {
                console.log("Local upload failed:", err);
                return res.status(500).json({
                    success: false,
                    message: "Error occured while uploading dp locally"
                })
            }
        }


        //return the success response
        return res.status(200).json({
            success: true,
            message: "User's additional Details has been updated",
            data: updateProfile,
        })
    }
    catch (error) {
        console.log("Error in editAdditionalDetails:", error);
        return res.status(500).json({
            success: false,
            message: "Error occurred in updating the User's additinal detial ",
            error: error.message
        })
    }
}