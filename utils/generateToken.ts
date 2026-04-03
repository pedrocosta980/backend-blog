import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config();

const SECRET = process.env.SECRET || "";

export function generateToken(
  payload: object, 
  options: object = {
    expiresIn: "1h",
  }
): string {
  return jwt.sign(payload, SECRET, options);
}