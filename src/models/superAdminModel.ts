import mongoose, { Schema, Document } from 'mongoose'

export interface ISuperAdmin extends Document {
  name: string
  email: string
  password: string
  role: 'super-admin'
  isApproved: boolean
  reason: string
  createdAt: Date
  ApprovalRequests: mongoose.Types.ObjectId[]
}

const SuperAdminSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  companyName: {
    type: String,
    required: true,
  },

  password: { type: String, required: true },
  role: { type: String, enum: ['super-admin'], default: 'super-admin' },
  isApproved: { type: Boolean, default: false },
  reason: { type: String, required: true },

  ApprovalRequests: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ApprovalRequest',
    },
  ],

  createdAt: { type: Date, default: Date.now },
})

const SuperAdmin = mongoose.models.SuperAdmin || mongoose.model<ISuperAdmin>('SuperAdmin', SuperAdminSchema)
export default SuperAdmin
