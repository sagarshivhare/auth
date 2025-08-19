import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


import {User, signupValidation, loginValidation} from "../models/user.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

//SIGNUP
router.post('/signup', async (req, res)=>{
    try {
        const {email, password} = req.body;

        const {error} = signupValidation(req.body);
        if(error) return res.status(400).json(error.details[0].message);
        
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json("email already exits");

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({email, password: hashedPassword});

        res.status(201).json({msg: "user registered successfully"});

    } catch (error) {
        res.status(500).json({msg: error.message});
    }
});

//LOGIN

router.post('/login', async (req, res)=>{
    try {
        const {email, password} = req.body;
        
        const {error} = loginValidation(req.body);
        if(error) return res.status(400).json(error.details[0].message);

        const user = await User.findOne({email});
        if(!user) return res.status(400).json({msg: "invalid credentials"});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({msg: "invalid credentials"});

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "1h"});
        res.json(token);

    } catch (error) {
        res.status(500).json({msg: error.message});
    }
});

router.get('/me',authMiddleware, async(req, res)=>{
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.send(user);
    } catch (error) {
        res.status(500).json({msg: error.message});
    }

});

export default router;