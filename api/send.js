// api/send.js
const axios = require('axios');
const FormData = require('form-data');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, description: 'Method not allowed' });

  const botToken = '8467123418:AAHaESHrbl8IXkrhMyfhRqleggreCI9_9DI';
  const url = `https://api.telegram.org/bot${botToken}/sendPhoto`;

  try {
    const form = new FormData();
    form.append('chat_id', req.body.chat_id);
    form.append('caption', req.body.caption);
    form.append('photo', req.files.photo.data, req.files.photo.name);

    const response = await axios.post(url, form, {
      headers: form.getHeaders()
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(200).json({ ok: false, description: err.message });
  }
};
