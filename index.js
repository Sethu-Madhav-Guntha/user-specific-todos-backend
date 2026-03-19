import express from "express";

const app = express();

app.listen(3500, ()=>{
    console.log("App is Listening at Port: 3500");
});

app.get("/", (req, res)=>{
    res.send("At Home Route");
});