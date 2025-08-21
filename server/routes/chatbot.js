// routes/chatbot.js
const express = require('express');
const axios = require('axios');
const router = express.Router();

router.post('/', async (req, res) => {
  const { query } = req.body;
  const apiKey = process.env.OPENAI_API_KEY;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo', // Or 'gpt-4' for more advanced capabilities
        messages: [
          {
            role: 'system',
            content: 'You are a helpful and knowledgeable assistant for a medical store. When asked for a type of medicine (e.g., "fever medicine"), suggest common, over-the-counter options. Always include a disclaimer to consult a doctor. Keep your answers concise.',
          },
          {
            role: 'user',
            content: query,
          },
        ],
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const botMessage = response.data.choices[0].message.content;
    res.json({ message: botMessage });
  } catch (error) {
    console.error('Error with OpenAI API:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Failed to get a response from the chatbot.' });
  }
});

module.exports = router;