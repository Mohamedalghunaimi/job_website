const { cloudinaryWithImage } = require("../methods/cloudinary")
const { generateToken, verifyToken } = require("../methods/token")
const { Company } = require("../models/company.model")
const bcrypt = require("bcryptjs")
const companyRegister = async(req,res)=> {
    const {email,name,password} = req.body
    if(!req.file||!email||!name||!password) {
        return res.json({
            success:false,
            message:"missing details"
        })
    }
    try {
        const company = await Company.findOne({email})
        if(company) {
            return res.json({
                success:false,
                message:"company is already exist"
            })
        }
        const image = await cloudinaryWithImage(req.file.path)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newCompany = new Company({
            name,email,password:hashedPassword,
            image
        })
        const savedCompany = await newCompany.save();
        const token = await generateToken(savedCompany._id)
        res.json({
            success:true,
            token
        })
    } catch (error) {
        console.log(error)
    }
}
const companyLogin = async(req,res)=> {
    const {email,password} = req.body
    try {
        const company = await Company.findOne({email})
        if(!company) {
            return res.json({
                success:false,
                message:"company is not exist"
            })
        }
        const isMatch = await bcrypt.compare(password,company.password)
        if(!isMatch) {
            return res.json({
                success:false,
                message:"invalid inputs"
            })
        }
        const token = await generateToken(company._id)
        res.json({
            success:true,
            token
        })
    } catch (error) {
        console.log(error)
    }
}
const protectRoutesC = async(req,res,next)=> {
    const {token} = req.headers
    console.log(token)
    try {
        const id = await verifyToken(token)
        if(!id) {
            return res.json({
                success:false,
                message:"not authorized !"
            })
        }
        req.companyId = id
        next()
    } catch (error) {
        console.log(error)
    }
}
const companyData = async(req,res) => {
    try {
        if(!req.companyId) {
            return res.json({
                success:false,
                message:"not authorized !"
            })
        }
        const company = await Company.findById(req.companyId).select("-password")
        return res.json({
            success:true,
            company
        })
    } catch (error) {
        console.log(error)
    }
}
module.exports = {
    companyRegister,
    companyLogin,
    protectRoutesC,
    companyData
}