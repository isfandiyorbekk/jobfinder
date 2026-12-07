import mongoose from "mongoose";

const vacancySchema = new mongoose.Schema(
  {
    // E'lon egasi
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // E'lon turi
    type: {
      type: String,
      enum: ["job", "worker"],
      required: true,
    },

    // E'lon sarlavhasi
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Kompaniya ma'lumotlari
    company: {
      type: String,
      default: "",
      trim: true,
    },

    // Ish qidirayotgan foydalanuvchi
    firstName: {
      type: String,
      default: "",
      trim: true,
    },

    lastName: {
      type: String,
      default: "",
      trim: true,
    },

    // E'lon tavsifi
    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Manzil
    location: {
      type: String,
      required: true,
      trim: true,
    },

    // Maosh
    salary: {
      type: String,
      default: "Kelishiladi",
    },

    // Telefon
    phone: {
      type: String,
      required: true,
      trim: true,
    },

    // Tajriba
    experience: {
      type: String,
      default: "Tajriba talab qilinmaydi",
    },

    // Ish turi
    employmentType: {
      type: String,
      default: "Kelishiladi",
    },

    // Ko'nikmalar
    skills: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Vacancy = mongoose.model("Vacancy", vacancySchema);

export default Vacancy;
