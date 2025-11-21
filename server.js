require('dotenv').config();
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('photo'), async (req, res) => {
  try {
    const form = new FormData();
    form.append('chat_id', process.env.TELEGRAM_CHAT_ID);
    form.append('photo', fs.createReadStream(req.file.path));

    await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendPhoto`,
      form,
      { headers: form.getHeaders() }
    );

    fs.unlinkSync(req.file.path);

    res.json({ ok: true });
  } catch (e) {
    console.log(e);
    res.json({ ok: false });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server http://localhost:${process.env.PORT} da ishlamoqda`);
});
