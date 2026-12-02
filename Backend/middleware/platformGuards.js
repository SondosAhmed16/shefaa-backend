const { getSettings } = require('../services/settingsService');

// middleware/platformGuards.js
exports.maintenanceGuard = async (req, res, next) => {
  try {
    const s = await getSettings();
    if (!s.maintenance) return next();
    const url = req.originalUrl;
    if (url.startsWith('/api/admin') || url.startsWith('/api/auth')) return next();
    return res.status(503).json({ message: 'Platform is under maintenance. Please try again later.' });
  } catch (e) {
    next(); // لو الإعدادات فشلت متوقفش السيستم
  }
};

// حطه على route التسجيل
exports.requireRegistrationsOpen = async (req, res, next) => {
  const s = await getSettings();
  if (!s.registrations) return res.status(403).json({ message: 'New registrations are currently closed.' });
  next();
};