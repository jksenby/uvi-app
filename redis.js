const { createClient } = require('redis');

const redisClient = createClient({
  url: 'redis://default:RedisApiKey@redis:6379'
});

redisClient.on('error', err => console.error('Redis error:', err));

(async () => {
  await redisClient.connect();
})();

module.exports = redisClient;
