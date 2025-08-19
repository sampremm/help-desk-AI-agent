import bcrypt from "bcryptjs";
import express from "express";
import jwt from "jsonwebtoken";
import zod from "zod";
import User from "../models/user.js";

const router = express.Router();

router.post("/register", async (req, res) => {
    const user=zod.object({
        name:zod.string(),
        email:zod.string().email(),
        password:zod.string().min(6)
    }).safeParse(req.body);

    if(!user.success){
        return res.status(400).json({error:user.error.message});
    }

    const {name,email,password}=user.data;

    const userExists=await User.findOne({email});
    if(userExists){
        return res.status(400).json({error:"User already exists"});
    }

    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(password,salt);

    const newUser=new User({
        name,
        email,
        password:hashedPassword
    });

    await newUser.save();

    res.status(200).json({
        _id:newUser._id,
        name:newUser.name,
        email:newUser.email
    })
})