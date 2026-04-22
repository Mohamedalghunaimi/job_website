const { imageUpload } = require("../methods/multer");
const {companyRegister, companyLogin, companyData, protectRoutesC} = require("../controllers/company.controller");

const companyRouter = require("express").Router();
companyRouter.route("/register").post(imageUpload.single("image"),companyRegister)
companyRouter.route("/login").post(companyLogin)
companyRouter.route("/company-data").get(protectRoutesC,companyData)

module.exports = {
    companyRouter
}