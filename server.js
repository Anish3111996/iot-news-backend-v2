
const express = require('express');
const cors = require('cors');

const iotbusiness = require('./scrapers/iotbusinessnews');
const iotforall = require('./scrapers/iotforall');
const fastmode = require('./scrapers/thefastmode');

const app = express();
app.use(cors());

app.get('/api/news', async (req, res) => {
  try {
    const news = [
      ...(await iotbusiness()),
      ...(await iotforall()),
      ...(await fastmode())
    ];
    res.json(news);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Backend running on port ' + PORT));
