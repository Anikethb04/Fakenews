import { useState, useEffect } from 'react';
import { analysisService } from '../services/authService';
import { AnalysisResult } from '../components/AnalysisResult';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import { Trash2 } from 'lucide-react';

export const HistoryPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });

  useEffect(() => {
    fetchHistory();
  }, [pagination.page]);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await analysisService.getHistory(
        pagination.limit,
        pagination.page
      );
      setArticles(data.articles);
      setPagination(data.pagination);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Failed to fetch history'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis?')) {
      return;
    }

    setDeleting(id);
    setError('');

    try {
      await analysisService.deleteAnalysis(id);
      setArticles((prev) => prev.filter((a) => a._id !== id));
      setSuccess('Analysis deleted successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Failed to delete analysis'
      );
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Analysis History
          </h1>
          <p className="text-gray-600">
            View all your previous articles analyses
          </p>
        </div>

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={() => setError('')}
          />
        )}

        {success && (
          <Alert
            type="success"
            message={success}
            onClose={() => setSuccess('')}
          />
        )}

        {loading ? (
          <LoadingSpinner message="Loading history..." />
        ) : articles.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600 text-lg mb-4">No analyses yet</p>
            <p className="text-gray-500">
              Start by analyzing an article in the dashboard
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {articles.map((article) => (
              <div key={article._id} className="relative">
                <AnalysisResult
                  result={{
                    ...article,
                    id: article._id,
                  }}
                  onDelete={handleDelete}
                  isDeleting={deleting === article._id}
                />
              </div>
            ))}

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() =>
                    setPagination((prev) => ({
                      ...prev,
                      page: Math.max(1, prev.page - 1),
                    }))
                  }
                  disabled={pagination.page === 1}
                  className="btn btn-secondary disabled:opacity-50"
                >
                  Previous
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: pagination.pages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() =>
                        setPagination((prev) => ({
                          ...prev,
                          page: i + 1,
                        }))
                      }
                      className={`w-10 h-10 rounded ${
                        pagination.page === i + 1
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() =>
                    setPagination((prev) => ({
                      ...prev,
                      page: Math.min(prev.pages, prev.page + 1),
                    }))
                  }
                  disabled={pagination.page === pagination.pages}
                  className="btn btn-secondary disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}

            <div className="text-center text-sm text-gray-600 mt-4">
              Showing {articles.length} of {pagination.total} analyses
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
