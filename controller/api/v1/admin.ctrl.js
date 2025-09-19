const adminModel = require('../../../models/admin.model');
const bcrypt = require('bcrypt');
const moment = require('moment');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer')

// add amdin data 
module.exports.addAdmin = async (req, res) => {

    try {
        console.log(req.body);
        console.log(req.file);
        req.body.password = await bcrypt.hash(req.body.password, 10);

        if (req.file) {
            req.body.profile = req.file.path;
        }
        req.body.created_date = moment().format('DD/MM/YYYY, h:mm:ss a');
        req.body.updated_date = moment().format('DD/MM/YYYY, h:mm:ss a');

        let adminData = await adminModel.create(req.body);
        if (adminData) {
            return res.status(200).json({ 'msg': "Admin Record Inserted", status: 'sucsess', data: adminData })
        } else {
            return res.status(400).json({ 'msg': "Admin Record Not Inserted", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// view admin data
module.exports.viewAdmin = async (req, res) => {
    try {
        let page = 0;
        let perpage = 2
        if (req.query.page) {
            page = req.query.page;
        }
        let search = '';

        if (req.query.search) {
            search = req.query.search;
        }
        let allAdmin = await adminModel.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },

            ]
        }).populate('FacultyId').skip(perpage * page).limit(perpage).exec();
        let allrecords = await adminModel.find().countDocuments();
        let totalPages = Math.ceil(allrecords / perpage)
        if (allAdmin) {
            return res.status(200).json({ 'msg': "Admin Here", status: 'sucsess', data: allAdmin, currentpage: page, totalpage: totalPages });
        } else {
            return res.status(400).json({ 'msg': "Admin Record Not Found", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// delete Admin Data 
module.exports.deleteAdmin = async (req, res) => {
    try {
        let checkAdmin = await adminModel.findById(req.params.id);
        if (checkAdmin) {
            let deleteAdmin = await adminModel.findByIdAndDelete(req.params.id);
            if (deleteAdmin) {
                return res.status(200).json({ 'msg': "Admin Delete", status: 'success' })

            } else {
                return res.status(400).json({ 'msg': "Something Went Wrong", status: 'failed' })
            }
        } else {
            return res.status(404).json({ 'msg': "Admin Record Not Found", status: 'failed' })

        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// update Admin data
module.exports.updateAdmin = async (req, res) => {
    try {
        let checkAdmin = await adminModel.findById(req.params.id);
        if (checkAdmin) {
            let updateAdmin = await adminModel.findByIdAndUpdate(req.params.id, req.body);
            if (updateAdmin) {
                return res.status(200).json({ 'msg': "Admin Updated", status: 'success' })

            } else {
                return res.status(400).json({ 'msg': "Something Went Wrong", status: 'failed' })
            }
        } else {
            return res.status(404).json({ 'msg': "Admin Record Not Found", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}

// Login Admin
module.exports.Login = async (req, res) => {
    try {
        let adminExist = await adminModel.findOne({ email: req.body.email })
        console.log(adminExist);

        if (adminExist) {
            console.log(adminExist);

            if (await bcrypt.compare(req.body.password, adminExist.password)) {
                let token = await jwt.sign({ AdminData: adminExist }, process.env.ADMIN_JWT_SECRET, { expiresIn: '1h' })
                return res.status(200).json({ 'msg': "Login Successfulyy", status: 'success', token })

            } else {
                console.log("invalid");
                return res.status(400).json({ 'msg': "invalid password", status: 'failed' })

            }
        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// failed login
module.exports.failedLogin = async (req, res) => {
    try {
        return res.status(404).json({ 'msg': "First Youu Have To Login", status: 'failed' })

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// change admin password
module.exports.changeAdminPassword = async (req, res) => {
    try {
        let auth = req.user.adminData
        // let AdminData = await adminModel.findById(req.params.id);
        console.log(auth);
        if (await bcrypt.compare(req.body.opass, auth.password)) {
            if (req.body.opass !== req.body.npass) {
                if (req.body.npass === req.body.cpass) {
                    let npassEncrypt = await bcrypt.hash(req.body.npass, 10);
                    let updateAdminPass = await adminModel.findByIdAndUpdate(auth._id, { password: npassEncrypt });

                    if (updateAdminPass) {
                        console.log("password match");
                        return res.status(200).json({ 'msg': "Change Password Successfulyy", status: 'success' })

                    }
                } else {

                    return res.status(404).json({ 'msg': "New and confirm passwords do not match", status: 'failed' })

                }
            } else {
                return res.status(404).json({ 'msg': "Current and new passwords are the same", status: 'failed' })

            }
        } else {
            return res.status(404).json({ 'msg': "Incorect current password", status: 'failed' })

        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// forgot password 
// send otp
function getOTP() {
    let otp = (Math.round(Math.random() * 1000000)).toString();
    console.log(otp.length);
    if (otp.length == 6) {


        return newOTP = otp;


    } else {
        getOTP();
    }
}

module.exports.sendOTP = async (req, res) => {
    try {
        // console.log(req.body);
        let checkEmail = await adminModel.findOne({ email: req.body.email });
        if (checkEmail) {

            let otp = getOTP();
            res.cookie('otp', otp);
            res.cookie('email', req.body.email)
            console.log(otp);

            const transporter = nodemailer.createTransport({
                host: "smtp.gmail.com",
                port: 587,
                secure: false, // true for 465, false for other ports
                auth: {
                    user: "premrnw@gmail.com",
                    pass: "qqlskwgdqcteiuso",
                },
            });

            const info = await transporter.sendMail({
                from: 'premrnw@gmail.com',
                to: req.body.email,
                subject: "Your OTP Is Here",
                text: "OTP", // plain‑text body
                html: `<b>OTP : ${otp}</b>`, // HTML body
            });
            if (info) {
                return res.status(200).json({ 'msg': "go to the otp page", status: 'success' })

            } else {
                return res.status(500).json({ 'msg': "Server Error", status: 'failed' })


            }

        } else {
            return res.status(404).json({ 'msg': "email not found", status: 'failed' })


        }

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// verify otp
module.exports.verifyOTP = async (req, res) => {
    try {
        console.log(req.body);
        let cookieOTP = req.cookies.otp;
        console.log(cookieOTP);
        if (req.body.otp == cookieOTP) {
            return res.status(200).json({ 'msg': "go to the update password", status: 'success' })

        } else {
            return res.status(200).json({ 'msg': "otp not match", status: 'success' })


        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// update admin password
module.exports.updatePassword = async (req, res) => {
    try {
        console.log(req.body);
        if (req.body.npass == req.body.cpass) {
            console.log("match");
            let cookieEmail = req.cookies.email;
            let admindata = await adminModel.findOne({ email: cookieEmail });
            let encryptpassword = await bcrypt.hash(req.body.npass, 10);
            let updateAdmin = await adminModel.findByIdAndUpdate(admindata._id, { password: encryptpassword });
            if (updateAdmin) {
                res.clearCookie('otp');
                res.clearCookie('email');
                res.clearCookie('admin');
                console.log("updated ");

                return res.status(200).json({ 'msg': "password updated ", status: 'success' })

            }
        } else {
            console.log("not match");
            return res.status(200).json({ 'msg': "confirm and new Password  not match", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// profile
module.exports.Profile = async (req, res) => {
    try {
        console.log(req.user);
        return res.status(200).json({ 'msg': "User Profile Is Here ", status: 'success', profile: req.user.AdminData })


    } catch (err) {

        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// admin profile edit
module.exports.EditProfile = async (req, res) => {
    try {
        console.log(req.file);
        console.log(req.body);

        let checkEsistData = await adminModel.findById(req.params.id);
        if (checkEsistData) {
            if (req.file) {
                req.body.profile = req.file.path;
            }
            let updateProfile = await adminModel.findByIdAndUpdate(req.params.id, req.body);
            if (updateProfile) {
                return res.status(201).json({ 'msg': "User Profile updated Successfully ", status: 'success', profile: req.user.AdminData })

            } else {
                return res.status(401).json({ 'msg': "Profile Not Updated", status: 'failed' })

            }
        } else {
            return res.status(401).json({ 'msg': "Record Not Found", status: 'failed' })

        }


    } catch (err) {
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
