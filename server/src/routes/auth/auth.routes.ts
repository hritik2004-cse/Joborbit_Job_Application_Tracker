import { Router } from "express";
import validate from "../../middleware/validate.middleware.js";
import { registerSchema } from "../../dto/auth/register.dto.js";
import { register } from "../../controllers/auth/register.controller.js";

const authRouter: Router = Router();

// routes
authRouter.route("/register").post(validate(registerSchema), register);

export default authRouter;
