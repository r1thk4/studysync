const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        username : {
            type : String,
            required : [true, 'Please add a username'],
            unique : true
        },
        Fname : {
            type : String,
            required : [true, 'Enter your first name']
        } ,
        Lname : {
            type : String,
            required : [true, 'Enter your last name']
        } ,
        email : {
            type : String,
            required : [true, 'Please add your email'],
            unique : true
        } ,
        password : {
            type : String,
            required : [true, 'Please enter password']
        }
    },
    {
        timestamps : true,
    }
);

module.exports = mongoose.model('User', userSchema);