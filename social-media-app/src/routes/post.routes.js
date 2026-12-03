const router = require('express').Router();
const auth = require('../middleware/auth');
const validateObjectId = require('../middleware/validateObjectId');
const post = require('../controllers/post.controller');
const comment = require('../controllers/comment.controller');

router.use(auth);

router.route('/').post(post.createPost).get(post.getMyPosts);

router
  .route('/:postId')
  .get(validateObjectId('postId'), post.getPost)
  .patch(validateObjectId('postId'), post.updatePost)
  .delete(validateObjectId('postId'), post.deletePost);

// Nested: comments that belong to a post
router
  .route('/:postId/comments')
  .post(validateObjectId('postId'), comment.createComment)
  .get(validateObjectId('postId'), comment.getPostComments);

module.exports = router;
