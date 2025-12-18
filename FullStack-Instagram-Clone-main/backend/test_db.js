const mongoose = require("mongoose");
require("dotenv").config();

const url = process.env.MONGODB_URL;

console.log("Testing DB existence...");
if (!url) {
    console.error("ERROR: MONGODB_URL is missing from .env");
    process.exit(1);
}

// Mask password for safety in logs
const maskedUrl = url.replace(/(mongodb(?:\+srv)?:\/\/[^:]+:)([^@]+)(@.+)/, "$1****$3");
console.log(`Attempting to connect to: ${maskedUrl}`);

mongoose.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000 // 5 second timeout
})
    .then(() => {
        console.log("SUCCESS: Database connected!");
        process.exit(0);
    })
    .catch((err) => {
        console.error("FAILURE: Connection error:");
        console.error(err.message);
        process.exit(1);
    });
