
const axios = require('axios');
const cheerio = require('cheerio');

module.exports = async () => {
  const { data } = await axios.get('https://www.thefastmode.com/', {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  const $ = cheerio.load(data);
  const news = [];

  $('h3 a').each((i, el) => {
    news.push({
      title: $(el).text().trim(),
      url: $(el).attr('href'),
      source: 'The Fast Mode'
    });
  });

  return news.slice(0,5);
};
