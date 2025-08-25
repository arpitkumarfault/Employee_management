import { deepStrictEqual } from 'assert'
import mongoose, { Schema, model, models } from 'mongoose'

const ApprovalRequestSchema = new Schema({
  username: String ,
  email: String,
  role: String,
  company: String,
  superadminname: String,

  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  superAdmin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SuperAdmin',
    required: true,
  },
})

export default models.ApprovalRequest || model('ApprovalRequest', ApprovalRequestSchema)
