import { useState, useContext } from 'react';
import { analysisService } from '../services/authService';
import { AnalysisResult } from '../components/AnalysisResult';
import { Alert } from '../components/Alert';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { FileText, Lightbulb, Sparkles, Send, Copy } from 'lucide-react';

export const DashboardPage = () => {
  const [inputType, setInputType] = useState('text');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');

    if (inputType === 'text' && !text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }
    if (inputType === 'url' && !url.trim()) {
      setError('Please enter a URL to analyze');
      return;
    }

    setLoading(true);
    try {
      const analysisData = {
        text: inputType === 'text' ? text : url,
        type: inputType,
      };

      const response = await analysisService.analyze(analysisData);
      setResult(response);
      
      // Add to history
      setHistory([response, ...history]);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setText('');
    setUrl('');
  };

  const handleCopyResult = () => {
    const resultText = `Credibility Score: ${result.score}%\nClassification: ${result.classification}\n\nSummary:\n${result.summary}`;
    navigator.clipboard.writeText(resultText);
    alert('Result copied to clipboard!');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
            Analyze Content for Credibility
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Enter text or a URL to get instant credibility analysis powered by AI
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Analysis Panel */}
          <div className="lg:col-span-2 space-y-6">
            {!result ? (
              <div className="card-elevated">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                    New Analysis
                  </h2>

                  {/* Input Type Tabs */}
                  <div className="flex gap-4 mb-6">
                    <button
                      onClick={() => {
                        setInputType('text');
                        setError('');
                      }}
                      className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                        inputType === 'text'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <FileText className="w-4 h-4 inline mr-2" />
                      Text
                    </button>
                    <button
                      onClick={() => {
                        setInputType('url');
                        setError('');
                      }}
                      className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                        inputType === 'url'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <Lightbulb className="w-4 h-4 inline mr-2" />
                      URL
                    </button>
                  </div>

                  {error && (
                    <div className="mb-6">
                      <Alert
                        type="error"
                        message={error}
                        onClose={() => setError('')}
                      />
                    </div>
                  )}

                  {/* Form */}
                  <form onSubmit={handleAnalyze} className="space-y-4">
                    {inputType === 'text' ? (
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-3">
                          Article or Claim Text
                        </label>
                        <textarea
                          value={text}
                          onChange={(e) => setText(e.target.value)}
                          placeholder="Paste the text you want to analyze here..."
                          className="input-field h-48 resize-none"
                          required
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-3">
                          URL to Analyze
                        </label>
                        <input
                          type="url"
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          placeholder="https://example.com/article"
                          className="input-field"
                          required
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn btn-primary text-lg py-4 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <Send className="w-5 h-5" />
                      {loading ? 'Analyzing...' : 'Analyze Now'}
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {loading && <LoadingSpinner message="Analyzing content..." />}
                {!loading && <AnalysisResult result={result} onReset={handleReset} />}
              </div>
            )}

            {/* Tips Section */}
            {!result && (
              <div className="card-elevated">
                <h3 className="text-xl font-bold text-white mb-4">Tips for Better Analysis</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-purple-400">✓</span>
                    <span>Paste complete articles or longer texts for better analysis</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400">✓</span>
                    <span>Check multiple sources to compare credibility scores</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400">✓</span>
                    <span>Look for sensational language and emotional triggers</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-purple-400">✓</span>
                    <span>Always verify with reputable fact-checking sources</span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Result Summary (if analyzing) */}
            {result && (
              <div className="card-elevated sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">Result</h3>
                  <button
                    onClick={handleCopyResult}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Copy result"
                  >
                    <Copy className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Credibility Score</p>
                    <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text">
                      {result.score}%
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-1">Classification</p>
                    <p className="text-white font-semibold">{result.classification}</p>
                  </div>

                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        result.score >= 75
                          ? 'bg-green-500'
                          : result.score >= 50
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${result.score}%` }}
                    ></div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full btn btn-secondary text-sm py-2"
                  >
                    New Analysis
                  </button>
                </div>
              </div>
            )}

            {/* Recent Analyses */}
            {history.length > 0 && (
              <div className="card-elevated">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="w-full text-left font-bold text-white mb-4 flex items-center justify-between hover:text-purple-400 transition-colors"
                >
                  Recent Analyses ({history.length})
                  <span>{showHistory ? '▼' : '▶'}</span>
                </button>

                {showHistory && (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {history.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => setResult(item)}
                        className="w-full p-3 text-left bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 truncate flex-1">
                            {item.classification}
                          </span>
                          <span
                            className={`font-bold ml-2 flex-shrink-0 ${
                              item.score >= 75
                                ? 'text-green-400'
                                : item.score >= 50
                                ? 'text-yellow-400'
                                : 'text-red-400'
                            }`}
                          >
                            {item.score}%
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Info Card */}
            <div className="card-elevated border border-purple-500/30 bg-purple-500/5">
              <h4 className="font-bold text-purple-400 mb-3">About Analysis</h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                Our AI analyzes text using natural language processing to detect patterns
                commonly associated with misinformation. Scores reflect credibility likelihood
                but should be verified with multiple sources.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
