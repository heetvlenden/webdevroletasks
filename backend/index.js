const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

const PORT = process.env.PORT || 4000;
const router = require("./routes/route");
const cookieParser = require("cookie-parser");
const dbConnect = require("./config/database");

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());   
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Sanity check Successfully");
});

app.use("/api/v1", router); 

dbConnect();

app.listen(PORT, () => {
  console.log(`APP IS RUNNING ON PORT ${PORT}`);
});
