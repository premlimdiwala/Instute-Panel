const express = require('express');
const routes = express.Router();
const facultyCtrl = require('../../../controller/api/v1/faculty.ctrl');
const facultyModel = require('../../../models/faculty.model.');
const passport = require('passport');
const multer = require('multer');
const {storage} = require('../../../config/storage')
const  upload  = multer({storage});
const  adminAuth= require('../../../config/adminAuth');
const facultyAuth = require('../../../config/facultyAuth');

// routes.post('/addFaculty',passport.authenticate('admin',{failureRedirect:"/api/faculty/failedLogin"}),facultyModel.uploadFacultyImage,facultyCtrl.addFaculty);
// routes.get('/viewFaculty',passport.authenticate('admin',{failureRedirect:"/api/faculty/failedLogin"}),facultyCtrl.viewFaculty);
routes.delete('/deleteFaculty/:id',passport.authenticate('admin',{failureRedirect:"/api/faculty/failedLogin"}),facultyCtrl.deleteFaculty);
routes.put('/updateFaculty/:id',passport.authenticate('admin',{failureRedirect:"/api/faculty/failedLogin"}),facultyCtrl.updateFaculty);
// routes.post('/FacultyLogin',facultyCtrl.FacultyLogin);
routes.get('/failedLogin',facultyCtrl.failedLogin);
routes.post('/changeFacultyPassword/:id',passport.authenticate('faculty', { failureRedirect: "/api/faculty/failedLogin"}), facultyCtrl.changeFacultyPassword);

// forgot faculty password
routes.post('/sendOTP',facultyCtrl.sendOTP);
routes.post('/verifyOTP',facultyCtrl.verifyOTP);
routes.post('/updatePassword',facultyCtrl.updatePassword);


// swagger 
// Login
/**
 * @swagger
 * /faculty/FacultyLogin:
 *   post:
 *     summary: Login Admin
 *     tags: [Faculty]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */

routes.post('/FacultyLogin',facultyCtrl.FacultyLogin);


// add faculty

/**
 * @swagger
 * /faculty/addFaculty:
 *   post:
 *     summary: Create new Faculty
 *     tags: [Faculty]
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - confirmpassword
 *               - exprince
 *               - couurse         
 *               - phone
 *               - city
 *               - description
 *               - profile
 *               - hobby
 *               - gender
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               confirmpassword:
 *                 type: string
 *               exprince:
 *                 type: string 
 *               couurse:
 *                 type: string    
 *               phone:
 *                 type: string
 *               city:
 *                 type: string
 *               description:
 *                 type: string
 *               gender:
 *                 type: string
 *               hobby:
 *                 type: array
 *                 items:
 *                   type: string
 *               profile:
 *                 type: string
 *                 format: binary
 *       security:
 *             - bearerAuth: [] 
 *     responses:
 *       201:
 *         description: Faculty created
 */
routes.post('/addFaculty',adminAuth,upload.single('profile'),facultyCtrl.addFaculty);

// faculty profile
/**
 * @swagger
 * /faculty/Profile:
 *   get:
 *     summary: Returns a Faculty message
 *     tags: [Faculty] 
 *     security:
 *        - bearerAuth: []  
 *     responses:
 *       200:
 *         description: A successful response
 */
routes.get('/Profile',facultyAuth,facultyCtrl.Profile);

// view faculty
// routes/sample.js
/**
 * @swagger
 * /faculty/viewFaculty:
 *   get:
 *     summary: Returns a faculty message
 *     tags: [Faculty] 
 *     security:
 *        - bearerAuth: []  
 *     responses:
 *       200:
 *         description: A successful response
 */

routes.get('/viewFaculty',facultyCtrl.viewFaculty);

module.exports=routes;