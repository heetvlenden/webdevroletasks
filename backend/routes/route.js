const express = require('express');
const router = express.Router();
const {signup,signin,logout}=require("../controllers/auth");
const { getProfile } = require("../controllers/user_ctrl");
const {auth} = require("../middlewares/auth"); 

router.post('/signup', signup);
router.post('/login', signin);
router.post("/logout", logout);
 router.get("/profile",auth, getProfile);
module.exports=router;