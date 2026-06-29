import { nanoid } from 'nanoid';
import Url from '../models/url.js';

// POST /api/urls — shorten a URL
export const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ message: 'URL is required' });
    }

    // Basic URL validation
    try {
      new URL(originalUrl);
    } catch {
      return res.status(400).json({ message: 'Invalid URL format. Include http:// or https://' });
    }

    // Check if this URL was already shortened
    const existing = await Url.findOne({ originalUrl });
    if (existing) {
      return res.status(200).json(existing);
    }

    // Generate unique 7-character short code
    const shortCode = nanoid(7);

    const url = await Url.create({ originalUrl, shortCode });
    res.status(201).json(url);
  } catch (error) {
    console.error('shortenUrl error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/urls — get all URLs with stats
export const getAllUrls = async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 }).limit(50);
    res.status(200).json(urls);
  } catch (error) {
    console.error('getAllUrls error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/urls/:id — delete a URL
export const deleteUrl = async (req, res) => {
  try {
    const url = await Url.findByIdAndDelete(req.params.id);
    if (!url) {
      return res.status(404).json({ message: 'URL not found' });
    }
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error('deleteUrl error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};