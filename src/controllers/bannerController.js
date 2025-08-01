const imageService = require('../services/imageService');

class BannerController {
    async serveBanner(req, res) {
        try {
            const { id } = req.query;
            
            if (!id) {
                return res.status(400).json({
                    error: 'Please provide an ID parameter'
                });
            }

            const imageData = await imageService.serveBanner(id);
            
            res.set({
                'Content-Type': imageData.contentType,
                'Content-Length': imageData.contentLength,
                'Cache-Control': 'public, max-age=3600',
                'X-Powered-By': 'Banner API - Akchual Dev'
            });

            imageData.stream.pipe(res);
            
        } catch (error) {
            console.error('Banner serving error:', error.message);
            
            if (error.message.includes('not found')) {
                return res.status(404).json({
                    error: error.message
                });
            }
            
            return res.status(502).json({
                error: error.message
            });
        }
    }

    async getAvailableBanners(req, res) {
        try {
            const banners = imageService.getAllAvailableBanners();
            res.json({
                count: banners.length,
                banners: banners,
                powered_by: 'AimGuard',
                developer: 'Akchual Dev'
            });
        } catch (error) {
            console.error('Error getting available banners:', error.message);
            res.status(500).json({
                error: 'Failed to get available banners'
            });
        }
    }

    async healthCheck(req, res) {
        res.json({
            status: 'OK',
            timestamp: new Date().toISOString(),
            service: 'Banner API',
            powered_by: 'AimGuard',
            developer: 'Akchual Dev',
            version: '1.0.0'
        });
    }
}

module.exports = new BannerController(); 