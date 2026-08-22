import mongoose, { Schema, Model } from 'mongoose';
import { User } from '@/types';

const UserSchema = new Schema<User>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    role: {
      type: String,
      enum: ['student', 'faculty', 'staff', 'security', 'admin'],
      default: 'student',
      required: true,
    },
    studentOrStaffId: { type: String, required: true, index: true },
    department: { type: String },
    phone: { type: String },
    avatarUrl: { type: String },
    isVerified: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const UserModel: Model<User> =
  mongoose.models.User || mongoose.model<User>('User', UserSchema);

export default UserModel;
