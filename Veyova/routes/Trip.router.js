import express from "express";
import TripController from "../controllers/Trip.controller.js";
import upload from "../middleware/upload.js"
import auth from "../middleware/auth.js";
import checkRole from "../middleware/checkRole.js";

const router = express.Router();

router.post("/addTrip",auth,checkRole("admin"),upload.single("image"),TripController.addTrip);

export default router;