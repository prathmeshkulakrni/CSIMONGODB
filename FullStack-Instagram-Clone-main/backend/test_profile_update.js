const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/v1';

async function testUpdate() {
    try {
        // 1. Signup
        const uniqueId = Date.now();
        const user = {
            userName: `user_${uniqueId}`,
            fullName: "Test User",
            email: `test_${uniqueId}@example.com`,
            password: "password123"
        };
        console.log("Signing up...", user.userName);
        await axios.post(`${BASE_URL}/signup`, user);

        // 2. Login
        console.log("Logging in...");
        const loginRes = await axios.post(`${BASE_URL}/login`, {
            userName: user.userName,
            password: user.password
        });

        const token = loginRes.data.token;
        console.log("Got token");

        // 3. Update Profile (Bio only)
        console.log("Updating profile...");
        // API expects FormData logic in frontend, but here we can send JSON if backend supports it OR use standard body
        // Backend accesses req.body.gender etc.
        const updateRes = await axios.post(`${BASE_URL}/editProfile`, {
            gender: "male",
            about: "I am a test user updated bio"
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log("Update response:", updateRes.data);

    } catch (error) {
        console.error("Test Failed:");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

testUpdate();
