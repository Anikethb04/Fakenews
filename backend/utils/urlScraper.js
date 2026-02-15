import axios from 'axios';
import * as cheerio from 'cheerio';

/**
 * Scrape content from URL
 */
export const scrapeURL = async (url) => {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      timeout: 10000,
    });

    const $ = cheerio.load(response.data);

    // Extract title
    const title = $('h1').first().text() || $('title').text();

    // Extract main content
    const content = $('article, [role="main"], .content, .post-content')
      .text()
      .trim();

    // Extract paragraphs
    const paragraphs = [];
    $('p').each((i, elem) => {
      const text = $(elem).text().trim();
      if (text.length > 0) {
        paragraphs.push(text);
      }
    });

    // Extract metadata
    const description =
      $('meta[name="description"]').attr('content') ||
      $('meta[property="og:description"]').attr('content') ||
      '';

    // Combine all text
    const fullText = [title, description, content, paragraphs.join(' ')]
      .filter((t) => t && t.length > 0)
      .join('\n');

    return {
      success: true,
      title,
      content: fullText,
      paragraphs,
      url,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      url,
    };
  }
};

/**
 * Validate URL format
 */
export const isValidURL = (urlString) => {
  try {
    new URL(urlString);
    return true;
  } catch (err) {
    return false;
  }
};
