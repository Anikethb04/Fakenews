// Simple Mock Server for Demo - No External Dependencies
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createHttpServer } from 'http';
import url from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In-memory database
const users = new Map();
const articles = new Map();
let articleIdCounter = 1;

// Fake password hashing (for demo only - NOT production safe!)
function hashPassword(pwd) {
  return Buffer.from(pwd).toString('base64');
}

function comparePassword(pwd, hash) {
  return hashPassword(pwd) === hash;
}

// Mock JWT token generation
function generateToken(userId) {
  return Buffer.from(`token_${userId}_${Date.now()}`).toString('base64');
}

// Simple text analysis for fake news detection
// Hybrid Fake News Detection Engine
function analyzeText(text) {
  // 1. AI Classification Confidence
  const aiConfidence = calculateAIConfidence(text);
  
  // 2. Suspicious Keyword Penalty System
  const keywordPenalty = calculateKeywordPenalty(text);
  
  // 3. Source Credibility Check
  const sourcePenalty = calculateSourcePenalty(text);
  
  // 4. Sensational Tone Detection (Exaggeration Penalty)
  const exaggerationPenalty = calculateExaggerationPenalty(text);
  
  // Final credibility score formula
  let score = (aiConfidence * 0.6) - keywordPenalty - sourcePenalty - exaggerationPenalty;
  score = Math.max(0, Math.min(100, score)); // Clamp between 0-100
  
  // Ensure conspiracy-style articles get < 30% score
  if (isConspiracyContent(text) && score >= 30) {
    score = Math.min(25, score);
  }
  
  const classification = getClassification(score);
  const summary = generateExplanation(text, aiConfidence, keywordPenalty, sourcePenalty, exaggerationPenalty, score);
  const indicators = extractIndicators(text, aiConfidence, keywordPenalty, sourcePenalty, exaggerationPenalty);
  const suspiciousElements = extractSuspiciousElements(text);
  
  return {
    score: Math.round(score),
    classification,
    summary,
    indicators,
    suspiciousElements,
    debugInfo: {
      aiConfidence: Math.round(aiConfidence),
      keywordPenalty: Math.round(keywordPenalty * 100) / 100,
      sourcePenalty: Math.round(sourcePenalty * 100) / 100,
      exaggerationPenalty: Math.round(exaggerationPenalty * 100) / 100
    }
  };
}

// 1. AI Classification Confidence (0-100)
function calculateAIConfidence(text) {
  const lowerText = text.toLowerCase();
  let confidence = 70; // baseline
  
  // Trustworthy indicators
  const trustworthyKeywords = [
    'peer reviewed', 'studies show', 'research indicates', 'according to research',
    'scientists say', 'experts agree', 'data shows', 'analysis reveals',
    'verified', 'confirmed', 'reliable sources', 'credible sources'
  ];
  
  const trustworthyDomains = [
    '.edu', '.org', '.gov', '.ac.uk', '.ac.jp',
    'harvard', 'stanford', 'mit', 'oxford', 'cambridge',
    'cnn', 'bbc', 'reuters', 'ap news', 'associated press'
  ];
  
  trustworthyKeywords.forEach(keyword => {
    if (lowerText.includes(keyword)) confidence += 8;
  });
  
  trustworthyDomains.forEach(domain => {
    if (lowerText.includes(domain)) confidence += 10;
  });
  
  // Professional structure indicators
  if (text.split('\n').length > 3) confidence += 5; // Multiple paragraphs
  if ((text.match(/citation|reference|source|bibliography/gi) || []).length > 0) confidence += 8;
  if ((text.match(/[0-9]{4}/g) || []).length > 3) confidence += 5; // Multiple dates/years
  
  // Reduce confidence for suspicious patterns
  if (lowerText.match(/urgent action|act now|limited time|before they delete/i)) confidence -= 20;
  if ((text.match(/\?{2,}|!{2,}/g) || []).length > 5) confidence -= 15;
  
  return Math.max(0, Math.min(100, confidence));
}

