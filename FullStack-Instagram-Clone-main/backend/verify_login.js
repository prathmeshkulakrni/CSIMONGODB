const axios = require('axios');
async function verify() {
    try {
        const res = await axios.post('http://localhost:5000/api/v1/login', {
            userName: 'testuser_1766037234290', // From previous step
            password: 'password123'
        });
        if (res.data.success) {
            console.log("LOGIN_SUCCESS: " + res.data.token.substring(0, 10) + "...");
        } else {
            console.log("LOGIN_FAILED");
        }
    } catch (e) {
        console.log("LOGIN_ERROR: " + e.message);
    }
}
verify();
