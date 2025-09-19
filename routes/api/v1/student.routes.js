const express = require('express');
const routes = express.Router();
const studentctrl = require('../../../controller/api/v1/student.ctrl');
const studentModel = require('../../../models/student.model');
const passport = require('passport');

routes.post('/addStudent', passport.authenticate('admin', { failureRedirect: "/api/student/failedLogin" }), studentModel.uploadStudentImage, studentctrl.addStudent);
routes.get('/viewStudent', passport.authenticate('admin', { failureRedirect: "/api/student/failedLogin" }), studentctrl.viewStudent);
routes.delete('/deleteStudent/:id', passport.authenticate('admin', { failureRedirect: "/api/student/failedLogin" }), studentctrl.deleteStudent);
routes.put('/updateStudent/:id', passport.authenticate('admin', { failureRedirect: "/api/student/failedLogin" }), studentctrl.updateStudent);
routes.post('/Login', studentctrl.Login);
routes.get('/failedLogin', studentctrl.failedLogin);
routes.post('/changeStudentPassword/:id', passport.authenticate('student', { failureRedirect: "/api/student/failedLogin" }), studentctrl.changeStudentPassword);

// forgot faculty password
routes.post('/sendOTP',studentctrl.sendOTP);
routes.post('/verifyOTP',studentctrl.verifyOTP);
routes.post('/updatePassword',studentctrl.updatePassword);
module.exports = routes;