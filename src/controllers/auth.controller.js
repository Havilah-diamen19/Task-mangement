import User from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/hash.js";

export const register = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Username and password required" });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Username already exists" });
    }

    const hashed = await hashPassword(password);
    const user = await User.create({ username, password: hashed });

    req.session.userId = user._id;
    res
      .status(201)
      .json({ success: true, message: "User registered", userId: user._id });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid username or password" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid username or password" });
    }

    req.session.userId = user._id;
    res.json({ success: true, message: "Logged in", userId: user._id });
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true, message: "Logged out" });
  });
};
