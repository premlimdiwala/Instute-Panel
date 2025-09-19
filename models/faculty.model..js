const mongoose = require('mongoose');
const facultyimage = "/uploads/facultyimages";
const path = require('path');
const multer = require('multer');
const { type } = require('os');
const { ref } = require('process');

const facultySchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    hobby: {
        type: Array,
        required: true
    },
    couurse: {
        type: String,
        required: true
    },
    exprince: {
        type: String,
        required: true
    },
    adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin"
    },
    profile: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true,
        required: true
    },
    created_date: {
        type: String,
        required: true
    },
    updated_date: {
        type: String,
        required: true
    }
})
// const storageFaculty = multer.diskStorage({
//     destination : (req,file,cb)=>{
//         cb(null,path.join(__dirname,"..",facultyimage))
//     },
//     filename : (req,file,cb)=>{
//         cb(null,file.fieldname+"-"+Date.now());
//     }
// })

// facultySchema.statics.uploadFacultyImage = multer({storage : storageFaculty}).single('profile')
// facultySchema.statics.facultyPath = facultyimage;
const Faculty = mongoose.model('Faculty', facultySchema);

module.exports = Faculty;