import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    employeeId:{
      type: String,
      required:true
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      required: true,
    },

    company: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    experience: {
      type: String,
      required: true,
    },

    expectedCTC: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    noticePeriod: {
      type: String,
      required: true,
    },

    resumeHeadline: {
      type: String,
      required: true,
    },

    skills: [
      {
        type: String,
      },
    ],

    education: {
      type: String,
      required: true,
    },

    university: {
      type: String,
      required: true,
    },

    year: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const employeeProfile= mongoose.model("Profile", profileSchema);