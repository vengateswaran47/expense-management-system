const express = require("express");
const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorize.middleware");
const upload =
require("../../middlewares/upload.middleware");

const { register, login, getProfile,editProfile,updatePassword, uploadProfilePicture } = require("./controller");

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
router.put(
    "/profile/image",
    authenticate,
    upload.single("profileImage"),
    uploadProfilePicture
);

module.exports = router;