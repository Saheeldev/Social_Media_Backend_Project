const express = require("express")
const authController = require("../controllers/auth.controller")

const router = express.Router()

router.post('/register',authController.registerContoller)

router.post('/login',authController.loginController)

module.exports = router