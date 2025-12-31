const express = require('express');
const router = express.Router();
const { createPost, getPosts, getPostById, updatePost, deletePost, addComment, toggleLike } = require('../controllers/postController');
const { verifyToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/multer');
const Post = require('../models/Post');

router.post('/', verifyToken, upload.single('image'), createPost);
router.get('/', getPosts);
router.get('/:id', getPostById);
router.put('/:id', verifyToken, updatePost);
router.delete('/:id', verifyToken, deletePost);
router.post('/:id/like', verifyToken, toggleLike);
router.post('/:id/comments', verifyToken, addComment);

module.exports = router;
