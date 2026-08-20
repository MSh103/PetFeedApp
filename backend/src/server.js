const express = require('express');
const app = express();

app.get("/", (req, res) => {
        res.json({success: true}).status(200);
});

async function start()
{
        app.listen(3000, () => {
                console.log("Server Started on port 3000");
        });
}

start();