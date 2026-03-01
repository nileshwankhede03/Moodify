const userModel = require('../models/user.model.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 * @errors
 * - 400 Bad Request: Missing required fields or invalid input
 * - 409 Conflict: Username or email already exists
 * - 500 Internal Server Error: Server error during registration
 */
async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    const isAlreadyUserExists = await userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (isAlreadyUserExists) {
      return res.status(409).json({
        message: 'User with the same email or username already exists',
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
    });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '3d' },
    );

    res.cookie('token', token);

    return res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
}

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 * @errors
 * - 400 Bad Request: Missing required fields or invalid input
 * - 401 Unauthorized: Invalid email or password
 * - 500 Internal Server Error: Server error during login
 */
async function login(req, res) {
  try {
    const { email, username, password } = req.body;

    // check for required properties
    if (!password || (!email && !username)) {
      return res.status(400).json({
          message: "Email/Username and password required"
      });
    }

    const user = await userModel
      .findOne({
        $or: [
          {
            email,
          },
          {
            username,
          },
        ],
      })
      .select('+password');

    // console.log(user);
    if (!user) {
      return res.status(400).json({
        message: 'Invalid credentials',
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({
        message: 'Invalid credentials',
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '3d',
      },
    );

    res.cookie('token', token);

    res.status(200).json({
      message: 'User logged in successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
}

async function getMe(req,res) 
{
  const user = await userModel.findById(req.user.id)

  res.status(200).json({
    message : "user fetched successfully",
    user
  })
}

async function logout(req,res) 
{
  const token = res.cookies.token;

  res.clearCookie("token");
}

module.exports = { register, login, getMe , logout};
