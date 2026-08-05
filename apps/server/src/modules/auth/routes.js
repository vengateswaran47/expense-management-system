const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");

const { register, login, getProfile,editProfile,updatePassword } = require("./controller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authenticate, getProfile);
router.get(
    "/admin-test",
    authenticate,
    authorize("Admin"),
    (req, res) => {
        res.status(200).json(
            new ApiResponse(true, "Welcome Admin")
        );
    }
);
router.put(

    "/profile",

    authenticate,

    editProfile

);
router.put(

    "/change-password",

    authenticate,

    updatePassword

);

module.exports = router;