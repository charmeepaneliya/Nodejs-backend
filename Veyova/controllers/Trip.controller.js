import Trip from "../models/Trip.model.js";
import HttpError from "../middleware/HttpError.js"
import cloudinary from "../config/cloudinary.js";

const addTrip = async (req, res, next) => {
  try {
    const {
      name,
      destination,
      duration,
      price,
      rating,
      difficulty,
      overview,
      highlights,
      itinerary,
      inclusions,
      exclusions,
      bestTimeToVisit,
    } = req.body;

      // Check duplicate trip
    const existingTrip = await Trip.findOne({
      name,
      destination,
    });

    if (existingTrip) {
      return next(new HttpError("Trip already exists!", 409));
    }

    const newTrip = {
      name,
      destination,
      duration,
      price,
      rating,
      difficulty,
      overview,
      highlights,
      itinerary,
      inclusions,
      exclusions,
      bestTimeToVisit,
      image: req.file ? req.file.path : null,
      cloudinary_id: req.file ? req.file.filename : null,
    };

    const trip = new Trip(newTrip);
    await trip.save();

    res.status(201).json({
      success: true,
      message: "Trip added successfully! ",
      trip,
    });
  } catch (error) {
     next(new HttpError(error.message, 500));
  }
};

export default {addTrip};
