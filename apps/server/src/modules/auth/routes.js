const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");

const { register, login, getProfile } = require("./controller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authenticate, getProfile);

module.exports = router;