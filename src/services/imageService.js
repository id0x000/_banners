const axios = require('axios');
const imageDatabase = require('../config/database');

class ImageService {
    async fetchImage(imageUrl) {
        try {
            const response = await axios.get(imageUrl, {
                responseType: 'stream',
                timeout: 10000,
                headers: {
                    'User-Agent': 'Aimguard-API/1.0'
                }
            });
            
            return {
                stream: response.data,
                contentType: response.headers['content-type'],
                contentLength: response.headers['content-length']
            };
        } catch (error) {
            console.error('Error fetching image:', error.message);
            throw new Error(`Failed to fetch image: ${error.message}`);
        }
    }

    async serveBanner(bannerId) {
        if (!bannerId) {
            throw new Error('Banner ID is required');
        }

        const filename = `${bannerId}.png`;
        
        if (!imageDatabase.hasImage(filename)) {
            throw new Error('Image not found for this ID');
        }

        const imageUrl = imageDatabase.getImageUrl(filename);
        return await this.fetchImage(imageUrl);
    }

    getAllAvailableBanners() {
        return imageDatabase.getAllImageIds();
    }
}

module.exports = new ImageService(); 