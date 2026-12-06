import express from "express";
import mongoose from "mongoose";
import Vacancy from "../models/Vacancy.js";

const router = express.Router();

// Barcha vakansiyalar
router.get("/", async (req, res) => {
  try {
    const vacancies = await Vacancy.find().sort({ createdAt: -1 });
    res.status(200).json(vacancies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Vakansiya qo‘shish
router.post("/", async (req, res) => {
  try {
    const {
      title,
      company,
      description,
      location,
      salary,
    } = req.body;

    if (!title?.trim() || !company?.trim() ||
        !description?.trim() || !location?.trim()) {
      return res.status(400).json({
        message: "Majburiy maydonlarni to‘ldiring!",
      });
    }

    const vacancy = await Vacancy.create({
      title,
      company,
      description,
      location,
      salary,
    });

    res.status(201).json({
      message: "Vakansiya qo‘shildi!",
      vacancy,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Vakansiyani o‘chirish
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
        message: "Vakansiya topilmadi!",
      });
    }

    res.status(200).json({
      message: "Vakansiya o‘chirildi!",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
