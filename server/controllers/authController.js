const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// @desc Register new user
// @route POST /api/user/register
// @access public

const registerUser = async (req, res) => {
    const {Fname, Lname, username, email, password} = req.body;
    try {
        if(!Fname || !Lname || !username ||!email || !password) {
            return res.status(400).json({message: 'Ensure you have filled all the fields'});
        }
        const userExists = await User.findOne({email});
        if(userExists) {
            return res.status(400).json({message : 'User already exists'});
        }
        const usernameExists = await User.findOne({username});
        if(usernameExists) {
            return res.status(400).json({message : 'Username already exists. Try another. '});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            Fname: Fname, Lname: Lname, username: username, email: email, password: hashedPassword
        });

        if(user) {
            return res.status(200).json({ _id: user._id, Fname:user.Fname, Lname:user.Lname, username:user.username, email:user.email, token:generateToken(user._id)});
        } else {
            return res.status(400).json({message: 'Invalid user data'});
        }
    } catch (error) {
        res.status(500).json({message : error.message});
    }
};

// @desc Login and authenticate a user
// @route POST /api/user/login
// @access public

const loginUser = async (req, res) => {
    const {loginInput, password} = req.body;

    try {
        const user = await User.findOne( {
            $or: [
                {email: loginInput},
                {username: loginInput}
            ]
        });
        if(user && (await bcrypt.compare(password, user.password))) {
            res.json({ _id:user._id, Fname: user.Fname, username:user.username, email:user.email, token:generateToken(user._id)});
        } else {
            res.status(400).json({message: 'Invalid credentials'});
        }
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn:'7d',
    })
};

module.exports = {registerUser, loginUser};