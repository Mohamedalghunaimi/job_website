const mongoose = require("mongoose")
const applicationSchema = new mongoose.Schema({
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Job",
        require:true
    },
    applicant :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    companyId :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Company",
    }

},{timestamps:true})
const Application = mongoose.model("Application",applicationSchema)
module.exports = {
    Application
}