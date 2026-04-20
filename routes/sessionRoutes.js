import express from "express";
import {
    login,
    home,
    profile,
    logout
} from "../controllers/sessionController.js";

const router = express.Router();

router.get("/", home);
router.get("/login", login);
router.get("/profile", profile);
router.get("/logout", logout);

export default router;