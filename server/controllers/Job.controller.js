const { Application } = require("../models/application.model");
const { Job } = require("../models/job.model")

const addJob = async(req,res)=> {
    const companyId = req.companyId;
    const {title,location,description,salary,jobLevel,jobCategory} = req.body
    if(!title||!description||!salary||!location||!jobLevel||!jobCategory) {
        return res.json({
            success:false,
            message:"missing details !"
        })
    }
    try {
        const newJob = new Job({
            ...req.body,companyId
        })
        await newJob.save();
        return res.json({
            success:true,
            message:"added !"
        })
    } catch (error) {
        console.log(error)
    }
}
const getJobs = async(req,res)=> {
    try {
        const jobs = await Job.find({visible:true}).populate({
            path:"companyId",
            select:"-password"
        })
        res.json({
            success:true,
            jobs
        })
    } catch (error) {
        console.log(error)
    }
}
const getCompanyJobs = async(req,res)=>{
    try {
        const jobs = await Job.find({companyId:req.companyId}).populate({
            path:"applicants",
            populate:{
                path:"user",
                select:"-password"
            }
        })
        res.json({
            success:true,
            jobs
        })
        } catch (error) {
            console.log(error)
        
        }
}
const getSingleJob = async(req,res) => {
    const {id} = req.params
    try {
        const job = await Job.findOne({_id:id,visible:true}).populate({
            path:"companyId",
            select:"-password"
        })
        if(!job) {
            return res.json({
                success:false,
                message:"job is not exists"
            })
        }
        res.json(
            {
                success:true,
                job
            }
        )
    } catch (error) {
        console.log(error)
    }
}
const changeVisibility = async(req,res)=> {
    const {id} = req.params;

    try {
        const job = await Job.findById(id)
        if(!job) {
            return res.json({
                success:false,
                message:"job is not exists"
            })
        }
        job.visible = !job.visible
        await job.save();
        res.json({
            success:true,
            message:"changed !"
        })

    } catch (error) {
        console.log(error)
    }

}
const applyJob = async(req,res)=> {
    //const job = req.body.jobId
    try {
        const job = await Job.findById(req.body.jobId);
        const exsist = job?.applicants.find((app)=>app.user.toString()===req.user?._id.toString())
        const applicant = await Application.findOne({
            job:req.body.jobId,
            applicant:req.user._id})
        if(applicant||exsist) {
            return res.json({
                success:false,
                message:"already applied"
            })
        }
        
        if(!req.user?.resumeUrl) {
            return res.json({
                success:false,
                message:"please upload resume"
            })
        }
        await Job.findOneAndUpdate({
            _id:req.body.jobId,
            visible:true
        },{
            $push:{
                applicants:{user:req.user._id}
            }
        },{new:true})
        const newApplication = await new Application({
            job:req.body.jobId,
            applicant:req.user._id,
            companyId:job.companyId
        })
        await newApplication.save()
        res.json({
            success:true,
            message:"applied successfully"
        })
    } catch (error) {
        console.log(error)
    }
}
const getApplications = async(req,res)=> {
    try {
        const applications = await Application.find({companyId:req.companyId}).populate({
            path:"applicant",
            select:"-password "
        }).populate("job")
        res.json({
            success:true,
            applications
        })
    } catch (error) {
        console.log(error)
    }

}
const getUserApplications = async(req,res)=> {
    try {
        const applications = await Application.find({
            applicant:req.user._id
        }).populate({
            path:"companyId",
            select:"-password"
        }).populate({
            path:"job",
            select:"title location postedAt"
        })
        res.json({
            success:true,
            applications
        })
    } catch (error) {
        console.log(error)
    }

}
const getRelatedJobs = async(req,res)=> {
    const companyId = req.body.companyId;
    try {
        const jobs = await Job.find({
            companyId
        }).populate({
            path:"companyId",
            select:"-password"
        })
        res.json({
            success:true,
            jobs
        })
    } catch (error) {
        console.log(error)
    }
}
module.exports = {
    addJob,
    getJobs,
    applyJob,
    getCompanyJobs,
    changeVisibility,
    getApplications,
    getSingleJob,
    getUserApplications,
    getRelatedJobs
}