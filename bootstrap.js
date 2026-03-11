const express = require("express");
const app = express();
const PORT = 4000;

//GET Library bootstrap from node_modules
app.use(
    "/bootstrap",
    express.static(__dirname + "/node_modules/bootstrap/dist"),
);
//GET File bootstrap.html
app.get("/", (req,res) => {
    res.sendFile(__dirname + "/public/bootstrap.html");
});
//Startup Server NodeJS
app.listen(PORT, () => {
    console.log(`Server is 
        running with: http://localhost:${PORT}`);
})