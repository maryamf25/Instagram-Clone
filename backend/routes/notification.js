import express from 'express';
import Notification from '../models/Notification.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all notifications for logged-in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const notifications = await Notification.find({ receiver: req.user._id })
      .populate('sender', 'username profilePic')
      .populate('post')
      .sort({ createdAt: -1 });

    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

export default router;
