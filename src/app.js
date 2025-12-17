const express = require("express");
const testRoutes = require("./routes/test.routes");
const app = express();
app.use(express.json());

app.use("/api", testRoutes);

app.get("/", (req, res) =>{
    res.json({message:"Rat api is alive"});
});

module.exports = app;