const studentModel = require('../../../models/student.model');
const bcrypt = require('bcrypt');
const moment = require('moment');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// add Student data 
module.exports.addStudent = async (req, res) => {

    try {
        console.log(req.body);
        console.log(req.file);
        req.body.password = await bcrypt.hash(req.body.password, 10);

        if (req.file) {
            req.body.profile = studentModel.studentPath + "/" + req.file.filename;
        }
        req.body.created_date = moment().format('DD/MM/YYYY, h:mm:ss a');
        req.body.updated_date = moment().format('DD/MM/YYYY, h:mm:ss a');

        let studentData = await studentModel.create(req.body);
        if (studentData) {
            return res.status(200).json({ 'msg': "Student Record Inserted", status: 'sucsess', data: studentData })
        } else {
            return res.status(400).json({ 'msg': "Student Record Not Inserted", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// view Student data
module.exports.viewStudent = async (req, res) => {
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
        let allStudent = await studentModel.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },

            ]
        }).skip(perpage * page).limit(perpage);
        let allrecords = await studentModel.find().countDocuments();
        let totalPages = Math.ceil(allrecords / perpage)
        if (allStudent) {
            return res.status(200).json({ 'msg': "Student Here", status: 'sucsess', data: allStudent, currentpage: page, totalpage: totalPages });
        } else {
            return res.status(400).json({ 'msg': "Student Record Not Found", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}
// delete Student Data 
module.exports.deleteStudent = async (req, res) => {
    try {
        let checkStudent = await studentModel.findById(req.params.id);
        if (checkStudent) {
            let deleteStudent = await studentModel.findByIdAndDelete(req.params.id);
            if (deleteStudent) {
                return res.status(200).json({ 'msg': "Student Delete", status: 'success' })

            } else {
                return res.status(400).json({ 'msg': "Something Went Wrong", status: 'failed' })
            }
        } else {
            return res.status(404).json({ 'msg': "Student Record Not Found", status: 'failed' })

        }

    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })

    }
}
// update Student data
module.exports.updateStudent = async (req, res) => {
    try {
        let checkStudent = await studentModel.findById(req.params.id);
        if (checkStudent) {
            let updateStudent = await studentModel.findByIdAndUpdate(req.params.id, req.body);
            if (updateStudent) {
                return res.status(200).json({ 'msg': "Student Updated", status: 'success' })

            } else {
                return res.status(400).json({ 'msg': "Something Went Wrong", status: 'failed' })
            }
        } else {
            return res.status(404).json({ 'msg': "Student Record Not Found", status: 'failed' })

        }
    } catch (err) {
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })
    }
}

// Login Student
module.exports.Login = async (req, res) => {
    try {
        let StudentExist = await studentModel.findOne({ email: req.body.email })
        console.log(StudentExist);
        
        if (StudentExist) {
            if (await bcrypt.compare(req.body.password, StudentExist.password)) {
                let token = await jwt.sign({ StudentData: StudentExist }, 'STUDENT', { expiresIn: '1h' })
                return res.status(200).json({ 'msg': "Login Successfulyy", status: 'success',token })

            }else{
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
module.exports.failedLogin = async(req,res)=>{
    try{
        return res.status(404).json({ 'msg': "First Youu Have To Login", status: 'failed' })

    }catch(err){
        console.log(err);
        return res.status(500).json({ 'msg': "Server Error", status: 'failed' })        
    }
}
// change student password
module.exports.changeStudentPassword = async (req, res) => {
    try {
        let StudentData = await studentModel.findById(req.params.id);
        console.log(StudentData);

        if (await bcrypt.compare(req.body.opass, StudentData.password)) {
            if (req.body.opass !== req.body.npass) {
                if (req.body.npass === req.body.cpass) {
                    let npassEncrypt = await bcrypt.hash(req.body.npass, 10);
                    let updateStuudentPass = await studentModel.findByIdAndUpdate(StudentData._id, { password: npassEncrypt });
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


// forgot Student password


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
        let checkEmail = await studentModel.findOne({ email: req.body.email });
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
// update student password
module.exports.updatePassword = async (req, res) => {
    try {
        console.log(req.body);
        if (req.body.npass == req.body.cpass) {
            console.log("match");
            let cookieEmail = req.cookies.email;
            let studentydata = await studentModel.findOne({ email: cookieEmail });
            let encryptpassword = await bcrypt.hash(req.body.npass, 10);
            let updateStudent = await studentModel.findByIdAndUpdate(studentydata._id, { password: encryptpassword });
            if (updateStudent) {
                res.clearCookie('otp');
                res.clearCookie('email');
                res.clearCookie('student');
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
