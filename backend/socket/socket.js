const onlineUsers = new Map();

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join', (userId) => {
      onlineUsers.set(userId, socket.id);
      socket.join(userId); // private room per user
      io.emit('online_users', Array.from(onlineUsers.keys()));
    });

    socket.on('disconnect', () => {
      for (const [userId, sId] of onlineUsers) {
        if (sId === socket.id) { onlineUsers.delete(userId); break; }
      }
      io.emit('online_users', Array.from(onlineUsers.keys()));
    });
  });
};
