import Router from 'express';
import {employeeProfile} from '../mongoose/yeeProfileModel.js';

const yeeRouter=Router();


yeeRouter.get('/api/profile/:id',async(req,res)=>{
    try{
      const {id}=req.params
      const allUser=await employeeProfile.findOne({employeeId:id})
      if(!allUser){
        return res.status(404).json({message:"profile not found"})
      }
      res.status(200).json({message:"Profile is here"})
    }catch(err){
      res.status(400).json({message:err.message})
    }
})

yeeRouter.get('/api/profile',async(req, res)=>{
  try{
    const allUser=await employeeProfile.find()
    res.status(200).json(allUser)
  }catch(err){
    res.status(400).json({message:err.message})
  }
})

yeeRouter.post('/api/profile', async(req,res)=>{
  try{
    const existsingProfile= await employeeProfile.findOne({employeeId:req.body.employeeId});

    if(existsingProfile){
      return res.status(400).json({message:"Profile already exists"})
    }

    const profile= new employeeProfile(req.body)
    await profile.save()
    res.status(200).json({message:"Create user profile"})
  }catch(err){
    res.status(500).json({message:err.message})
  }
})

yeeRouter.patch('/api/editprofile/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const updatedUser = await employeeProfile.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      data: updatedUser
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message
    });
  }
});



export default yeeRouter;