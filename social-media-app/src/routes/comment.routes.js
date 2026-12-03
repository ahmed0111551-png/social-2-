const router = require('express').Router();
const auth = require('../middleware/auth');
const validateObjectId = require('../middleware/validateObjectId');
const comment = require('../controllers/comment.controller');

router.use(auth);

router
  .route('/:commentId')
  .get(validateObjectId('commentId'), comment.getComment)
  .patch(validateObjectId('commentId'), comment.updateComment)
  .delete(validateObjectId('commentId'), comment.deleteComment);

module.exports = router;
