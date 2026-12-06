import mongoose from "mongoose";

const vacancySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    salary: {
      type: String,
      default: "Kelishiladi",
    },
  },
  {
    timestamps: true,
  }
);

const Vacancy = mongoose.model("Vacancy", vacancySchema);

export default Vacancy;
