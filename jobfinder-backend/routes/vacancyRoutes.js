import express from "express";
import mongoose from "mongoose";
import Vacancy from "../models/Vacancy.js";

const router = express.Router();

// Barcha e'lonlar
router.get("/", async (req, res) => {
  try {
    const vacancies = await Vacancy.find().sort({
      createdAt: -1,
    });

    res.status(200).json(vacancies);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Faqat ish e'lonlari
router.get("/jobs", async (req, res) => {
  try {
    const jobs = await Vacancy.find({
      type: "job",
    }).sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Faqat ishchi qidirish e'lonlari
router.get("/workers", async (req, res) => {
  try {
    const workers = await Vacancy.find({
      type: "worker",
    }).sort({ createdAt: -1 });

    res.status(200).json(workers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Yangi e'lon qo'shish
router.post("/", async (req, res) => {
  try {
    const {
      type,
      title,
      company,
      firstName,
      lastName,
      description,
      location,
      salary,
      phone,
      experience,
      employmentType,
      skills,
    } = req.body;

    if (!["job", "worker"].includes(type)) {
      return res.status(400).json({
        message: "E'lon turi noto‘g‘ri!",
      });
    }

    if (
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim() ||
      !phone?.trim()
    ) {
      return res.status(400).json({
        message: "Majburiy maydonlarni to‘ldiring!",
      });
    }

    if (type === "job" && !company?.trim()) {
      return res.status(400).json({
        message: "Kompaniya nomini kiriting!",
      });
    }

    if (type === "worker" && (!firstName?.trim() || !lastName?.trim())) {
      return res.status(400).json({
        message: "Ism va familiyani kiriting!",
      });
    }

    const vacancy = await Vacancy.create({
      type,
      title,
      company: type === "job" ? company : "",
      firstName: type === "worker" ? firstName : "",
      lastName: type === "worker" ? lastName : "",
      description,
      location,
      salary,
      phone,
      experience,
      employmentType,
      skills,
    });

    res.status(201).json({
      message: "E'lon muvaffaqiyatli joylashtirildi!",
      vacancy,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// E'lonni o'chirish
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "ID noto‘g‘ri!",
      });
    }

    const vacancy = await Vacancy.findByIdAndDelete(req.params.id);

    if (!vacancy) {
      return res.status(404).json({
        message: "E'lon topilmadi!",
      });
    }

    res.status(200).json({
      message: "E'lon o‘chirildi!",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
