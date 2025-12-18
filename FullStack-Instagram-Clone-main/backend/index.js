const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const fileupload = require("express-fileupload");

require("dotenv").config();

const app = express();

app.use(cors(
    {
        origin: ["https://insta-clone-mern.vercel.app", "http://localhost:3000", "http://localhost:3001", "http://localhost:4000", "http://localhost:5173", "http://localhost:3002"],
        methods: ["POST", "GET", "PUT"],
        credentials: true
    }
));

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 5000;

//connect database
require("./config/database").connectDb();

//help in interacting with express js file
app.use(fileupload({
    useTempFiles: true
}))

//connect to cloudinary
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

app.get("/", (req, res) => {
    res.send("Hello Jee");
})

// Create uploads directory if it doesn't exist
const fs = require('fs');
const path = require('path');
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Serve static files
app.use('/uploads', express.static(uploadDir));

//routes
const user = require("./routes/user");
app.use("/api/v1", user);


app.listen(PORT, () => {
    console.log(`App is running on the port ${PORT}`);
})