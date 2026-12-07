
import HttpError from "./HttpError.js";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
      return next(new HttpError("Auth header is required", 401));
    }

    if (!authHeader.startsWith("Bearer ")) {
      return next(new HttpError("Bearer token is required", 401));
    }

    const token = authHeader.replace("Bearer ", "");

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({
      _id: decode._id,
      "tokens.token": token,
    });

    if (!user) {
      return next(new HttpError("Authentication failed", 401));
    }

    req.user = user;
    req.token = token;

    next();

  } catch (error) {
    return next(new HttpError(error.message, 401));
  }
};

export default auth;
