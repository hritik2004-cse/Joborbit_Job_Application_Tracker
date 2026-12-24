import dotenv from "dotenv";

dotenv.config();

const { MONGODB_URI } = process.env;
const PORT: number = Number(process.env.PORT);
const SALT_ROUNDS: number = Number(process.env.SALT_ROUNDS);

if (!MONGODB_URI) {
  throw new Error("mongoDb uri is not defined");
}

if (!Number.isInteger(PORT)) {
  throw new Error("port is not defined");
}

if (!Number.isInteger(SALT_ROUNDS)) {
  throw new Error("salt rounds is not defined");
}

const env = {
  port: PORT,
  mongodbUri: MONGODB_URI,
  saltRounds: SALT_ROUNDS,
};

export default env;
