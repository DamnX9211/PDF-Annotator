/**
 * Highlight Controller
 */

const { validationResult } = require('express-validator');
const Highlight = require('../models/Highlight');
const PDF = require('../models/PDF');

const createHighlight = async (req, res) => {
  try {
    const {
      pdfUuid,
      selectedText,
      highlightAreas,
      selectionData,
      comment,
      color,
      pageNumber
    } = req.body;

    const pdf = await PDF.findByUUIDAndOwner(pdfUuid, req.user._id);
    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found or access denied'
      });
    }

    const highlight = new Highlight({
      pdfId: pdf._id,
      userId: req.user._id,
      selectedText: selectedText.trim(),
      highlightAreas,
      selectionData,
      comment: comment ? comment.trim() : '',
      color: color || '#ffff00',
      pageNumber
    });

    await highlight.save();

    res.status(201).json({
      success: true,
      message: 'Highlight created successfully',
      data: {
        highlight: {
          id: highlight._id,
          highlightId: highlight.highlightId,
          selectedText: highlight.selectedText,
          highlightAreas: highlight.highlightAreas,
          selectionData: highlight.selectionData,
          comment: highlight.comment,
          color: highlight.color,
          pageNumber: highlight.pageNumber,
          createdAt: highlight.createdAt
        }
      }
    });
  } catch (error) {
    console.error('Create highlight error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create highlight'
    });
  }
};

const getHighlightsByPDF = async (req, res) => {
  try {
    const { uuid } = req.params;
    const highlights = await Highlight.findByPDFUUID(uuid, req.user._id);

    res.status(200).json({
      success: true,
      data: {
        highlights: highlights.map(highlight => ({
          id: highlight._id,
          highlightId: highlight.highlightId,
          selectedText: highlight.selectedText,
          highlightAreas: highlight.highlightAreas,
          selectionData: highlight.selectionData,
          comment: highlight.comment,
          color: highlight.color,
          pageNumber: highlight.pageNumber,
          createdAt: highlight.createdAt
        }))
      }
    });
  } catch (error) {
    console.error('Get highlights error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve highlights'
    });
  }
};

module.exports = {
  createHighlight,
  getHighlightsByPDF
};
