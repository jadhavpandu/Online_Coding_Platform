const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT) || 6379,
    }
});

redisClient.on('error', (err) => {
    console.log('Redis Client Error:', err);
});

module.exports = redisClient;
