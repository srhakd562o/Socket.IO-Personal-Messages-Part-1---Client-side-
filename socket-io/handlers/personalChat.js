// handlers/personalChat.js
const Message = require('../../models/message.model');
const User = require('../../models/user.model');

function personalChatHandler(io, socket) {
  // Join a personal room
  socket.on('join_room', ({ room }) => {
    socket.join(room);
    console.log(`${socket.user?.username} joined room: ${room}`);
  });

  // Handle new personal messages
  socket.on('new_message', async ({ room, content }) => {
    try {
      const user = await User.findByPk(socket.user.id);
      if (!user) return;

      // Save message to DB
      const message = await Message.create({
        userId: user.id,
        content,
        room, // optional: store room info if you want
        timestamp: new Date()
      });

      const fullMessage = await Message.findOne({
        where: { id: message.id },
        include: [{ model: User, attributes: ['username'] }]
      });

      // Emit only to the room
      io.to(room).emit('new_message', fullMessage);
    } catch (err) {
      console.error('Personal chat handler error:', err);
    }
  });
}

module.exports = personalChatHandler;
