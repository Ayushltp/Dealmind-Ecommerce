const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const logger = require('./utils/logger');
const routes = require('./routes');
const auth = require('./routes/auth');
const products = require('./routes/products');
const negotiationService = require('./services/negotiationService');
const { errorHandler } = require('./middleware/errorHandler');

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = socketIo(server, {
    cors: {
        origin: [
            process.env.FRONTEND_URL || 'http://localhost:5173',
            'http://localhost:4173',
            'https://dealmind.vercel.app' // Add production domain
        ],
        methods: ['GET', 'POST'],
        credentials: true
    }
});

// Middleware
app.use(helmet());
app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'http://localhost:4173',
        'https://dealmind.vercel.app'
    ],
    credentials: true
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api', limiter);

// Connect Database
connectDB();

// Routes
app.use('/api', routes);

// Socket.IO Logic
io.of('/negotiation').on('connection', (socket) => {
    logger.info(`New negotiation client connected: ${socket.id}`);

    socket.on('join_room', (productId) => {
        socket.join(productId);
        logger.info(`Socket ${socket.id} joined room ${productId}`);
    });

    socket.on('negotiate', async (data) => {
        // data: { productId, userId, userOffer, message }
        try {
            const response = await negotiationService.processNegotiation(data);
            // Emit to the specific room (product)
            io.of('/negotiation').to(data.productId).emit('negotiation_response', response);
        } catch (error) {
            logger.error(`Negotiation error: ${error.message}`);
            socket.emit('error', { message: 'Negotiation processing failed' });
        }
    });

    socket.on('disconnect', () => {
        logger.info(`Client disconnected: ${socket.id}`);
    });
});

// Error Handling
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});

// Graceful Shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        logger.info('HTTP server closed');
        process.exit(0);
    });
});

module.exports = app;
