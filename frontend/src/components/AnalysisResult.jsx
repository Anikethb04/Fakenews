import { AlertTriangle, CheckCircle, BarChart3, Zap } from 'lucide-react';

export const AnalysisResult = ({ result, onReset }) => {
  if (!result) return null;

  const getColorClass = (score) => {
    if (score >= 75) return 'text-green-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getBackgroundColor = (score) => {
    if (score >= 75) return 'from-green-500/20 to-emerald-500/20';
    if (score >= 50) return 'from-yellow-500/20 to-yellow-600/20';
    return 'from-red-500/20 to-pink-500/20';
  };

  const getStatusIcon = (score) => {
    if (score >= 75) return <CheckCircle className="w-8 h-8 text-green-400" />;
    if (score >= 50) return <AlertTriangle className="w-8 h-8 text-yellow-400" />;
    return <AlertTriangle className="w-8 h-8 text-red-400" />;
  };

  return (
    <div className="space-y-6">
      {/* Main Result Card */}
      <div className={`card-elevated bg-gradient-to-br ${getBackgroundColor(result.score)} border border-white/10`}>
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0">{getStatusIcon(result.score)}</div>

          <div className="flex-grow">
            <div className="flex items-baseline gap-4 mb-4">
              <div className="flex items-baseline gap-2">
                <span className={`text-6xl font-bold ${getColorClass(result.score)}`}>
                  {result.score}
                </span>
                <span className="text-2xl text-gray-300">%</span>
              </div>
              <span className="text-lg font-semibold text-gray-300">Credibility Score</span>
            </div>

            <p className="text-gray-300 text-lg mb-4">{result.classification}</p>

            <div className="w-full bg-white/10 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  result.score >= 75
                    ? 'bg-green-500'
                    : result.score >= 50
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${result.score}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Details */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Summary */}
        <div className="card-elevated">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-6 h-6 text-blue-400" />
            <h3 className="text-xl font-bold text-white">Summary</h3>
          </div>
          <p className="text-gray-300 leading-relaxed">{result.summary}</p>
        </div>

        {/* Key Indicators */}
        <div className="card-elevated">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-6 h-6 text-purple-400" />
            <h3 className="text-xl font-bold text-white">Key Indicators</h3>
          </div>
          <ul className="space-y-2">
            {result.indicators && result.indicators.length > 0 ? (
              result.indicators.map((indicator, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-300">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>{indicator}</span>
                </li>
              ))
            ) : (
              <li className="text-gray-400">No specific indicators found</li>
            )}
          </ul>
        </div>
      </div>

      {/* Suspicious Elements */}
      {result.suspiciousElements && result.suspiciousElements.length > 0 && (
        <div className="card-elevated border-2 border-red-500/30 bg-red-500/5">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            <h3 className="text-xl font-bold text-red-400">Suspicious Elements</h3>
          </div>
          <ul className="space-y-2">
            {result.suspiciousElements.map((element, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-300">
                <span className="text-red-400 mt-1">⚠</span>
                <span>{element}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Buttons */}
      <button
        onClick={onReset}
        className="w-full btn btn-primary text-lg py-4 mt-6"
      >
        Analyze Another Article
      </button>
    </div>
  );
};
