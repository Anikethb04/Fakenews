import Article from '../models/Article.js';
import { analyzeText, fallbackAnalysis } from '../services/aiService.js';
import { scrapeURL, isValidURL } from '../utils/urlScraper.js';

export const analyzeArticle = async (req, res, next) => {
  try {
    const { text, url } = req.body;
    const userId = req.user.id;

    let contentToAnalyze = text;

    // If URL is provided, scrape it
    if (url) {
      if (!isValidURL(url)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid URL format',
        });
      }

      const scraped = await scrapeURL(url);

      if (!scraped.success) {
        return res.status(400).json({
          success: false,
          message: `Failed to scrape URL: ${scraped.error}`,
        });
      }

      contentToAnalyze = scraped.content;
    }

    if (!contentToAnalyze || contentToAnalyze.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Content must be at least 10 characters',
      });
    }

    // Analyze the text
    let analysisResult;
    try {
      analysisResult = await analyzeText(contentToAnalyze);
    } catch (aiError) {
      console.warn('AI service failed, using fallback:', aiError.message);
      analysisResult = fallbackAnalysis(contentToAnalyze);
    }

    // Save to database
    const article = new Article({
      userId,
      originalText: contentToAnalyze.substring(0, 5000),
      sourceURL: url || null,
      label: analysisResult.label,
      credibilityScore: analysisResult.credibilityScore,
      summary: analysisResult.summary,
      suspiciousSentences: analysisResult.suspiciousSentences || [],
      explanation: analysisResult.explanation,
      textMetrics: analysisResult.textMetrics,
      suspiciousPatterns: analysisResult.suspiciousPatterns,
    });

    await article.save();

    res.status(200).json({
      success: true,
      data: {
        id: article._id,
        label: article.label,
        credibilityScore: article.credibilityScore,
        summary: article.summary,
        suspiciousSentences: article.suspiciousSentences,
        explanation: article.explanation,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { limit = 10, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const articles = await Article.find({ userId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Article.countDocuments({ userId });

    res.status(200).json({
      success: true,
      data: {
        articles,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAnalysis = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const article = await Article.findById(id);

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Analysis not found',
      });
    }

    if (article.userId.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this analysis',
      });
    }

    await Article.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Analysis deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
