import Router from 'express';
import {EmployeeModel} from '../mongoose/employeeModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router=Router();

router.get('/',(req,res)=>{
  res.send({ms:"root"})
})

router.post('/api/auth/employee/registration', async(req,res)=>{
  try{
    const {name, email, password, confirmpassword, category}=req.body;
console.log(req.body)
    if(!name || !email || !password || !confirmpassword || !category){
      return res.status(400).json({message:"All fields are required"})
    }

    if(password !== confirmpassword){
      return res.status(400).json({message:"password do not match"})
    }

    const existingUser= await EmployeeModel.findOne({email});
    if(existingUser){
      return res.status(400).json({message:"Email already exists"})
    }

    const hashpassword=await bcrypt.hash(password,10)
    const newUser=new EmployeeModel({name, email, password:hashpassword, category})
    await newUser.save()
      res.status(201).json({message:"New user created"})
  }catch(err){
    res.status(500).json({message:err.message})
  }
 
})

//login
router.post('/api/auth/sj', async(req, res)=>{
  try{
    const {email,password}=req.body;
    const user=await EmployeeModel.findOne({email})
    if(!user){
      return res.status(400).json({message:"invalid email"})
    }

    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch){
      return res.status(400).json({message:"invalid password"})
    }

    const token=jwt.sign({id:user._id},"sercetkey009",{expiresIn:"2h"})
    res.status(200).json({success:true,
      message:"Login Successfully",
      token,
      user:user
    })
  }catch(err){
    res.status(400).json({message:err.message})
  }
})

const verifyToken=async(req, res, next)=>{
  try{
    const token=req.headers.authorization;
    if(!token){
      return res.status(401).json({message:"Acess denied"})
    }
    const decoded=jwt.verify(token,"sercetkey009")
    req.user=decoded;
    next();
  }catch(err){
    res.status(401).json({message:err.message})
  }
}

router.get('/api/auth/protoken', verifyToken, (req,res)=>{
  res.status(200).json({message:"verify user"})
})

export default router;