import mongoose from "mongoose";

const vacancySchema = new mongoose.Schema(
  {
    // E'lon turi: ish yoki ishchi qidirish
    type: {
      type: String,
      enum: ["job", "worker"],
      required: true,
    },

    // Lavozim yoki mutaxassislik
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Kompaniya nomi yoki ishchining ismi
    company: {
      type: String,
      trim: true,
      default: "",
    },

    // Ishchining ismi va familiyasi
    firstName: {
      type: String,
      trim: true,
      default: "",
    },

    lastName: {
      type: String,
      trim: true,
      default: "",
    },

    // Batafsil ma'lumot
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

    // Maosh yoki kutilayotgan ish haqi
    salary: {
      type: String,
      default: "Kelishiladi",
    },

    // Telefon raqami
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
      enum: [
        "To‘liq stavka",
        "Yarim stavka",
        "Masofaviy",
        "Freelance",
        "Amaliyot",
        "Kelishiladi",
      ],
      default: "Kelishiladi",
    },

    // Ko‘nikmalar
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
