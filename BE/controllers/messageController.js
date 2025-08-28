const Message = require('../models/Message');

exports.createMessage = async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.status(201).json({ success: true, message: 'Tin nhắn của bạn đã được gửi thành công!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi server, không thể gửi tin nhắn.', error });
  }
};

exports.getAllMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ message: 'Không tìm thấy tin nhắn' });
    await message.deleteOne();
    res.status(200).json({ message: 'Tin nhắn đã được xóa thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};
