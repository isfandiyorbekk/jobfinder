import express from "express";
import mongoose from "mongoose";
import Vacancy from "../models/Vacancy.js";

const router = express.Router();

// ======================================
// BARCHA E'LONLARNI OLISH
// ======================================

router.get("/", async (req, res) => {
  try {
    const vacancies = await Vacancy.find().sort({ createdAt: -1 });

    res.status(200).json(vacancies);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ======================================
// FAQAT ISH E'LONLARI
// ======================================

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

// ======================================
// FAQAT ISHCHI QIDIRISH E'LONLARI
// ======================================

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

// ======================================
// FOYDALANUVCHINING O'Z E'LONLARI
// ======================================

router.get("/my/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // ID tekshirish
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Foydalanuvchi ID noto'g'ri!",
      });
    }

    // Foydalanuvchining e'lonlarini topish
    const vacancies = await Vacancy.find({
      user: userId,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      vacancies,
    });
  } catch (error) {
    console.error("My vacancies error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ======================================
// YANGI E'LON QO'SHISH
// ======================================

router.post("/", async (req, res) => {
  try {
    const {
      userId,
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

    // Foydalanuvchi ID tekshirish
    if (!mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        message: "Foydalanuvchi ID noto'g'ri!",
      });
    }

    // E'lon turini tekshirish
    if (!["job", "worker"].includes(type)) {
      return res.status(400).json({
        message: "E'lon turi noto'g'ri!",
      });
    }

    // Majburiy maydonlar
    if (
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim() ||
      !phone?.trim()
    ) {
      return res.status(400).json({
        message: "Majburiy maydonlarni to'ldiring!",
      });
    }

    // Kompaniya nomi
    if (type === "job" && !company?.trim()) {
      return res.status(400).json({
        message: "Kompaniya nomini kiriting!",
      });
    }

    // Ish qidirayotgan foydalanuvchi
    if (type === "worker" && (!firstName?.trim() || !lastName?.trim())) {
      return res.status(400).json({
        message: "Ism va familiyani kiriting!",
      });
    }

    // E'lon yaratish
    const vacancy = await Vacancy.create({
      user: userId,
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
      skills: Array.isArray(skills) ? skills : [],
    });

    res.status(201).json({
      success: true,
      message: "E'lon muvaffaqiyatli joylashtirildi!",
      vacancy,
    });
  } catch (error) {
    console.error("Create vacancy error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ======================================
// E'LONNI O'CHIRISH
// ======================================

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "E'lon ID noto'g'ri!",
      });
    }

    const vacancy = await Vacancy.findByIdAndDelete(id);

    if (!vacancy) {
      return res.status(404).json({
        message: "E'lon topilmadi!",
      });
    }

    res.status(200).json({
      success: true,
      message: "E'lon o'chirildi!",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
