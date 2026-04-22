const mongoose = require("mongoose")
require("dotenv").config()
const main = async()=> {
    await mongoose.connect(process.env.db_url)
}
const userSchema = new mongoose.Schema({
    name :{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        isEmail:true
    },
    password:{
        type:String
    },
    image:{
        type:String,
        default :"https://th.bing.com/th/id/R.b2b34517339101a111716be1c203f354?rik=e5WHTShSpipi3Q&pid=ImgRaw&r=0"
    },
    resumeUrl :{
        type:String,
        
    }

})
const User = mongoose.model('User',userSchema)

module.exports = {
    User,main
}