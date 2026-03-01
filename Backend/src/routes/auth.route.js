const express = require('express');
const authMiddleware = require("../middlewares/auth.middleware.js")
const authRouter = express.Router();

const authController = require('../controllers/auth.controller.js');


authRouter.post('/register', authController.register);
authRouter.post('/login', authController.login);
authRouter.get("/get-me",authMiddleware,authController.getMe)

module.exports = authRouter;
