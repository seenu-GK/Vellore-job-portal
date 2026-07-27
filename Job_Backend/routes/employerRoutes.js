import Router from 'express';
import {EmployerModel} from '../mongoose/employerModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const employer=Router();

employer.get('/employer', (req,res)=>{
  res.send({message:"Root thala"})
})

employer.post('/api/auth/recruiter/registration', async(req, res)=>{
  try{
    const {companyName,email, mobile, website, password, category}=req.body
    const company=await EmployerModel.findOne({email})
    if(company){
      return res.status(400).json({message:"Email already exists"})
    }

    const existingMobile = await EmployerModel.findOne({ mobile });
    if(existingMobile){
       return res.status(400).json({message:"mobile already exists"})     
    }

    const hashed=await bcrypt.hash(password,10)
    const newUser=new EmployerModel({companyName,email, mobile, website, password:hashed, category})
    await newUser.save();
    res.status(201).json({message:"Employer registered successfully"})
  }catch(err){
    res.status(500).json({message:err.message})
  }
})

employer.post('/api/auth/recruiter/login', async(req, res)=>{
    try{
      const {companyName, email, password}=req.body;

      const company=await EmployerModel.findOne({companyName})
      if(!company){
        return res.status(400).json({message:"Company not found"})
      }

      if(company.email !== email){
        return res.status(400).json({message:"Email is incorrect"})
      }

      const isMatch=await bcrypt.compare(password,company.password)

      if(!isMatch){
        return res.status(400).json({message:"Password is incorrect"})
      }

      const token= jwt.sign({id:company._id},"recruiterkey",{expiresIn:"2h"})
      res.status(200).json({success:true,
        message:"Login Successfully",
        token,
        user:company
      })
    }catch(err){
      res.status(400).json({message:err.message})
    }
})
export default employer;