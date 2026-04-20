import express from "express";
import {
    cookieHome,
    setName,
    visit,
    reset
} from "../controllers/cookieController.js";

const router = express.Router();

router.get("/", cookieHome);
router.get("/set-name", setName);
router.get("/visit", visit);
router.get("/reset", reset);

export default router;