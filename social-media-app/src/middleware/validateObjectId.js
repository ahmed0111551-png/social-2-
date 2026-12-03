const mongoose = require('mongoose');
const AppError = require('../utils/AppError');

// validateObjectId('postId') -> rejects malformed ids with 400 instead of a Mongoose CastError
module.exports = (...params) => (req, res, next) => {
  for (const p of params) {
    if (!mongoose.isValidObjectId(req.params[p])) {
      return next(new AppError(`Invalid ${p}`, 400));
    }
  }
  next();
};
