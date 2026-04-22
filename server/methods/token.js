const jwt = require("jsonwebtoken")
require("dotenv").config()
 const generateToken = async(id)=> {
    try {
        const token = await jwt.sign({id},process.env.token_secret)
        return token
    } catch (error) {
        console.log(error)
    }

}
const verifyToken = async(token) => {
    try {
        const {id} = await jwt.verify(token,process.env.token_secret)
        return id
    } catch (error) {
        console.log(error)
    }
}
module.exports = {
    generateToken,
    verifyToken
}

