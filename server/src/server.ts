import express from "express";
import env from "./config/env.config.js";
import connectDB from "./config/db.config.js";
import authRouter from "./routes/auth/auth.routes.js";
const app = express();

app.use(express.json());

// other API
app.use("/api/v1/auth", authRouter);

// health api
app.use("/health", (req, res) => {
  return res
    .status(200)
    .json({ success: true, message: "Joborbit working successfully" });
});

// creating server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(env.port, () => {
      console.log(`server running successfully at port: ${env.port}`);
    });
  } catch (error) {
    console.error(`mongoDb connection error ${error}`);
  }
};

startServer(); // starting server
