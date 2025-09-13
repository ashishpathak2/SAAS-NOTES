import jwt from "jsonwebtoken";
import User from "../models/User.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).populate("tenant");
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({
      token: generateToken(user._id),
      user: { id: user._id, email: user.email, role: user.role, tenant: user.tenant.slug },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
