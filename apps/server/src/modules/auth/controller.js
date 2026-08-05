const ApiResponse = require("../../common/responses/apiResponse");
const {

    registerUser,

    loginUser,

    getProfile: getProfileService,

    updateProfile,

    changePassword,
    uploadProfileImage,

} = require("./service");

const {

    registerSchema,

    loginSchema,

    updateProfileSchema,

    changePasswordSchema,

} = require("./validation");


const register = async (req, res, next) => {
    const { error } = registerSchema.validate(req.body);

if (error) {
    return res.status(400).json(
        new ApiResponse(false, error.details[0].message)
    );
}
    try {
        const user = await registerUser(req.body);

        res.status(201).json(
            new ApiResponse(true, "User registered successfully", user)
        );
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    const { error } = loginSchema.validate(req.body);

if (error) {
    return res.status(400).json(
        new ApiResponse(false, error.details[0].message)
    );
}
    try {
        const { email, password } = req.body;

        const user = await loginUser(email, password);

        res.status(200).json(
            new ApiResponse(true, "Login successful", user)
        );
    } catch (error) {
        next(error);
    }
};

const getProfile = async (req, res, next) => {

    try {

        const user = await getProfileService(
            req.user.userId
        );

        res.status(200).json(

            new ApiResponse(
                true,
                "Profile fetched successfully",
                user
            )

        );

    } catch (error) {

        next(error);

    }

};
const editProfile = async (

    req,

    res,

    next

) => {

    const { error } =

        updateProfileSchema.validate(

            req.body

        );

    if (error) {

        return res.status(400).json(

            new ApiResponse(

                false,

                error.details[0].message

            )

        );

    }

    try {

        const user = await updateProfile(

            req.user.userId,

            req.body

        );

        res.status(200).json(

            new ApiResponse(

                true,

                "Profile updated successfully",

                user

            )

        );

    } catch (error) {

        next(error);

    }

};
const updatePassword = async (

    req,

    res,

    next

) => {

    const { error } =

        changePasswordSchema.validate(

            req.body

        );

    if (error) {

        return res.status(400).json(

            new ApiResponse(

                false,

                error.details[0].message

            )

        );

    }

    try {

        await changePassword(

            req.user.userId,

            req.body

        );

        res.status(200).json(

            new ApiResponse(

                true,

                "Password changed successfully",

                null

            )

        );

    } catch (error) {

        next(error);

    }

};
const uploadProfilePicture = async (
    req,
    res,
    next
) => {

    try {

        const user =
            await uploadProfileImage(
                req.user.userId,
                req.file
            );

        res.status(200).json(

            new ApiResponse(
                true,
                "Profile image uploaded successfully",
                user
            )

        );

    } catch (error) {

        next(error);

    }

};

module.exports = {

    register,

    login,

    getProfile,

    editProfile,

    updatePassword,
    uploadProfilePicture,

};