import User from "../../models/user.model.js";
import { AppError } from "../../utils/appError.utils.js";
import type { RegisterDTO } from "../../dto/auth/register.dto.js";

export const verifyUserNameService = async() => {}

export const registerService = async(data:RegisterDTO) => {
    const userEmailExist = await User.findOne({email:data.email});

    if(userEmailExist){
        throw new AppError(409,"Email already exist, please login")
    }

}