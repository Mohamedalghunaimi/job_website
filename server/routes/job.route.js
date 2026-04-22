const { protectRoutes } = require("../controllers/auth.controller");
const { protectRoutesC } = require("../controllers/company.controller");
const { addJob, getJobs, applyJob, getCompanyJobs, changeVisibility, getApplications, getSingleJob, getUserApplications, getRelatedJobs } = require("../controllers/Job.controller");

const jobRouter = require("express").Router();
jobRouter.route("/add-job").post(protectRoutesC,addJob)
jobRouter.route("/get-jobs").get(getJobs)
jobRouter.route("/company-jobs").get(protectRoutesC,getCompanyJobs)
jobRouter.route("/change-visible/:id").get(protectRoutesC,changeVisibility)

jobRouter.route("/apply-job").post(protectRoutes,applyJob)
jobRouter.route("/get-applications").get(protectRoutesC,getApplications)
jobRouter.route("/singleJob/:id").get(getSingleJob)
jobRouter.route("/user-applications").get(protectRoutes,getUserApplications)
jobRouter.route("/related-jobs").post(getRelatedJobs)


module.exports = {
    jobRouter
}