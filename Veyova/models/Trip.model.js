import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    destination: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Moderate", "Hard"],
    },
    image: {
      type: String,
      required: true,
    },
    cloudinary_id:{
      type: String,
      required: true,
    },
    overview: {
      type: String,
      required: true,
    },
    highlights: [
      {
        type: String,
      },
    ],

    itinerary: [
      {
        day: {
          type: Number,
          required: true,
        },

        title: {
          type: String,
          required: true,
        },

        description: {
          type: String,
          required: true,
        },
      },
    ],

    inclusions: [
      {
        type: String,
      },
    ],

    exclusions: [
      {
        type: String,
      },
    ],

    bestTimeToVisit: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Trip = mongoose.model("Trip",tripSchema);

export default Trip;
