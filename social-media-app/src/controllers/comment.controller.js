const Post = require('../models/post.model');
const Comment = require('../models/comment.model');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/posts/:postId/comments
exports.createComment = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId).select('_id');
  if (!post) throw new AppError('Post not found', 404);

  const comment = await Comment.create({
    content: req.body.content,
    post: post._id,
    author: req.user._id,
  });
  res.status(201).json({ success: true, data: comment });
});

// GET /api/posts/:postId/comments
exports.getPostComments = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId).select('_id');
  if (!post) throw new AppError('Post not found', 404);

  const comments = await Comment.find({ post: post._id })
    .populate('author', 'name')
    .sort({ createdAt: 1 });
  res.json({ success: true, count: comments.length, data: comments });
});

// GET /api/comments/:commentId
exports.getComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.commentId).populate('author', 'name');
  if (!comment) throw new AppError('Comment not found', 404);
  res.json({ success: true, data: comment });
});

// PATCH /api/comments/:commentId  (comment owner only)
exports.updateComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment) throw new AppError('Comment not found', 404);
  if (comment.author.toString() !== req.user._id.toString()) {
    throw new AppError('You can only update your own comments', 403);
  }

  if (req.body.content !== undefined) comment.content = req.body.content;
  await comment.save();

  res.json({ success: true, data: comment });
});

// DELETE /api/comments/:commentId  (comment owner OR post owner)
exports.deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment) throw new AppError('Comment not found', 404);

  const post = await Post.findById(comment.post).select('author');
  const isCommentOwner = comment.author.toString() === req.user._id.toString();
  const isPostOwner = post && post.author.toString() === req.user._id.toString();

  if (!isCommentOwner && !isPostOwner) {
    throw new AppError('Only the comment owner or the post owner can delete this comment', 403);
  }

  await comment.deleteOne();
  res.json({ success: true, message: 'Comment deleted' });
});