// 2. Suspicious Keyword Penalty System (0-50)
function calculateKeywordPenalty(text) {
  const lowerText = text.toLowerCase();
  let penalty = 0;
  
  // Conspiracy theory keywords (5 points each)
  const conspiracyKeywords = [
    'illuminati', 'new world order', 'deep state', 'shadow government',
    'elites are hiding', 'wake up sheeple', 'do your own research',
    'they don\'t want you to know', 'mainstream media lies', 'cover up',
    'chemtrails', 'agenda 2030', 'globalists', 'reptilians', 'flat earth'
  ];
  
  // Misinformation keywords (3 points each)
  const misinformationKeywords = [
    'miracle cure', 'secret remedy', 'banned treatment', 'cure suppressed',
    'health authorities hide', 'pharmaceutical conspiracy', 'vaccine hoax',
    'proves they lied', 'shocking truth revealed', 'forbidden knowledge'
  ];
  
  // Extreme sensationalism (2 points each)
  const sensationalKeywords = [
    'devastating', 'horrifying', 'shocking', 'unbelievable', 'crazy',
    'insane', 'absolutely mind-blowing', 'world will never be the same'
  ];
  
  conspiracyKeywords.forEach(keyword => {
    const regex = new RegExp(keyword, 'gi');
    const matches = text.match(regex) || [];
    penalty += matches.length * 5;
  });
  
  misinformationKeywords.forEach(keyword => {
    const regex = new RegExp(keyword, 'gi');
    const matches = text.match(regex) || [];
    penalty += matches.length * 3;
  });
  
  sensationalKeywords.forEach(keyword => {
    const regex = new RegExp(keyword, 'gi');
    const matches = text.match(regex) || [];
    penalty += matches.length * 2;
  });
  
  return Math.min(50, penalty);
}

