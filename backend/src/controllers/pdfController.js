/**
 * PDF Controller
 * Handles PDF file upload, storage, retrieval, and management
 */

const { validationResult } = require('express-validator');
const PDF = require('../models/PDF');

const uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No PDF file provided'
      });
    }

    const { displayName } = req.body;

    const pdf = new PDF({
      originalName: req.file.originalname,
      filename: req.file.filename,
      displayName: displayName || req.file.originalname.replace('.pdf', ''),
      filePath: req.file.path,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      owner: req.user._id
    });

    await pdf.save();

    res.status(201).json({
      success: true,
      message: 'PDF uploaded successfully',
      data: {
        pdf: {
          id: pdf._id,
          uuid: pdf.uuid,
          displayName: pdf.displayName,
          originalName: pdf.originalName,
          fileSize: pdf.fileSize,
          uploadDate: pdf.uploadDate
        }
      }
    });
  } catch (error) {
    console.error('PDF upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload PDF'
    });
  }
};

const getPDFs = async (req, res) => {
  try {
    const pdfs = await PDF.findByOwner(req.user._id);

    res.status(200).json({
      success: true,
      data: {
        pdfs: pdfs.map(pdf => ({
          id: pdf._id,
          uuid: pdf.uuid,
          displayName: pdf.displayName,
          originalName: pdf.originalName,
          fileSize: pdf.fileSize,
          uploadDate: pdf.uploadDate,
          highlightCount: pdf.highlightCount
        }))
      }
    });
  } catch (error) {
    console.error('Get PDFs error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve PDFs'
    });
  }
};

const getPDFByUUID = async (req, res) => {
  try {
    const { uuid } = req.params;

    const pdf = await PDF.findByUUIDAndOwner(uuid, req.user._id);

    if (!pdf) {
      return res.status(404).json({
        success: false,
        message: 'PDF not found or access denied'
      });
    }

    await pdf.updateLastAccessed();

    res.status(200).json({
      success: true,
      data: {
        pdf: {
          id: pdf._id,
          uuid: pdf.uuid,
          displayName: pdf.displayName,
          originalName: pdf.originalName,
          fileSize: pdf.fileSize,
          uploadDate: pdf.uploadDate,
          highlightCount: pdf.highlightCount
        }
      }
    });
  } catch (error) {
    console.error('Get PDF error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve PDF'
    });
  }
};

module.exports = {
  uploadPDF,
  getPDFs,
  getPDFByUUID
};
