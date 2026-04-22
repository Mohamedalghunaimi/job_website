const mongoose = require("mongoose")
const jobSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description :{
        type:String,
        required:true
    },
    companyId :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    salary:{
        type:Number,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    jobType: { type: String, enum: ['full-time', 'part-time', 'internship', 'remote'],default:"full-time" },
    jobLevel :{
        type:String,
        required:true
    },
    jobCategory:{
        type:String,
        enum:[
            "Programming",
            "Data Science",
            "Designing",
            "Networking",
            "Management",
            "Marketing",
            "Cybersecurity",
        ],
        required:true
    },
    postedAt :{
        type:String,
        default:Date.now()
    },
    deadline:{
        type:String,
    },
    visible :{
        type:Boolean,
        default:true
    },
    applicants :[{
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },
        status :{
            type:String,
            enum:["pending","rejected","accepted"],
            default:"pending"
        }
    }]

})
const Job = mongoose.model("Job",jobSchema)
module.exports = {
    Job
}