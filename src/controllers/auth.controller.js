import User from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
export const register = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.render('auth/signup', {
        title: 'Sign Up',
        error: 'Username and password required'
      });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.render('auth/signup', {
        title: 'Sign Up',
        error: 'Username already exists'
      });
    }

    const hashed = await hashPassword(password);
    const user = await User.create({ username, password: hashed });

    req.session.userId = user._id;

    res.redirect('/dashboard'); // redirect after success
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.render('auth/login', {
        title: 'Login',
        error: 'Invalid username or password'
      });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.render('auth/login', {
        title: 'Login',
        error: 'Invalid username or password'
      });
    }

    req.session.userId = user._id;

    res.redirect('/dashboard');
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

