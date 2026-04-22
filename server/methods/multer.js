const multer  = require('multer')
const path = require("path")
const storage = multer.diskStorage({

    filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
    }
})

const imageUpload = multer({ storage: storage })
const fileFilter =(req,file,cb) => {

    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    }

}
const storage2 = multer.diskStorage({

    filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
    } 

})
const fileUpload = multer({storage:storage2,fileFilter})


module.exports = {
    imageUpload,
    fileUpload
}