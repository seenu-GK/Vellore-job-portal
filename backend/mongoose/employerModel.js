import mongoose from "mongoose";

const EmployerSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  mobile: {
    type: Number,
    required: true,
  },website:{
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
});

export const EmployerModel = mongoose.model("Employer", EmployerSchema);