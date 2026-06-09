const express = require('express');

const app = express();

app.use(express.json());

app.get('/test', (req, res) => {

    let name = "Shivam";
    let age = 25;

    console.log("API Called");

    let result = {
        success: true,
        name: name,
        age: age,
        message: "Breakpoint Test Successful"
    };

    res.json(result);
});

app.listen(4000, () => {
    console.log('Server Running On Port 4000');
});