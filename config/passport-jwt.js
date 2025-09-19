const passport = require('passport');
const adminModel = require('../models/admin.model');
const facultyModel = require('../models/faculty.model.');
const studentModel = require('../models/student.model');
const jwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;

// admin
var optionsAdmin = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: 'ADMIN'
}
// faculty
var optionsFaculty = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: 'FACULTY'
}
// Student
var optionsStudent = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: 'STUDENT'
}
// student login logic
passport.use("student",new jwtStrategy(optionsStudent, async (payload, done) => {
    console.log(payload);

    let studentExist = await studentModel.findById(payload.StudentData._id);
    if (studentExist) {
        return done(null, studentExist);
    } else {
        return done(null, false);
    }
}))
passport.serializeUser(function (user, done) {
    return done(null, user.id);
})

passport.deserializeUser(async function (id, done) {
    let studentData = await studentModel.findById(id);
    if (studentData) {
        return done(null, studentData);
    } else {
        return done(null, false);
    }
})
// faculty login logic
passport.use("faculty",new jwtStrategy(optionsFaculty, async (payload, done) => {
    console.log(payload);

    let facultyExist = await facultyModel.findById(payload.FacultyData._id);
    if (facultyExist) {
        return done(null, facultyExist);
    } else {
        return done(null, false);
    }
}))
passport.serializeUser(function (user, done) {
    return done(null, user.id);
})

passport.deserializeUser(async function (id, done) {
    let facultyData = await facultyModel.findById(id);
    if (facultyData) {
        return done(null, facultyData);
    } else {
        return done(null, false);
    }
})
// admin login logic
passport.use("admin",new jwtStrategy(optionsAdmin, async (payload, done) => {
    console.log(payload);

    let adminExist = await adminModel.findById(payload.AdminData._id);
    if (adminExist) {
        return done(null, adminExist);
    } else {
        return done(null, false);
    }
}))
passport.serializeUser(function (user, done) {
    return done(null, user.id);
})

passport.deserializeUser(async function (id, done) {
    let adminData = await adminModel.findById(id);
    if (adminData) {
        return done(null, adminData);
    } else {
        return done(null, false);
    }
})

module.exports = passport;