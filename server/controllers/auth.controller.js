const { cloudinaryWithFile } = require("../methods/cloudinary")
const { User } =require("../models/user.model")
const bcrypt = require("bcryptjs")
const register = async(req,res) => {
    const {name,email,password} = req.body
    if(!name||!email||!password) {
        return res.json({
            success:false,
            message:"missing details"
        })
    }
    try {
        const user = await User.findOne({email})
        if(user) {
            return res.json({
                success:false,
                message:"user is exists"
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({
            name,
            email,
            password:hashedPassword
        })
        await newUser.save();
        res.json({
            success:true,
            message:"Then , login !"
        })
    } catch (error) {
        console.log(error)
    }
}
const protectRoutes = (req,res,next) => {
    if(!req.user) {
        return res.json({
            success:false,
            message:"not authorized"
        })
    }
    next()
}
const userData = async(req,res)=> {
    try {
        const user = await User.findById(req.user._id).select("-email -password")
        res.json({
            success:true,
            user
        })
    } catch (error) {
        console.log(error)
    }

}
const logout = async(req,res)=> {
    try {
        req.logout((error)=> {
            if(error) {return res.json({success:true,message:error.message})}
            return res.json({
                success:true,
                message:"you loged out successfully"
            })
        })
    } catch (error) {
        
    }
}
const updateUser = async(req,res)=> {
    if(!req.file) {
        return res.json({
            success:false,
            message:"missing details"
        })
    }
    try {
        const resumeUrl = await cloudinaryWithFile(req.file.path)
        const updatedUser = await User.findByIdAndUpdate(req.user._id,{
            resumeUrl
        },{new:true}).select("-password")
        res.json({
            success:true,
            updatedUser
        })
    } catch (error) {
        console.log(error)
    }

}
module.exports = {
    register,
    userData,
    protectRoutes,
    logout,
    updateUser

}

