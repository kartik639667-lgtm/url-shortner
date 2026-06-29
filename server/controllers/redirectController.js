import Url from '../models/url.js';

// GET /:shortCode — redirect to original URL and increment click count
export const handleRedirect = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ message: 'Short URL not found' });
    }

    res.redirect(301, url.originalUrl);
  } catch (error) {
    console.error('handleRedirect error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};