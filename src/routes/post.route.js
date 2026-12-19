const express = require("express")
const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")
const authMiddleware = require("../middlewares/auth.middleware")
const multer = require("multer")


const upload = multer({ storage: multer.memoryStorage() })
const router = express.Router()

router.post('/',
    authMiddleware.authMiddleware,
    upload.single("image"), 
    createPostController
)


module.exports = router;