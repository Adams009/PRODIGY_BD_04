import redis from 'redis';

// Create Redis client
const client = redis.createClient({
    url: 'redis://localhost:6379'
});

client.connect()
    .then(() => console.log('Connected to Redis'))
    .catch(console.error);

export default client;
