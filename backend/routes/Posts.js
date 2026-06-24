const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const authMiddleware = require('../middleware/authMiddleware');

// 1. CREATE A POST (Login required)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;
    const newPost = new Post({
      title,
      content,
      author: req.user.id,
      authorName: req.user.username
    });
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: "Post create pannuvadhil error.", error: error.message });
  }
});

// 2. GET ALL POSTS (Yaru venum naalum paarkalam - No login required)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }); // Pudhu post munnadi varum
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Posts edukka mudiyavillai.", error: error.message });
  }
});

// 3. UPDATE A POST (Oru user avaroda sondha post-ah mattume edit panna mudiyum)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post kidaikkavillai." });

    if (post.author.toString() !== req.user.id) {
      return res.status(401).json({ message: "Intha post-ah edit panna ungaluku urimai illai." });
    }

    const updatedPost = await Post.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: "Update error.", error: error.message });
  }
});

// 4. DELETE A POST (Sondha post-ah mattume delete panna mudiyum)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post kidaikkavillai." });

    if (post.author.toString() !== req.user.id) {
      return res.status(401).json({ message: "Intha post-ah delete panna ungaluku urimai illai." });
    }

    await post.deleteOne();
    res.status(200).json({ message: "Post successfully deleted!" });
  } catch (error) {
    res.status(500).json({ message: "Delete error.", error: error.message });
  }
});

// 5. ADD A COMMENT TO A POST (Login required)
router.post('/:id/comment', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post kidaikkavillai." });

    const newComment = {
      username: req.user.username,
      text: req.body.text
    };

    post.comments.push(newComment);
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Comment add pannuvadhil error.", error: error.message });
  }
});

module.exports = router;