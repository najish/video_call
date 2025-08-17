const { Op } = require('sequelize');
const { Message } = require('../models');

const saveMessage = async ({ from, to, message }) => {
  try {
    await Message.create({
      senderId: from,     
      receiverId: to,     
      message,
      timestamp: new Date(),
    });
    console.log('Message saved successfully');
  } catch (error) {
    console.error('Error saving message:', error);
  }
};


const loadHistory = async (req, res) => {
  const { from, to } = req.query;

  if (!from || !to) {
    return res.status(400).json({ error: "Missing from or to parameter" });
  }

  try {
    const messages = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: from, receiverId: to },
          { senderId: to, receiverId: from },
        ],
      },
      order: [['createdAt', 'ASC']],
    });

    res.json(messages); // return as JSON
  } catch (err) {
    console.error('Error loading message history:', err);
    res.status(500).json({ error: "Failed to load history" });
  }
};




module.exports = {loadHistory, saveMessage};
