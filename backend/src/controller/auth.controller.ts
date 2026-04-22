import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import db from "../config/db";
import { ResultSetHeader, RowDataPacket } from "mysql2/";
import { JwtPayload, User } from "../types";
import jwt from "jsonwebtoken";
import config from "../config/auth.config";
import svgCaptcha from "svg-captcha";
import session from "express-session";

async function signUp(req: Request, res: Response) {
  try {
    console.log(req.body);

    const { first_name, last_name, user_name, email } = req.body;
    console.log(req.body);
    
    const password = await bcrypt.hash(req.body.password, 8);
    const role_name = "user";
    console.log(password);

    const [roleRows] = await db.query<RowDataPacket[]>(
      `SELECT role_id,role_name From roles WHERE role_name = ? `,
      [role_name],
    );

    const role_id: number = roleRows[0].role_id;
    console.log(role_id);

    const [result] = await db.query<ResultSetHeader>(
      `INSERT INTO users (first_name, last_name, user_name, email, password, role_id) VALUES (?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, user_name, email, password, role_id],
    );

    res.status(201).json({
      id: result.insertId,
      user: { user_name, email },
      message: "user created successfully",
    });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
}

async function signIn(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    console.log(req.body);

    if (!email) {
      res.status(400).json({ error: "email required" });

      return;
    }
    const [rows] = await db.query<User[]>(
      `
            SELECT * from users WHERE email = ? `,
      [email],
    );
    console.log(rows);
    // res.json({ email: rows[0].email });
    if (rows.length == 0) {
      res.status(404).json({
        message: "user is not found",
      });
      return;
    }

    const ispasswordValid = await bcrypt.compare(password, rows[0].password);
    if (!ispasswordValid) {
      res.status(401).json({
        message: "invalid detail",
      });
      return;
    }

     const payload: JwtPayload = {
      id: rows[0].user_id,
      email: rows[0].email,
      role: rows[0].role_id,
    };

    const token = jwt.sign(payload, config.secret, {
      algorithm: "HS256",
      expiresIn: 86400,
    });
console.log(token);

    res.status(200).json({
      accessToken: token,
      message: "Login successful",
    });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
}

async function captchaGenerate(req:Request,res:Response) {
   const captcha = svgCaptcha.create({
    size: 4,        // length of captcha
    noise: 2,       // number of noise lines
    color: true,    // colored text
    background: '#f0f0f0'
  });
  
  // Store the answer in the session for later verification
  (req.session as any).captcha = captcha.text; 
  
  res.status(200).json({ image: captcha.data, text: (req.session as any).captcha });
}

export { signUp, signIn, captchaGenerate };
