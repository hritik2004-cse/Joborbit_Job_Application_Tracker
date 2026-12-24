import type { Request, Response } from "express";
import { registerService } from "../../service/auth/register.service.js";

// register controller
export const register = async (req: Request, res: Response) => {
  await registerService(req.body);
  res
    .status(201)
    .json({ success: true, message: "Account created successfully" });
};
