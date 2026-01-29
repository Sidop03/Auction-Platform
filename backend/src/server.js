const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const itemRoutes = require('./routes/items');
const { handleBid } = require('./controllers/auctionController');
require('dotenv').config();

const app = express();
const CLIENT_URL = process.env.CLIENT_URL;

app.use(cors({
    origin: CLIENT_URL,
    methods: ["GET", "POST"]
}));
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: CLIENT_URL,
        methods: ["GET", "POST"]
    }
});

app.set('io', io);

app.use('/items', itemRoutes);

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    socket.on('BID_PLACED', async (data) => {
        try {
            const result = await handleBid(data.itemId, data.amount, socket.id);
            
            io.emit('UPDATE_BID', result);
        } catch (error) {
            socket.emit('BID_ERROR', { message: error.message });
        }
    });
});

const PORT = process.env.PORT || 3478;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));