// 3. Source Credibility Check (0-30)
function calculateSourcePenalty(text) {
  const lowerText = text.toLowerCase();
  let penalty = 0;
  
  // Check for vague sourcing
  if (lowerText.match(/according to sources|some say|allegedly|rumor has it/i)) {
    penalty += 8;
  }
  
  // Check for anonymous sources
  if (lowerText.match(/anonymous|unnamed source|whistleblower claims|leaked/i)) {
    penalty += 5;
  }
  
  // Check for personal anecdotes as evidence
  if (lowerText.match(/my friend told me|i heard|someone told me|my cousin/i)) {
    penalty += 10;
  }
  
  // Check for "just asking questions" pattern
  if ((text.match(/why (did|do|doesn't|doesn\'t|won\'t|can\'t)\b/gi) || []).length > 5) {
    penalty += 8;
  }
  
  // Missing sources entirely
  if (!lowerText.match(/http|link|cite|source|reference|from|according|study|report/i)) {
    penalty += 12;
  }
  
  return Math.min(30, penalty);
}

// 4. Sensational Tone Detection - Exaggeration Penalty (0-25)
function calculateExaggerationPenalty(text) {
  let penalty = 0;
  
  // ALL CAPS words (not just first letter)
  const allCapsWords = (text.match(/\b[A-Z]{3,}\b/g) || []).length;
  penalty += Math.min(8, allCapsWords * 0.5);
  
  // Excessive punctuation
  const excessivePunctuation = (text.match(/!{2,}|\?{2,}|\.{2,}/g) || []).length;
  penalty += Math.min(7, excessivePunctuation * 1);
  
  // Emotional language intensity
  const emotionalWords = text.match(
    /\b(outrageous|infuriating|disgusting|horrific|absolutely unacceptable|immoral)\b/gi
  ) || [];
  penalty += Math.min(5, emotionalWords.length * 1);
  
  // Hyperbolic claims
  const hyperbolicClaims = text.match(
    /\b(everyone|nobody|all people|always|never|forever|everyone knows|obviously)\b/gi
  ) || [];
  penalty += Math.min(5, hyperbolicClaims.length * 0.5);
  
  return Math.min(25, penalty);
}

// Check if content is conspiracy-style
function isConspiracyContent(text) {
  const lowerText = text.toLowerCase();
  const conspiracyPatterns = [
    /illuminati|new world order|deep state|shadow government/i,
    /they (don't want|don\'t want|are hiding|are suppressing|don\'t want)/i,
    /wake up|do your own research|think for yourself|question everything/i,
    /mainstream media (lies|is lying|hides|suppresses)/i,
    /conspiracy to (hide|cover up|suppress|control)/i
  ];
  
  const matches = conspiracyPatterns.filter(pattern => pattern.test(lowerText)).length;
  return matches >= 2;
}

// Generate classification
function getClassification(score) {
  if (score >= 75) return 'Likely Real';
  if (score >= 50) return 'Uncertain - Verify';
  if (score >= 30) return 'Likely Fake';
  return 'Likely Conspiracy/Misinformation';
}

// Generate detailed explanation
function generateExplanation(text, aiConf, kwPenalty, srcPenalty, expPenalty, score) {
  let explanation = '';
  
  if (score >= 75) {
    explanation = 'This content appears credible. It uses professional language, cites reliable sources, and avoids sensationalism. Characteristics: ';
    if (aiConf > 80) explanation += 'Strong academic/journalistic quality. ';
    if (kwPenalty < 5) explanation += 'No suspicious keywords detected. ';
    if (srcPenalty < 5) explanation += 'Credible sources cited. ';
  } else if (score >= 50) {
    explanation = 'This content is unclear and requires verification. Mixed signals detected: ';
    if (kwPenalty > 10) explanation += 'Some conspiracy-adjacent language present. ';
    if (srcPenalty > 10) explanation += 'Sources are vague or missing. ';
    if (expPenalty > 8) explanation += 'Sensational tone detected. ';
  } else if (score >= 30) {
    explanation = 'This content shows signs of misinformation. Red flags: ';
    if (kwPenalty > 20) explanation += 'Multiple misinformation keywords detected. ';
    if (expPenalty > 12) explanation += 'Highly sensational language and exaggerated claims. ';
    if (srcPenalty > 15) explanation += 'Lacks credible sources or uses vague attributions. ';
  } else {
    explanation = 'This appears to be conspiracy-style content or deliberate misinformation. Major concerns: ';
    explanation += 'Combines multiple false narrative patterns. ';
    explanation += 'Typical conspiracy markers present (vague "they", calls to "wake up"). ';
    explanation += 'Avoids verifiable sources and peer review. ';
  }
  
  return explanation;
}

// Extract key indicators
function extractIndicators(text, aiConf, kwPenalty, srcPenalty, expPenalty) {
  const indicators = [];
  const lowerText = text.toLowerCase();
  
  // Positive indicators
  if (aiConf > 75) indicators.push('✓ Strong academic/professional quality');
  if (lowerText.includes('.edu') || lowerText.includes('.gov')) indicators.push('✓ Official/educational sources referenced');
  if ((text.match(/http/g) || []).length >= 3) indicators.push('✓ Multiple sources cited');
  if ((text.match(/[0-9]{4}/g) || []).length > 3) indicators.push('✓ Specific dates and statistics provided');
  
  // Negative indicators
  if (kwPenalty > 15) indicators.push('⚠ Conspiracy-adjacent language detected');
  if (kwPenalty > 25) indicators.push('⚠ Strong misinformation indicators');
  if (expPenalty > 12) indicators.push('⚠ Excessive sensationalism and emotional language');
  if (srcPenalty > 15) indicators.push('⚠ Vague sourcing or anonymous attributions');
  if (lowerText.match(/wake up|do your research|they don't want you to know/i)) {
    indicators.push('⚠ Classic conspiracy theory framing');
  }
  
  return indicators.length > 0 ? indicators : ['Text analyzed for credibility'];
}

// Extract suspicious elements
function extractSuspiciousElements(text) {
  const suspicious = [];
  
  // Find suspicious sentences
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10);
  
  sentences.forEach(sentence => {
    if (sentence.match(/wake up|do your research|they don't want|cover up|conspiracy/i)) {
      suspicious.push(sentence.trim().substring(0, 100) + '...');
    }
    if (sentence.match(/!{2,}|\?{2,}|absolutely shocking|unbelievable|devastating/i)) {
      suspicious.push(sentence.trim().substring(0, 100) + '...');
    }
    if (sentence.match(/according to sources|allegedly|rumor|supposedly/i)) {
      suspicious.push('Vague sourcing: ' + sentence.trim().substring(0, 80) + '...');
    }
  });
  
  return suspicious.slice(0, 5); // Return top 5 suspicious elements
}

// HTTP Server
const server = createHttpServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Content-Type', 'application/json');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;
  
  // Parse body
  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    try {
      handleRequest(pathname, req.method, body, res);
    } catch (err) {
      res.writeHead(500);
      res.end(JSON.stringify({ error: err.message }));
    }
  });
});

function handleRequest(pathname, method, body, res) {
  const bodyData = body ? JSON.parse(body) : {};
  
  // Auth Routes
  if (pathname === '/api/auth/register' && method === 'POST') {
    const { name, email, password } = bodyData;
    
    if (users.has(email)) {
      res.writeHead(400);
      res.end(JSON.stringify({ error: 'User already exists' }));
      return;
    }
    
    const userId = `user_${users.size + 1}`;
    users.set(email, {
      id: userId,
      name,
      email,
      password: hashPassword(password)
    });
    
    res.writeHead(201);
    res.end(JSON.stringify({
      user: { id: userId, name, email },
      token: generateToken(userId)
    }));
    return;
  }
  
  if (pathname === '/api/auth/login' && method === 'POST') {
    const { email, password } = bodyData;
    const user = users.get(email);
    
    if (!user || !comparePassword(password, user.password)) {
      res.writeHead(401);
      res.end(JSON.stringify({ error: 'Invalid email or password' }));
      return;
    }
    
    res.writeHead(200);
    res.end(JSON.stringify({
      user: { id: user.id, name: user.name, email: user.email },
      token: generateToken(user.id)
    }));
    return;
  }
  
  // Analysis Routes
  if (pathname === '/api/analysis/analyze' && method === 'POST') {
    const { text, url: articleUrl } = bodyData;
    const textContent = text || `Article from ${articleUrl}. This is a sample article for analysis.`;
    
    const analysis = analyzeText(textContent);
    const articleId = `article_${articleIdCounter++}`;
    
    articles.set(articleId, {
      id: articleId,
      text: textContent,
      url: articleUrl,
      ...analysis,
      createdAt: new Date().toISOString()
    });
    
    res.writeHead(201);
    res.end(JSON.stringify({
      id: articleId,
      ...analysis
    }));
    return;
  }
  
  if (pathname === '/api/analysis/history' && method === 'GET') {
    const results = Array.from(articles.values())
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);
    
    res.writeHead(200);
    res.end(JSON.stringify({
      total: articles.size,
      articles: results
    }));
    return;
  }
  
  if (pathname.startsWith('/api/analysis/history/') && method === 'DELETE') {
    const id = pathname.split('/').pop();
    if (articles.has(id)) {
      articles.delete(id);
      res.writeHead(200);
      res.end(JSON.stringify({ message: 'Deleted' }));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Not found' }));
    }
    return;
  }
  
  // Default 404
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
}

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`✅ Fake News Detector Backend running on http://localhost:${PORT}`);
  console.log(`📝 Demo mode: Using mock analysis engine`);
});
