import express from "express";
import mongoose from "mongoose";
import User from "../models/User.js";

const router = express.Router();

// Barcha foydalanuvchilar
router.get("/", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Foydalanuvchi qo‘shish
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName } = req.body;

    if (!firstName?.trim() || !lastName?.trim()) {
      return res.status(400).json({
        message: "Ism va familiya kiritilishi kerak!",
      });
    }

    const user = await User.create({
      firstName,
      lastName,
    });

    res.status(201).json({
      message: "Foydalanuvchi qo‘shildi!",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Foydalanuvchini o‘chirish
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "ID noto‘g‘ri!",
      });
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Foydalanuvchi topilmadi!",
      });
    }

    res.status(200).json({
      message: "Foydalanuvchi o‘chirildi!",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
