const router = require('express').Router();
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const notifs = await Notification.find({ recipient: req.user._id })
      .populate('sender', 'username avatar')
      .populate('post', 'content')
      .sort({ createdAt: -1 }).limit(30);
    res.json(notifs);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/read-all', auth, async (req, res) => {
  try {
    await Notification.updateMany({ recipient: req.user._id, read: false }, { read: true });
    res.json({ message: 'Marked all as read' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
