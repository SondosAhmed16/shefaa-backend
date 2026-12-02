const PlatformSettings = require('../Models/PlatformSettings');

const DEFAULT_SETTINGS = {
  maintenance: false, registrations: true, email: true, sms: true, ai: true,
  docLicense: true, pharmaLicense: true, patientId: false, twoFa: true,
};

let cache = null;
let cacheAt = 0;
const TTL = 10_000; // قصير عشان Vercel بيشغّل أكتر من instance

async function getSettings({ fresh = false } = {}) {
  if (!fresh && cache && Date.now() - cacheAt < TTL) return cache;
  const doc = await PlatformSettings.findOneAndUpdate(
    {},
    { $setOnInsert: DEFAULT_SETTINGS },
    { upsert: true, new: true, lean: true }
  );
  cache = { ...DEFAULT_SETTINGS, ...doc };
  cacheAt = Date.now();
  return cache;
}

const invalidateSettings = () => { cache = null; };

module.exports = { DEFAULT_SETTINGS, getSettings, invalidateSettings };