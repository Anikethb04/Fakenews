import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    originalText: {
      type: String,
      required: true,
    },
    sourceURL: {
      type: String,
      default: null,
    },
    label: {
      type: String,
      enum: ['Real', 'Fake', 'Uncertain'],
      required: true,
    },
    credibilityScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
    suspiciousSentences: [
      {
        sentence: String,
        reason: String,
        suspicionLevel: {
          type: String,
          enum: ['low', 'medium', 'high'],
        },
      },
    ],
    explanation: {
      type: String,
      required: true,
    },
    textMetrics: {
      wordCount: Number,
      sentenceCount: Number,
      avgWordsPerSentence: Number,
    },
    suspiciousPatterns: [
      {
        pattern: String,
        count: Number,
        weight: Number,
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for faster queries
articleSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model('Article', articleSchema);
