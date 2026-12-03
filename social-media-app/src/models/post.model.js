const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, maxlength: 150 },
    content: { type: String, required: [true, 'Post content is required'], trim: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);
