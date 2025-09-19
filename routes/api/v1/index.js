const express = require('express');
const routes = express.Router();
routes.use('/admin',require('./admin.routes'));
routes.use('/faculty',require('./faculty.routes'));
routes.use('/student',require('./student.routes'));

module.exports=routes;