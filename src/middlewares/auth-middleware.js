import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt-config.js";

const authMiddleware = (req, res, next) => {
  const header = req.header("Authorization");

  if (!header) {
    return res
      .status(401)
      .json({ message: "No Authorization header provided" });
  }

  try {
    const token = header.startsWith("Bearer ") ? header.slice(7) : header;

    const decoded = jwt.verify(token, jwtConfig.secret); // Secret key used to verify token signature

    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ message: "Invalid token" });
  }
};

export default authMiddleware;
