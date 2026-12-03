import User from '../models/User.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: {
        exclude: [
          'password',
          'resetPasswordToken',
          'resetPasswordExpires'
        ]
      }
    });

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found.'
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Profile retrieved successfully.',
      data: { user }
    });
  } catch (error) {
    next(error);
  }
};
