import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Supprimer l'admin existant si besoin
    await User.deleteOne({ email: "admin@travelworld.com" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("Admin1234!", salt);

    const admin = new User({
      username: "admin",
      email: "admin@travelworld.com",
      password: hashedPassword,
      photo: "",
      role: "admin",
    });

    await admin.save();
    console.log("✅ Admin créé avec succès !");
    console.log("📧 Email    : admin@travelworld.com");
    console.log("🔑 Password : Admin1234!");

    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Erreur :", error.message);
    mongoose.connection.close();
  }
};

seedAdmin();