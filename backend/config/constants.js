export const CREDIBILITY_LABELS = {
  REAL: 'Real',
  FAKE: 'Fake',
  UNCERTAIN: 'Uncertain',
};

export const CREDIBILITY_THRESHOLDS = {
  REAL: { min: 70, max: 100 },
  UNCERTAIN: { min: 40, max: 69 },
  FAKE: { min: 0, max: 39 },
};

export const JWT_CONFIG = {
  secret: process.env.JWT_SECRET || 'default_secret_key',
  expiresIn: process.env.JWT_EXPIRE || '7d',
};
