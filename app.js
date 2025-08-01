const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const bannerRoutes = require('./src/routes/bannerRoutes');
const { errorHandler, notFoundHandler } = require('./src/middleware/errorHandler');
const imageDatabase = require('./src/config/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use('/api', bannerRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
    try {
        
        app.listen(PORT, () => {
            console.log(`Banner API server running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/api/health`);
            console.log(`Banner endpoint: http://localhost:${PORT}/api/banner?id=YOUR_BANNER_ID`);
            console.log(`Powered by AimGuard | Developed by Akchual Dev`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    startServer();
}

module.exports = app; 