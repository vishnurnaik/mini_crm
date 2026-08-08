import { Request, Response } from "express";
import { login } from "../services/auth.service";

export async function loginController(
  req: Request,
  res: Response
) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const result = await login(email, password);

    res.json(result);
  } catch (error: any) {
    res.status(401).json({
      message: error.message
    });
  }
}