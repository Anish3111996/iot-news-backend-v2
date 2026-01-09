
const axios = require('axios');
const cheerio = require('cheerio');

module.exports = async () => {
  const { data } = await axios.get('https://iotbusinessnews.com/', {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  const $ = cheerio.load(data);
  const news = [];

  $('article').each((i, el) => {
    news.push({
      title: $(el).find('h2').text().trim(),
      url: $(el).find('a').attr('href'),
      source: 'IoT Business News'
    });
  });

  return news.slice(0,5);
};
