const Post = require('../models/post.model');
const Comment = require('../models/comment.model');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const isOwner = (doc, user) => doc.author.toString() === user._id.toString();

// POST /api/posts
exports.createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const post = await Post.create({ title, content, author: req.user._id });
  res.status(201).json({ success: true, data: post });
});

// GET /api/posts  -> only the logged-in user's posts
exports.getMyPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: posts.length, data: posts });
});

// GET /api/posts/:postId
exports.getPost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId).populate('author', 'name email');
  if (!post) throw new AppError('Post not found', 404);
  res.json({ success: true, data: post });
});

// PATCH /api/posts/:postId  (owner only)
exports.updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new AppError('Post not found', 404);
  if (!isOwner(post, req.user)) throw new AppError('You can only update your own posts', 403);

  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  await post.save();

  res.json({ success: true, data: post });
});

// DELETE /api/posts/:postId  (owner only) - also removes the post's comments
exports.deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.postId);
  if (!post) throw new AppError('Post not found', 404);
  if (!isOwner(post, req.user)) throw new AppError('You can only delete your own posts', 403);

  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();

  res.json({ success: true, message: 'Post and its comments deleted' });
});
