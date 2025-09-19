const express = require('express');
const routes = express.Router();
const adminctrl = require('../../../controller/api/v1/admin.ctrl');
const adminModel = require('../../../models/admin.model');
const passport = require('passport');
const multer = require('multer')
const { storage } = require('../../../config/storage')
const upload = multer({ storage });
const  adminAuth= require('../../../config/adminAuth');

// routes.post('/addAdmin',passport.authenticate('admin',{failureRedirect:"/api/admin/failedLogin"}),adminModel.uploadAdminImage,adminctrl.addAdmin);
// routes.get('/viewAdmin',passport.authenticate('admin',{failureRedirect:"/api/admin/failedLogin"}),adminctrl.viewAdmin);
// routes.delete('/deleteAdmin/:id', passport.authenticate('admin', { failureRedirect: "/api/admin/failedLogin" }), adminctrl.deleteAdmin);
// routes.put('/updateAdmin/:id', passport.authenticate('admin', { failureRedirect: "/api/admin/failedLogin" }), adminctrl.updateAdmin);
// routes.post('/Login', adminctrl.Login);
routes.get('/failedLogin', adminctrl.failedLogin);
// routes.post('/changeAdminPassword/:id', passport.authenticate('admin', { failureRedirect: "/api/admin/failedLogin" }), adminctrl.changeAdminPassword);

// forgot admin password
routes.post('/sendOTP', adminctrl.sendOTP);
routes.post('/verifyOTP', adminctrl.verifyOTP);
routes.post('/updatePassword', adminctrl.updatePassword);

// swagger
// Login
/**
 * @swagger
 * /admin/Login:
 *   post:
 *     summary: Login Admin
 *     tags: [Admin]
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





routes.post('/Login', adminctrl.Login);




// add

/**
 * @swagger
 * /admin/addAdmin:
 *   post:
 *     summary: Create new Admin
 *     tags: [Admin]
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
 *         description: Admin created
 */



routes.post("/addAdmin",adminAuth,upload.single('profile'),adminctrl.addAdmin);	
// view 
// routes/sample.js
/**
 * @swagger
 * /admin/viewAdmin:
 *   get:
 *     summary: Returns a admin message
 *     tags: [Admin] 
 *     security:
 *        - bearerAuth: []  
 *     responses:
 *       200:
 *         description: A successful response
 */


routes.get('/viewAdmin',adminAuth,adminctrl.viewAdmin);

// delete admin data 
/**
 * @swagger
 * /admin/deleteAdmin/{id}:
 *   delete:
 *     summary: Delete a Admin by ID
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *         security:
 *             - bearerAuth: []
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       404:
 *         description: User not found
 */
routes.delete('/deleteAdmin/:id', adminAuth,adminctrl.deleteAdmin);

// update admin data 
/**
 * @swagger
 * /admin/updateAdmin/{id}:
 *   put:
 *     summary: Update user profile with image
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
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
 *               security:
 *                 - bearerAuth: []
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: User not found
 */
routes.put('/updateAdmin/:id',adminAuth,upload.single('profile'), adminctrl.updateAdmin);

// admin profile
/**
 * @swagger
 * /admin/Profile:
 *   get:
 *     summary: Returns a admin message
 *     tags: [Admin] 
 *     security:
 *        - bearerAuth: []  
 *     responses:
 *       200:
 *         description: A successful response
 */
routes.get('/Profile',adminAuth,adminctrl.Profile);

// profile edit
/**
 * @swagger
 * /admin/EditProfile/{id}:
 *   put:
 *     summary: Edit user profile with image
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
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
 *               security:
 *                 - bearerAuth: []
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: User not found
 */
routes.put('/EditProfile/:id',adminAuth,upload.single('profile'),adminctrl.EditProfile);

// change admin password
/**
 * @swagger
 * /admin/changeAdminPassword/{id}:
 *   post:
 *     summary: change password
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-formurlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               currentPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *               confirmPassword:
 *                 type: string
 *               security:
 *                 - bearerAuth: []
 *     responses:
 *       200:
 *         description: change password successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: User not found
 */
routes.post('/changeAdminPassword',adminAuth, adminctrl.changeAdminPassword);



module.exports = routes;