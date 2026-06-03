const router = require('express').Router();
const User = require('../models/User');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

router.get('/search', auth, async (req, res) => {
  try {
    const users = await User.find({ username: new RegExp(req.query.q, 'i') })
      .select('username avatar bio').limit(10);
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    const posts = await Post.find({ user: req.params.id })
      .populate('user', 'username avatar')
      .sort({ createdAt: -1 });
    res.json({ user, posts });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/follow/:id', auth, async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString())
      return res.status(400).json({ message: "Can't follow yourself" });
    const target = await User.findById(req.params.id);
    const me = await User.findById(req.user._id);
    const isFollowing = me.following.includes(target._id);
    if (isFollowing) {
      me.following.pull(target._id);
      target.followers.pull(me._id);
    } else {
      me.following.push(target._id);
      target.followers.push(me._id);
      const notif = await Notification.create({
        recipient: target._id, sender: me._id, type: 'follow',
        message: `${me.username} started following you`
      });
      const populated = await notif.populate('sender', 'username avatar');
      req.app.get('io').to(target._id.toString()).emit('notification', populated);
    }
    await me.save(); await target.save();
    res.json({ following: !isFollowing, followersCount: target.followers.length });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
