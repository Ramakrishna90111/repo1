import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../models/index.js";

const { User } = db;


const register = async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role: "user",
    });

    res.status(201).json({ message: "Registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const seedAdmin = async () => {
  try {
    const admin = await User.findOne({
      where: { email: process.env.SUPERADMIN_EMAIL },
    });

    if (admin) {
      console.log("Super Admin already exists");
      return;
    }

    const hash = await bcrypt.hash(process.env.SUPERADMIN_PASSWORD, 10);

    await User.create({
      first_name: "Super Admin",
      last_name: "SA",
      email: process.env.SUPERADMIN_EMAIL,
      password: hash,
      role: "superadmin",
    });

    console.log("Super Admin Created");
  } 
  catch (err) 
  {
    console.log("Super Admin seed failed", err);
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔴 SUPERADMIN FROM ENV
    if (
      email === process.env.SUPERADMIN_EMAIL &&
      password === process.env.SUPERADMIN_PASSWORD
    ) {
      const token = jwt.sign(
        { 
        
          role: "superadmin" 
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      return res.json({
        token,
        role: "superadmin",
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({ token, role: user.role});
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};


export { register, seedAdmin,  login };