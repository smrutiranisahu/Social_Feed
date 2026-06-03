const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Get feed (following + own posts)
router.get('/feed', auth, async (req, res) => {
  try {
    const ids = [...req.user.following, req.user._id];
    const posts = await Post.find({ user: { $in: ids } })
      .populate('user', 'username avatar')
      .populate('comments.user', 'username avatar')
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(posts);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Create post
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const post = await Post.create({
      user: req.user._id,
      content: req.body.content,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });
    const populated = await post.populate('user', 'username avatar');
    // Emit to socket
    req.app.get('io').emit('new_post', populated);
    res.status(201).json(populated);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Like / Unlike
router.put('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const liked = post.likes.includes(req.user._id);
    liked ? post.likes.pull(req.user._id) : post.likes.push(req.user._id);
    await post.save();

    if (!liked && post.user.toString() !== req.user._id.toString()) {
      const notif = await Notification.create({
        recipient: post.user, sender: req.user._id, type: 'like', post: post._id,
        message: `${req.user.username} liked your post`
      });
      const populated = await notif.populate('sender', 'username avatar');
      req.app.get('io').to(post.user.toString()).emit('notification', populated);
    }
    res.json({ likes: post.likes, liked: !liked });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    post.comments.push({ user: req.user._id, text: req.body.text });
    await post.save();
    await post.populate('comments.user', 'username avatar');

    if (post.user.toString() !== req.user._id.toString()) {
      const notif = await Notification.create({
        recipient: post.user, sender: req.user._id, type: 'comment', post: post._id,
        message: `${req.user.username} commented on your post`
      });
      const populated = await notif.populate('sender', 'username avatar');
      req.app.get('io').to(post.user.toString()).emit('notification', populated);
    }
    res.json(post.comments);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Delete post
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (post.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    await post.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
