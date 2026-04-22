const passport = require("passport")
const { register, protectRoutes, userData, logout, updateUser } = require("../controllers/auth.controller")
const { User } = require("../models/user.model")
const { upload, fileUpload } = require("../methods/multer")
require("dotenv").config()
const authRouter = require("express").Router()
authRouter.route("/register").post(register)
authRouter.route("/login").post(async(req,res,next)=> {
  passport.authenticate("local",async(err,user,info)=> {
    if(err) return res.json({success:false,message:err.message})
    if(!user) return res.json({success:false,message:info.message})
    try {
        req.logIn(user,(err)=> {
          if(err) return res.json({success:false,message:err.message})
          else return res.json({success:true,user})
        })
    } catch (error) {
      console.log(error)
    }
  })(req,res,next)

})
authRouter.route('/google').get(passport.authenticate('google', { scope: ['profile',"email"] }));
authRouter.route("/google/callback").get(passport.authenticate('google'),
  function(req, res) {
    res.redirect(`${process.env.client_url}`);
  });
authRouter.route("/user-data").get(protectRoutes,userData)
authRouter.route("/logout").get(protectRoutes,logout)
authRouter.route("/update-user").post(protectRoutes,fileUpload.single("file"),updateUser)


module.exports = {
    authRouter
}