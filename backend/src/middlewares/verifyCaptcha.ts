import { NextFunction, Request, Response } from "express";

export const verifyCaptcha = (req: Request, res: Response, next: NextFunction) => {
      const userInput = req.body.captcha;
       
      console.log("User Input:", userInput);
      console.log("Session Captcha:", (req.session as any).captcha);
  if (userInput === (req.session as any).captcha) {
    next(); // Proceed to next middleware
  } else {
    res.status(400).json({ message: "❌ Invalid captcha. Please try again." });
  }
}