
const cloudinary = require('cloudinary').v2;
require("dotenv").config()

cloudinary.config({
  cloud_name: process.env.cloud_name,
  api_key: process.env.api_key,
  api_secret: process.env.api_secret,
});
const cloudinaryWithImage = async(path)=> {
    try {
        const result = await cloudinary.uploader.upload(path, {
          folder: 'my_folder', // اختياري: اسم المجلد في Cloudinary
        })
        return result.secure_url
    } catch (error) {
        console.log(error)
    }
}
const cloudinaryWithFile = async (path)=> {
  try {
    
        const result = await cloudinary.uploader.upload(path, {
          resource_type:"raw" ,
          type:"upload",
          access_mode: "public"
        })
        return result.secure_url
  } catch (error) {
    console.log(error)
  }
}
module.exports = {
    cloudinaryWithImage,
    cloudinaryWithFile
}