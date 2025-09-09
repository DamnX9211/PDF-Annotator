/**
 * PDF Model
 * 
 * MongoDB schema for PDF file metadata and management
 * Each PDF belongs to a user and has a unique UUID
 */

const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const pdfSchema = new mongoose.Schema({
  uuid: {
    type: String,
    default: uuidv4,
    unique: true,
    required: true
  },
  originalName: {
    type: String,
    required: [true, 'Original filename is required'],
    trim: true
  },
  filename: {
    type: String,
    required: [true, 'Stored filename is required']
  },
  displayName: {
    type: String,
    required: [true, 'Display name is required'],
    trim: true,
    maxlength: [100, 'Display name cannot be more than 100 characters']
  },
  filePath: {
    type: String,
    required: [true, 'File path is required']
  },
  fileSize: {
    type: Number,
    required: [true, 'File size is required'],
    min: [0, 'File size must be positive']
  },
  mimeType: {
    type: String,
    required: [true, 'MIME type is required'],
    enum: ['application/pdf'],
    default: 'application/pdf'
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'PDF must have an owner'],
    index: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  uploadDate: {
    type: Date,
    default: Date.now
  },
  lastAccessed: {
    type: Date,
    default: Date.now
  },
  highlightCount: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      delete ret.__v;
      return ret;
    }
  }
});

// Compound index for user's PDFs
pdfSchema.index({ owner: 1, createdAt: -1 });
pdfSchema.index({ uuid: 1 }, { unique: true });

// Update lastAccessed when PDF is accessed
pdfSchema.methods.updateLastAccessed = function() {
  this.lastAccessed = new Date();
  return this.save();
};

// Static method to find PDF by UUID and owner
pdfSchema.statics.findByUUIDAndOwner = function(uuid, ownerId) {
  return this.findOne({ uuid, owner: ownerId, isActive: true });
};

// Static method to find user's PDFs
pdfSchema.statics.findByOwner = function(ownerId, limit = 50, skip = 0) {
  return this.find({ owner: ownerId, isActive: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip)
    .populate('owner', 'name email');
};

// Virtual for file URL
pdfSchema.virtual('fileUrl').get(function() {
  return `/api/files/${this.filename}`;
});

// Ensure virtual fields are serialized
pdfSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('PDF', pdfSchema);
