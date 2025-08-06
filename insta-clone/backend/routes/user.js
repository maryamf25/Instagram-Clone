const express = require('express');
const router = express.Router();
const {getUser, updateProfile, getUserPosts, getSuggestions, toggleFollow} = require('../controllers/userController');
const { verifyToken } = require('../middleware/authMiddleware');
const upload = require('../middleware/multer');
// Register route
router.get('/', verifyToken, getUser);
router.put('/editProfile', verifyToken, upload.single('profilePicture'), updateProfile);
router.get('/:userId/posts', verifyToken, getUserPosts); 
router.get('/suggestions', verifyToken, getSuggestions);
router.get('/:userId', verifyToken, getUser);
router.post('/:id/follow', verifyToken, toggleFollow);

module.exports = router;