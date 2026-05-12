const { validationResult } =
    require("express-validator");

const profileService =
    require("../services/profileService");

const updateProfile = async (
    req,
    res
) => {

    try {

        // check validation
        const errors =
            validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                errors: errors.array()
            });
        }

        const currentUserId =
            req.user.id;

        const updatedUser =
            await profileService.updateProfile(
                currentUserId,
                req.body
            );

        return res.status(200).json({
            message:
                "Update profile success",
            data: updatedUser
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    updateProfile
};