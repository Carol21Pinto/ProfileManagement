import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: String,
  image: String,
  description: String
});

const ProfileSchema = new mongoose.Schema({

  name: String,
  avatar: String,
  bio: String,

  email: String,
  phone: String,
  location: String,

  about: String,

  age: Number,
  gender: String,
  pronouns: String,

  resume: String,
  video: String,

  skills: [String],

  github: String,
  linkedin: String,

  projects: [ProjectSchema]

});

export default mongoose.models.Profile ||
mongoose.model("Profile", ProfileSchema);