import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  Shield,
  Zap,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';

export const LandingPage = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800">
      {/* Background Animations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
        <div className="absolute bottom-10 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-20 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-8 inline-block">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="text-sm font-semibold text-white">
                  AI-Powered Fact Checking
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 text-white leading-tight">
              Detect Fake News{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Instantly
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Protect yourself and your community from misinformation with AI-powered
              analysis. Get instant credibility scores for any article or claim.
            </p>

            <div className="flex gap-4 justify-center mb-16 flex-wrap">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="btn btn-primary px-8 py-4 text-lg inline-flex items-center gap-2"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="btn btn-primary px-8 py-4 text-lg inline-flex items-center gap-2"
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/login"
                    className="px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-lg hover:border-white/50 transition-colors inline-flex items-center gap-2"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
              <div className="card-elevated p-6">
                <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text mb-2">
                  10K+
                </div>
                <p className="text-gray-300">Articles Analyzed</p>
              </div>
              <div className="card-elevated p-6">
                <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text mb-2">
                  95%
                </div>
                <p className="text-gray-300">Accuracy Rate</p>
              </div>
              <div className="card-elevated p-6">
                <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text mb-2">
                  5K+
                </div>
                <p className="text-gray-300">Active Users</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Why Choose Us?
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Powerful tools designed to help students navigate the digital world safely
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="card-elevated p-8 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Lightning Fast
                </h3>
                <p className="text-gray-400">
                  Get instant analysis results in seconds. No waiting around.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="card-elevated p-8 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  100% Secure
                </h3>
                <p className="text-gray-400">
                  Your data is encrypted and never shared with third parties.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="card-elevated p-8 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Advanced Analytics
                </h3>
                <p className="text-gray-400">
                  Detailed insights into article credibility and risk factors.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="card-elevated p-8 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  AI-Powered
                </h3>
                <p className="text-gray-400">
                  Machine learning algorithms for accurate detection.
                </p>
              </div>

              {/* Feature 5 */}
              <div className="card-elevated p-8 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                  <AlertTriangle className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Real-Time Alerts
                </h3>
                <p className="text-gray-400">
                  Get notified about suspicious claims immediately.
                </p>
              </div>

              {/* Feature 6 */}
              <div className="card-elevated p-8 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Detailed Reports
                </h3>
                <p className="text-gray-400">
                  Comprehensive analysis with sources and credibility ratings.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                How It Works
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Three simple steps to verify any article or claim
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  step: 1,
                  title: 'Paste Content',
                  desc: 'Copy and paste the article or claim you want to verify',
                },
                {
                  step: 2,
                  title: 'AI Analysis',
                  desc: 'Our AI analyzes language patterns and credibility indicators',
                },
                {
                  step: 3,
                  title: 'Get Results',
                  desc: 'Receive a credibility score and detailed breakdown',
                },
                {
                  step: 4,
                  title: 'Track History',
                  desc: 'Save and view your analysis history anytime',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center card-elevated">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Fight Misinformation?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join thousands of students protecting themselves from fake news
            </p>
            {!isAuthenticated && (
              <Link
                to="/register"
                className="btn btn-primary bg-white text-purple-600 hover:bg-gray-100 inline-flex items-center gap-2 px-8 py-4 text-lg"
              >
                Sign Up Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
