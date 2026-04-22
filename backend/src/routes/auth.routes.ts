import express from "express";
import { captchaGenerate, signIn, signUp } from "../controller/auth.controller";
import { checkDuplicateUser } from "../middlewares/verifySignup";
import { veryfyToken } from "../middlewares/auth.JWT";
import { verifyCaptcha } from "../middlewares/verifyCaptcha";

const router = express.Router()

router.post("/signup",checkDuplicateUser,verifyCaptcha,signUp)
router.post("/signin",verifyCaptcha,signIn)
router.get("/captcha",captchaGenerate)

export default router