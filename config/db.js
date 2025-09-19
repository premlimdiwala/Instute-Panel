const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/Institute");

const db = mongoose.connection;

db.once('open', (err) => {
    err ? console.log(err) : console.log("Db Is Connected !!!");
})
module.exports = db;