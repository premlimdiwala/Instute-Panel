const facultyModel = require('../../../models/faculty.model.');
const AdminModel = require('../../../models/admin.model');
const bcrypt = require('bcrypt');
const moment = require('moment');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const path = require('path');
const ejs = require('ejs')

// add faculty
module.exports.addFaculty = async (req, res) => {

    try {
        let facultyEmailCheck = await facultyModel.findOne({ email: req.body.email });
        if (!facultyEmailCheck) {
            if (req.body.password == req.body.confirmpassword) {
                // console.log(path.join(__dirname,"../../../emailtemplate.ejs"));
                ejs.renderFile(path.join(__dirname, "../../../emailtemplate.ejs"), req.body, async (err, htmlstructure) => {
                    const transporter = nodemailer.createTransport({
                        host: "smtp.gmail.com",
                        port: 587,
                        secure: false, // true for 465, false for other ports
                        auth: {
                            user: "premrnw@gmail.com",
                            pass: "yhxpwbsxdpecgznl",
                        },
                    });

                    const info = await transporter.sendMail({
                        from: '"Prem Limdiwala" <premrnw@gmail.com>',
                        to: req.body.email,
                        subject: "Facuulty Login Details ✔",
                        html: htmlstructure, // HTML body
                    });

                    if (info) {
                        console.log(req.user);
                        
                        req.body.FacultyId = req.user.adminData._id;
                        req.body.password = await bcrypt.hash(req.body.password, 10);

                        if (req.file) {
                            req.body.profile = req.file.path;
                        }
                        req.body.created_date = moment().format('DD/MM/YYYY, h:mm:ss a');
                        req.body.updated_date = moment().format('DD/MM/YYYY, h:mm:ss a');
                        let addfacultyDetails = await facultyModel.create(req.body);
                        if (addfacultyDetails) {
                            let admindata = await AdminModel.findById(req.user.adminData._id);
                            admindata.FacultyId.push(addfacultyDetails.id);
                            await AdminModel.findByIdAndUpdate(req.user.adminData._id, admindata);
                            return res.status(200).json({ 'msg': "Faculty Registered ", status: 'sucsess' });
                        } else {
                            return res.status(400).json({ 'msg': "Faculty Not Registered yet ", status: 'failed' });
                        }
                    } else {
                        return res.status(400).json({ 'msg': "Faculty mail not send ", status: 'failed' });

                    }

                });


                // console.log(req.body);
                // console.log(req.file);
                // req.body.password = await bcrypt.hash(req.body.password, 10);

                // if (req.file) {
                //     req.body.profile = req.file.path;
                // }
                // req.body.created_date = moment().format('DD/MM/YYYY, h:mm:ss a');
                // req.body.updated_date = moment().format('DD/MM/YYYY, h:mm:ss a');

                // let facultyData = await facultyModel.create(req.body);
                // if (facultyData) {
                //     return res.status(200).json({ 'msg': "Faculty Record Inserted", status: 'sucsess', data: facultyData })
                // } else {
                //     return res.status(400).json({ 'msg': "Faculty Record Not Inserted", status: 'failed' })

                // }
            } else {
                return res.status(200).json({ 'msg': "password and confirm password not match", status: 'failed' })
            }



        }
        else {
            return res.status(200).json({ 'msg': "Faculty already exist", status: 'failed' })

        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// view Faculty
module.exports.viewFaculty = async (req, res) => {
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
        let allFaculty = await facultyModel.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },

            ]
        }).skip(perpage * page).limit(perpage);
        let allrecords = await facultyModel.find().countDocuments();
        let totalPages = Math.ceil(allrecords / perpage)
        if (allFaculty) {
            return res.status(200).json({ 'msg': "Faculty Here", status: 'sucsess', data: allFaculty, currentpage: page, totalpage: totalPages });
        } else {
            return res.status(400).json({ 'msg': "Faculty Record Not Found", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// update faculty
module.exports.updateFaculty = async (req, res) => {
    try {
        let checkFaculty = await facultyModel.findById(req.params.id);
        if (checkFaculty) {
            let updateFaculty = await facultyModel.findByIdAndUpdate(req.params.id, req.body);
            if (updateFaculty) {
                return res.status(200).json({ 'msg': "Faculty Updated", status: 'success' })

            } else {
                return res.status(400).json({ 'msg': "Something Went Wrong", status: 'failed' })
            }
        } else {
            return res.status(404).json({ 'msg': "Faculty Record Not Found", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// delete faculty
module.exports.deleteFaculty = async (req, res) => {
    try {
        let checkFaculty = await facultyModel.findById(req.params.id);
        if (checkFaculty) {
            let deleteFaculty = await facultyModel.findByIdAndDelete(req.params.id);
            if (deleteFaculty) {
                return res.status(200).json({ 'msg': "Faculty Delete", status: 'success' })

            } else {
                return res.status(400).json({ 'msg': "Something Went Wrong", status: 'failed' })
            }
        } else {
            return res.status(404).json({ 'msg': "Faculty Record Not Found", status: 'failed' })

        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// faculty login
// faculty login
module.exports.FacultyLogin = async (req, res) => {
    try {
        let facultyExist = await facultyModel.findOne({ email: req.body.email });

        if (facultyExist) {
            if (await bcrypt.compare(req.body.password, facultyExist.password)) {
                // ✅ use secret from .env instead of hardcoded string
                let token = jwt.sign(
                    { FacultyData: facultyExist },
                    process.env.FACULTY_JWT_SECRET,
                    { expiresIn: "1h" }
                );

                return res.status(200).json({
                    msg: "Login Successfully",
                    status: "success",
                    token
                });
            } else {
                return res.status(400).json({ msg: "Invalid password", status: "failed" });
            }
        } else {
            return res.status(400).json({ msg: "Invalid Email", status: "failed" });
        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ msg: "Server Error", status: "failed" });
    }
};

// failed login
module.exports.failedLogin = async (req, res) => {
    try {
        return res.status(404).json({ 'msg': "First Youu Have To Login", status: 'failed' })

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// change faculty password
module.exports.changeFacultyPassword = async (req, res) => {
    try {
        let FacultyData = await facultyModel.findById(req.params.id);
        console.log(FacultyData);

        if (await bcrypt.compare(req.body.opass, FacultyData.password)) {
            if (req.body.opass !== req.body.npass) {
                if (req.body.npass === req.body.cpass) {
                    let npassEncrypt = await bcrypt.hash(req.body.npass, 10);
                    let updateStuudentPass = await facultyModel.findByIdAndUpdate(FacultyData._id, { password: npassEncrypt });
                    if (updateStuudentPass) {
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

// faculty profile
module.exports.Profile = async (req, res) => {
    try {
        let checkFacultyExist = await facultyModel.findById(req.faculty.FacultyData._id).populate('adminId').exec()
        if(checkFacultyExist){
            return res.status(200).json({ 'msg': "Here Is Faculty Profile", status: 'success' ,FacultyData:checkFacultyExist})
        }else{
            return res.status(404).json({ 'msg': "Faculty Not Exist", status: 'failed' })
        }



    } catch (err) {

        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}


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
        let checkEmail = await facultyModel.findOne({ email: req.body.email });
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
// update faculty password
module.exports.updatePassword = async (req, res) => {
    try {
        console.log(req.body);
        if (req.body.npass == req.body.cpass) {
            console.log("match");
            let cookieEmail = req.cookies.email;
            let facultydata = await facultyModel.findOne({ email: cookieEmail });
            let encryptpassword = await bcrypt.hash(req.body.npass, 10);
            let updateFaculty = await facultyModel.findByIdAndUpdate(facultydata._id, { password: encryptpassword });
            if (updateFaculty) {
                res.clearCookie('otp');
                res.clearCookie('email');
                res.clearCookie('faculty');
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
