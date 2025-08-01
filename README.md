# Banner API

A high-performance Node.js API for serving banner images, developed by **Akchual Dev (Lokesh)** and powered by **AimGuard** technology.

## Features

- 🖼️ Serve banner images by ID
- 📊 Health check endpoint
- 🔍 List all available banners
- 🛡️ Security headers with Helmet
- 🌐 CORS enabled
- ⚡ Stream-based image serving
- 📁 Modular project structure
- 🚀 Powered by AimGuard

## Project Structure

```
Banner-API/
├── app.js                 # Main application entry point
├── package.json           # Node.js dependencies and scripts
├── vercel.json           # Vercel deployment configuration
├── src/
│   ├── config/
│   │   └── database.js   # Image database configuration
│   │   └── image_urls.json   # Banner image URL mappings
│   ├── controllers/
│   │   └── bannerController.js  # Request handlers
│   ├── middleware/
│   │   └── errorHandler.js      # Error handling middleware
│   ├── routes/
│   │   └── bannerRoutes.js      # API route definitions
│   └── services/
│       └── imageService.js      # Business logic for image operations
└── README.md
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

## API Endpoints

### Get Banner Image
```
GET /api/banner?id={banner_id}
```

**Example:**
```bash
curl http://localhost:3000/api/banner?id=901000001
```

### Get All Available Banners
```
GET /api/banners
```

**Response:**
```json
{
  "count": 892,
  "banners": ["901000001", "901000002", ...],
  "powered_by": "AimGuard",
  "developer": "Akchual Dev"
}
```

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-08T10:30:00.000Z",
  "service": "Lokes Banner API",
  "powered_by": "AimGuard",
  "developer": "Akchual Dev",
  "version": "1.0.0"
}
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)

## Deployment

### Vercel
The project is configured for Vercel deployment. Simply connect your repository to Vercel.

### Other Platforms
The application can be deployed to any Node.js hosting platform like:
- Heroku
- Railway
- DigitalOcean App Platform
- AWS Elastic Beanstalk

## Error Handling

The API includes comprehensive error handling:
- 400: Missing or invalid parameters
- 404: Banner not found
- 502: External image fetch failed
- 500: Internal server error

## Security Features

- Helmet.js for security headers
- CORS configuration
- Request size limits
- Input validation
- Error message sanitization in production

## Performance

- Stream-based image serving for memory efficiency
- Caching headers for better performance
- Timeout configuration for external requests
- Optimized for high concurrent requests

## About

**Developed by:** Akchual Dev  
**Powered by:** AimGuard  
**Technology:** Node.js, Express.js  
**License:** MIT

---

*Built with ❤️ by Akchual Dev using AimGuard technology* 