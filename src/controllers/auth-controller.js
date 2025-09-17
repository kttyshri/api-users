import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user-model.js";
import { jwtConfig } from "../config/jwt-config.js";
import { ValidationError } from "yup";
import { registerSchema } from "../schemas/auth/register-schema.js";
import { loginSchema } from "../schemas/auth/login-schema.js";

export const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    await registerSchema.validate(req.body, { abortEarly: false });

    const existingUser = await User.findOne({ username });
    if (existingUser)
      return res.status(400).json({ message: "Username already exists" });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = new User({ username, passwordHash });
    await newUser.save();

    const token = jwt.sign({ userId: newUser._id }, jwtConfig.secret, {
      expiresIn: "1h",
    });

    res.status(201).json({ message: "User registered", token });
  } catch (error) {
    console.error(error);
    if (error instanceof ValidationError) {
      return res.status(400).json({ message: error.errors.join(", ") });
    }

    res.status(500).json({ message: "Server error", error });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    await loginSchema.validate(req.body, { abortEarly: false });

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, jwtConfig.secret, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ message: error.errors.join(", ") });
    }

    res.status(500).json({ message: "Server error", error });
  }
};
