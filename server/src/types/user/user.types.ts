export interface IUser {
  userName: string;
  email: string;
  password: string;
  isVerified: boolean;
  verificationOTP?: string;
  verificationOTPExpiry?: Date | null;
  createdAy: Date;
  updatedAt: Date;
}
