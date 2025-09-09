/**
 * Highlight Model
 * 
 * MongoDB schema for storing PDF text highlights and annotations
 * Each highlight is linked to a specific PDF and user
 */

const mongoose = require('mongoose');

// Schema for highlight area coordinates
const highlightAreaSchema = new mongoose.Schema({
  height: {
    type: Number,
    required: true,
    min: 0
  },
  left: {
    type: Number,
    required: true,
    min: 0
  },
  top: {
    type: Number,
    required: true,
    min: 0
  },
  width: {
    type: Number,
    required: true,
    min: 0
  },
  pageIndex: {
    type: Number,
    required: true,
    min: 0
  }
}, { _id: false });

// Schema for selection data
const selectionDataSchema = new mongoose.Schema({
  startPageIndex: {
    type: Number,
    required: true,
    min: 0
  },
  startOffset: {
    type: Number,
    required: true,
    min: 0
  },
  startDivIndex: {
    type: Number,
    required: true,
    min: 0
  },
  endPageIndex: {
    type: Number,
    required: true,
    min: 0
  },
  endOffset: {
    type: Number,
    required: true,
    min: 0
  },
  endDivIndex: {
    type: Number,
    required: true,
    min: 0
  }
}, { _id: false });

const highlightSchema = new mongoose.Schema({
  // Unique identifier for the highlight
  highlightId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return new mongoose.Types.ObjectId().toString();
    }
  },

  // Reference to the PDF this highlight belongs to
  pdfId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PDF',
    required: [true, 'PDF reference is required'],
    index: true
  },

  // Reference to the user who created this highlight
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
    index: true
  },

  // The highlighted text content
  selectedText: {
    type: String,
    required: [true, 'Selected text is required'],
    trim: true,
    maxlength: [5000, 'Selected text cannot exceed 5000 characters']
  },

  // Highlight areas (bounding boxes)
  highlightAreas: {
    type: [highlightAreaSchema],
    required: [true, 'Highlight areas are required'],
    validate: {
      validator: function(areas) {
        return areas && areas.length > 0;
      },
      message: 'At least one highlight area is required'
    }
  },

  // Selection data for precise text positioning
  selectionData: {
    type: selectionDataSchema,
    required: true
  },

  // Optional comment/note for the highlight
  comment: {
    type: String,
    trim: true,
    maxlength: [1000, 'Comment cannot exceed 1000 characters'],
    default: ''
  },

  // Highlight color (hex code)
  color: {
    type: String,
    default: '#ffff00',
    validate: {
      validator: function(v) {
        return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(v);
      },
      message: 'Color must be a valid hex code'
    }
  },

  // Page number where the highlight appears
  pageNumber: {
    type: Number,
    required: true,
    min: 1
  },

  // Whether the highlight is active/visible
  isActive: {
    type: Boolean,
    default: true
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

// Compound indexes for efficient queries
highlightSchema.index({ pdfId: 1, userId: 1 });
highlightSchema.index({ userId: 1, createdAt: -1 });
highlightSchema.index({ highlightId: 1 }, { unique: true });

// Static method to find highlights for a specific PDF and user
highlightSchema.statics.findByPDFAndUser = function(pdfId, userId) {
  return this.find({ 
    pdfId, 
    userId, 
    isActive: true 
  }).sort({ createdAt: 1 });
};

// Static method to find highlights by PDF UUID
highlightSchema.statics.findByPDFUUID = async function(pdfUuid, userId) {
  const PDF = mongoose.model('PDF');
  const pdf = await PDF.findOne({ uuid: pdfUuid, owner: userId });

  if (!pdf) {
    throw new Error('PDF not found or not accessible');
  }

  return this.find({
    pdfId: pdf._id,
    userId,
    isActive: true
  }).sort({ createdAt: 1 });
};

// Instance method to soft delete highlight
highlightSchema.methods.softDelete = function() {
  this.isActive = false;
  return this.save();
};

module.exports = mongoose.model('Highlight', highlightSchema);
