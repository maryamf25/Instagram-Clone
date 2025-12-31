import User from '../models/User.js';
import Post from '../models/Post.js';
import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

export const getUser = async (req, res) => {
  try {
    let userId = req.params.userId;
    if (!userId || userId === 'current') {
      return res.json(req.user);
    }
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { fullname, bio, username, email } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let profilePicture = user.profilePicture;

    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        folder: 'profile_pictures',
      });
      profilePicture = uploadResult.secure_url;

      fs.unlinkSync(req.file.path);
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        fullname,
        bio,
        username,
        email,
        profilePicture,
      },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export const getUserPosts = async (req, res) => {
  const  userId  = req.params.userId;
  console.log("userId fro posts", userId);

  try {
    const posts = await Post.find({ postedBy: userId })
      .populate('postedBy') // Populate the post author
      .populate({
        path: 'comments.user', // Path to populate inside comments
      })
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts', error });
  }
};
export const getSuggestions = async (req, res) => {
  console.log("fecthing sugggestions")
  try {
    const loggedInUser = req.user;

    const suggestions = await User.find({
      _id: { $ne: loggedInUser._id, $nin: loggedInUser.following },
    }).select('-password -email -__v');

    res.json(suggestions);
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const toggleFollow = async (req, res) => {
  try {
    const currentUserId = req.user.id; // from verified JWT middleware
    const targetUserId = req.params.id;

    if (currentUserId === targetUserId) {
      return res.status(400).json({ error: "You cannot follow yourself." });
    }

    const currentUser = await User.findById(currentUserId);
    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({ error: "User to follow not found." });
    }

    const isFollowing = currentUser.following.includes(targetUserId);

    if (isFollowing) {
      // Unfollow
      currentUser.following.pull(targetUserId);
      targetUser.followers.pull(currentUserId);
    } else {
      // Follow
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);
    }

    await currentUser.save();
    await targetUser.save();

    res.status(200).json({ following: !isFollowing });
  } catch (error) {
    console.error("Error toggling follow:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

