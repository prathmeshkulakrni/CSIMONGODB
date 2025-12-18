const axios = require('axios');

async function testSignup() {
    try {
        const response = await axios.post('http://localhost:5000/api/v1/signup', {
            userName: "testuser_" + Date.now(),
            fullName: "Test User",
            email: "testuser" + Date.now() + "@example.com",
            password: "password123"
        });
        console.log("Response:", response.data);
    } catch (error) {
        if (error.response) {
            console.log("Error Response Status:", error.response.status);
            console.log("Error Response Data:", error.response.data);
        } else {
            console.log("Error:", error.message);
        }
    }
}

testSignup();
