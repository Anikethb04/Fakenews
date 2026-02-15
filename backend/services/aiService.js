import OpenAI from 'openai';
import {
  preprocessText,
  extractSentences,
  calculateTextMetrics,
  detectSuspiciousPatterns,
} from '../utils/textPreprocessing.js';
import { CREDIBILITY_LABELS, CREDIBILITY_THRESHOLDS } from '../config/constants.js';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Analyze text for fake news detection
 */
export const analyzeText = async (text) => {
  try {
    const processedText = preprocessText(text);
    const sentences = extractSentences(text);
    const metrics = calculateTextMetrics(text);
    const { suspiciousFindings, suspicionScore } =
      detectSuspiciousPatterns(text);

    // Call OpenAI for analysis
    const analysisPrompt = `
You are an expert fact-checker and news analyst. Analyze the following text for credibility and fake news indicators.

TEXT:
"${text.substring(0, 2000)}"

Provide analysis in the following JSON format:
{
  "credibilityScore": <number 0-100>,
  "label": "<Real|Fake|Uncertain>",
  "summary": "<3-5 line summary of the article>",
  "suspiciousSentences": [
    {
      "sentence": "<exact sentence from text>",
      "reason": "<why this is suspicious>"
    }
  ],
  "explanation": "<detailed explanation of the analysis>"
}

Focus on:
1. Factual accuracy indicators
2. Source credibility
3. Language patterns (sensationalism, emotional language)
4. Logical consistency
5. Presence of verifiable claims

Return ONLY valid JSON, no additional text.
    `;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are a fake news detection expert. Return only valid JSON response.',
        },
        {
          role: 'user',
          content: analysisPrompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    let aiAnalysis = JSON.parse(response.choices[0].message.content);

    // Adjust credibility score based on local suspicious patterns
    const adjustedScore =
      aiAnalysis.credibilityScore * (1 - Math.min(suspicionScore, 0.3));
    aiAnalysis.credibilityScore = Math.round(adjustedScore);

    // Determine label based on adjusted score
    if (aiAnalysis.credibilityScore >= CREDIBILITY_THRESHOLDS.REAL.min) {
      aiAnalysis.label = CREDIBILITY_LABELS.REAL;
    } else if (
      aiAnalysis.credibilityScore >=
      CREDIBILITY_THRESHOLDS.UNCERTAIN.min
    ) {
      aiAnalysis.label = CREDIBILITY_LABELS.UNCERTAIN;
    } else {
      aiAnalysis.label = CREDIBILITY_LABELS.FAKE;
    }

    return {
      ...aiAnalysis,
      textMetrics: metrics,
      suspiciousPatterns: suspiciousFindings,
    };
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw new Error(
      `Failed to analyze text: ${error.message}`
    );
  }
};

/**
 * Fallback analysis when AI service is unavailable
 */
export const fallbackAnalysis = (text) => {
  const sentences = extractSentences(text);
  const metrics = calculateTextMetrics(text);
  const { suspiciousFindings, suspicionScore } =
    detectSuspiciousPatterns(text);

  // Basic analysis without AI
  let credibilityScore = 70;

  // Reduce score based on suspicious patterns
  credibilityScore -= Math.round(suspicionScore * 40);

  // Reduce score for short texts
  if (metrics.wordCount < 50) {
    credibilityScore -= 15;
  }

  credibilityScore = Math.max(0, Math.min(100, credibilityScore));

  let label = CREDIBILITY_LABELS.REAL;
  if (credibilityScore >= CREDIBILITY_THRESHOLDS.REAL.min) {
    label = CREDIBILITY_LABELS.REAL;
  } else if (credibilityScore >= CREDIBILITY_THRESHOLDS.UNCERTAIN.min) {
    label = CREDIBILITY_LABELS.UNCERTAIN;
  } else {
    label = CREDIBILITY_LABELS.FAKE;
  }

  return {
    label,
    credibilityScore,
    summary: `This ${metrics.wordCount}-word article contains ${suspiciousFindings.length} suspicious patterns. Manual verification recommended.`,
    suspiciousSentences: sentences.slice(0, 5).map((s) => ({
      sentence: s,
      reason: 'Requires manual verification',
      suspicionLevel: 'medium',
    })),
    explanation: `Based on local pattern analysis: Found ${suspiciousFindings.length} suspicious indicators. Article contains ${metrics.sentenceCount} sentences with an average of ${metrics.avgWordsPerSentence.toFixed(2)} words per sentence.`,
    textMetrics: metrics,
    suspiciousPatterns: suspiciousFindings,
  };
};
