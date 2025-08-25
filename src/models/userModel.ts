import mongoose, { Schema, Document, Model } from "mongoose";

export enum UserRole {
  SUPER_ADMIN = "super_admin",
  MANAGER = "manager",
  HR = "hr",
  EMPLOYEE = "employee",
}

export enum UserStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface IUser extends Document {
  userId: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  department?: string;
  status: UserStatus;
  requestReason?: string;
  // approvalDocument?: string;
  createdBy?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema<IUser>({
  userId: {
    type: String,
    required: true,
    unique: true,
  },

  username: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: Object.values(UserRole),
    default: UserRole.EMPLOYEE,
  },

  department: {
    type: String,
  },

  status: {
    type: String,
    enum: Object.values(UserStatus),
    default: function () {
      return this.role === UserRole.SUPER_ADMIN ? UserStatus.PENDING : UserStatus.APPROVED;
    },
  },

  requestReason: {
    type: String,
  },

  // approvalDocument: {
  //   type: String,
  // },

  createdBy: {
    type: String,
  },

  isActive: {
    type: Boolean,
    default: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
