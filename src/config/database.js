const imageUrls = require('./image_urls.json');

class ImageDatabase {
    constructor() {
        this.imageUrls = imageUrls; 
    }

    getImageUrl(filename) {
        return this.imageUrls[filename] || null;
    }

    hasImage(filename) {
        return filename in this.imageUrls;
    }

    getAllImageIds() {
        return Object.keys(this.imageUrls).map(filename =>
            filename.replace('.png', '')
        );
    }
}

module.exports = new ImageDatabase();
