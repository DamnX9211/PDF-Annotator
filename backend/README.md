# PDF Annotator Backend

A robust Node.js backend API for the PDF Annotator application with user authentication, PDF file management, and highlight annotation persistence.

## Features

- **User Authentication**: JWT-based registration and login
- **PDF File Management**: Upload, store, and retrieve PDF files with UUID tracking
- **Highlight Annotations**: Create, read, update, and delete text highlights
- **MongoDB Integration**: Persistent data storage with Mongoose ODM
- **Security**: Helmet, CORS, rate limiting, and input validation
- **File Upload**: Multer-based PDF file handling with size limits

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **File Upload**: Multer
- **Validation**: express-validator
- **Security**: Helmet, CORS, bcryptjs
- **Development**: Nodemon

## Project Structure

```
backend/
├── src/
│   ├── controllers/     # Business logic
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication & error handling
│   ├── utils/           # Helper functions
│   └── server.js        # Application entry point
├── uploads/             # PDF file storage
├── .env.example         # Environment variables template
└── package.json         # Dependencies and scripts
```

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB running locally or connection string ready

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/pdf-annotator
   JWT_SECRET=your-super-secret-jwt-key-here-change-in-production
   JWT_EXPIRE=24h
   MAX_FILE_SIZE=10485760
   FRONTEND_URL=http://localhost:5173
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

### Production

```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### PDF Management
- `POST /api/pdfs/upload` - Upload PDF file (protected)
- `GET /api/pdfs` - List user's PDFs (protected)
- `GET /api/pdfs/:uuid` - Get specific PDF (protected)

### Highlights
- `POST /api/highlights` - Create highlight (protected)
- `GET /api/highlights/pdf/:uuid` - Get PDF highlights (protected)

### Health Check
- `GET /api/health` - Server status

## Database Schema

### User Model
- `email` (String, unique, required)
- `password` (String, hashed, required)
- `name` (String, required)
- `isActive` (Boolean, default: true)
- `lastLogin` (Date)
- `createdAt`, `updatedAt` (timestamps)

### PDF Model
- `uuid` (String, unique, auto-generated)
- `originalName` (String, required)
- `displayName` (String, required)
- `filename` (String, required)
- `filePath` (String, required)
- `fileSize` (Number, required)
- `owner` (ObjectId, ref: User)
- `highlightCount` (Number, default: 0)
- `createdAt`, `updatedAt` (timestamps)

### Highlight Model
- `highlightId` (String, unique)
- `pdfId` (ObjectId, ref: PDF)
- `userId` (ObjectId, ref: User)
- `selectedText` (String, required)
- `highlightAreas` (Array of coordinates)
- `selectionData` (Object with selection info)
- `comment` (String, optional)
- `color` (String, hex color)
- `pageNumber` (Number, required)
- `isActive` (Boolean, default: true)
- `createdAt`, `updatedAt` (timestamps)

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Stateless token-based auth
- **Input Validation**: Comprehensive validation rules
- **File Type Validation**: PDF-only uploads
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Configuration**: Frontend origin whitelisting
- **Helmet**: Security headers
- **File Size Limits**: 10MB maximum per PDF

## Error Handling

The API uses consistent error response format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // validation errors if applicable
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests (when configured)

### File Upload Configuration

PDF files are stored locally in the `uploads/` directory with UUID-based filenames. Configure the upload path and size limits in environment variables.

## Deployment

1. Set `NODE_ENV=production`
2. Configure MongoDB connection string
3. Set secure JWT_SECRET
4. Configure FRONTEND_URL for CORS
5. Ensure uploads directory has write permissions
6. Start with `npm start`

## Contributing

1. Follow the existing code structure and patterns
2. Add proper JSDoc comments for new functions
3. Include error handling and validation
4. Test all endpoints before submitting
5. Update this README for new features

## License

MIT License - see LICENSE file for details
