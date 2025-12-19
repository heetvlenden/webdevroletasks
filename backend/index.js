const express = require("express");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT;
require('dotenv').config();

const cookieparser=require("cookie-parser");
const dbConnect = require("./config/database");
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json);
app.use(cookieparser());




app.get('/', (req, res) => {
    res.send("Sanity check Successfully");
})
dbConnect();
app.listen(PORT, () => {
    console.log(`APP IS RUNNING ON PORT ${PORT}`)
});
