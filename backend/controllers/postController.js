import Post from '../models/Post.js';
import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

export const createPost = async (req, res) => {
    const { title, caption } = req.body;
    const imageFile = req.file;

    if (!imageFile) {
        return res.status(400).json({ error: 'Image is required' });
    }

    const postedBy = req.user.id;
    try {
        const uploadResult = await cloudinary.uploader.upload(imageFile.path, {
            folder: 'posts'
        });

        fs.unlinkSync(imageFile.path);

        const postData = {
            content: uploadResult.secure_url, 
            postedBy
        };

        if (title) postData.title = title;
        if (caption) postData.caption = caption;

        const newPost = new Post(postData);
        await newPost.save();

        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({error: 'Error creating post', details: error.message});
    }
};

export const getPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('postedBy').populate('comments.user').sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching posts', error });
    }           
};

export const getPostById = async (req, res) => {
    const { id } = req.params;
    try {
        const post = await Post.findById(id).populate('postedBy', 'username');
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching post', error });
    }
};
export const updatePost = async (req, res) => {
    const { id } = req.params;
    const { title, caption, content } = req.body;

    try {
        const post = await Post.findByIdAndUpdate(id, { title, caption, content }, { new: true });
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Error updating post', error });
    }
};
export const deletePost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Post.findByIdAndDelete(id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.status(200).json({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting post', error });
    }
};
export const addComment = async (req, res) => {
    const { id } = req.params;
    const text = req.body.comment;
    const user = req.user;

    const comment = {
        user: user.id, // Ensure only the ID is stored
        text: text,
    };

    try {
        // Push the new comment
        await Post.findByIdAndUpdate(
            id,
            { $push: { comments: comment } },
            { new: true }
        );

        const updatedPost = await Post.findById(id)
            .populate('postedBy') 
            .populate('comments.user'); 
        res.json(updatedPost);
    } catch (err) {
        console.error("Failed to add comment:", err);
        res.status(500).json({ error: 'Failed to add comment' });
    }
};

export const toggleLike = async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  try {
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();

    res.status(200).json({
      success: true,
      liked: !alreadyLiked,
      totalLikes: post.likes.length,
    });
  } catch (err) {
    console.error('Error liking post:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

