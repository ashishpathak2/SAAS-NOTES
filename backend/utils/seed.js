import dotenv from "dotenv";
import mongoose from "mongoose";
import Tenant from "../models/Tenant.js";
import User from "../models/User.js";
import connectDB from "../config/db.js";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    await Tenant.deleteMany();
    await User.deleteMany();

    const acme = await Tenant.create({ name: "Acme", slug: "acme" });
    const globex = await Tenant.create({ name: "Globex", slug: "globex" });

    await User.create([
      { email: "admin@acme.test", password: "password", role: "admin", tenant: acme._id },
      { email: "user@acme.test", password: "password", role: "member", tenant: acme._id },
      { email: "admin@globex.test", password: "password", role: "admin", tenant: globex._id },
      { email: "user@globex.test", password: "password", role: "member", tenant: globex._id },
    ]);

    console.log("✅ Seed data created");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err.message);
    process.exit(1);
  }
};

seed();
