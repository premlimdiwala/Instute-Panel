const mongoose = require('mongoose');
const adminimage = "/uploads/adminsimages";
const path = require('path');
const multer = require('multer');
const Faculty = require('./faculty.model.');
const { type } = require('os');
const { ref } = require('process');

const adminSchema = mongoose.Schema({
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
    FacultyId:
        [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Faculty"
        }],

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
// const storageAdmin = multer.diskStorage({
//     destination : (req,file,cb)=>{
//         cb(null,path.join(__dirname,"..",adminimage))
//     },
//     filename : (req,file,cb)=>{
//         cb(null,file.fieldname+"-"+Date.now());
//     }
// })

// adminSchema.statics.uploadAdminImage = multer({storage : storageAdmin}).single('profile')
// adminSchema.statics.adminPath = adminimage;
const Admin = mongoose.model('Admin', adminSchema);

module.exports = Admin;