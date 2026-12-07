import express from "express";
import upload from "../middleware/upload.js";
import checkRole from "../middleware/checkRole.js";
import auth from "../middleware/auth.js";
import userController from "../controllers/User.controller.js";

const router = express.Router();

router.post(
  "/add",
  upload.single("profilePic"),
  
  userController.add
);
router.post("/login", userController.login);

router.get("/getAllUsers", auth, userController.getAllUsers);

router.post("/authLogin", auth,checkRole("admin"), userController.authLogin);

router.post("/logOut", auth, userController.logOut);

export default router;