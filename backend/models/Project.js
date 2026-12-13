import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  details: {
    type: String
  },
  technologies: [{
    type: String
  }],
  github: String,
  demo: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.model('Project', projectSchema)
