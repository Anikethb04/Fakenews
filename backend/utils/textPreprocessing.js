/**
 * Preprocess text for analysis
 */
export const preprocessText = (text) => {
  if (!text) return '';

  // Convert to lowercase
  let processed = text.toLowerCase();

  // Remove extra whitespace
  processed = processed.replace(/\s+/g, ' ').trim();

  // Remove special characters but keep sentence structure
  processed = processed.replace(/[^\w\s.!?'-]/g, '');

  return processed;
};

/**
 * Extract sentences from text
 */
export const extractSentences = (text) => {
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return sentences;
};

/**
 * Calculate text metrics
 */
export const calculateTextMetrics = (text) => {
  const words = text.split(/\s+/);
  const sentences = extractSentences(text);

  return {
    wordCount: words.length,
    sentenceCount: sentences.length,
    avgWordsPerSentence: words.length / (sentences.length || 1),
  };
};

/**
 * Detect suspicious patterns in text
 */
export const detectSuspiciousPatterns = (text) => {
  const patterns = [
    {
      name: 'All caps sentences',
      regex: /\b[A-Z]{4,}\b/g,
      weight: 0.05,
    },
    {
      name: 'Excessive punctuation',
      regex: /[!?]{2,}/g,
      weight: 0.05,
    },
    {
      name: 'Emotional words',
      regex: /\b(shocking|breaking|exclusive|must-see|unbelievable|scandal)\b/gi,
      weight: 0.1,
    },
    {
      name: 'Clickbait patterns',
      regex: /\b(doctors hate|you won\'t believe|this one trick)\b/gi,
      weight: 0.15,
    },
    {
      name: 'Vague sources',
      regex: /\b(sources say|some people|allegedly|rumor has it)\b/gi,
      weight: 0.1,
    },
  ];

  const suspiciousFindings = [];
  let suspicionScore = 0;

  patterns.forEach((pattern) => {
    const matches = text.match(pattern.regex);
    if (matches && matches.length > 0) {
      suspiciousFindings.push({
        pattern: pattern.name,
        count: matches.length,
        weight: pattern.weight,
      });
      suspicionScore += matches.length * pattern.weight;
    }
  });

  return {
    suspiciousFindings,
    suspicionScore: Math.min(suspicionScore, 1),
  };
};
