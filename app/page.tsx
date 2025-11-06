'use client';

import { useEffect, useState } from 'react';

interface Issue {
  id: string;
  title: string;
  description: string;
  category: 'concierge' | 'sms' | 'voice' | 'helpdesk' | 'livechat' | 'crm' | 'knowledge-base' | 'articles' | 'answer-engine' | 'dev-platform' | 'capacitydb' | 'automations' | 'workflows' | 'intelligent-document-processing' | 'analytics';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchIssues();
    // Refresh every 5 seconds
    const interval = setInterval(fetchIssues, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await fetch('/api/issues', {
        headers: {
          'Authorization': 'Bearer huddle-hackathon-2025-secret-token',
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch issues');
      }

      const data = await response.json();
      setIssues(data.data || []);
      setError(null);
    } catch (err) {
      setError('Failed to load issues');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in-progress':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'concierge':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'sms':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'voice':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'helpdesk':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'livechat':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'crm':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'knowledge-base':
        return 'bg-lime-100 text-lime-800 border-lime-200';
      case 'articles':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'answer-engine':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'dev-platform':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'capacitydb':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'automations':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'workflows':
        return 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200';
      case 'intelligent-document-processing':
        return 'bg-violet-100 text-violet-800 border-violet-200';
      case 'analytics':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Helper to format category name for display
  const formatCategoryName = (category: string) => {
    if (category === 'all') return 'All Categories';
    return category
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Filter issues based on selected category
  const filteredIssues = selectedCategory === 'all' 
    ? issues 
    : issues.filter(issue => issue.category === selectedCategory);

  const categories = [
    'all',
    'concierge',
    'sms',
    'voice',
    'helpdesk',
    'livechat',
    'crm',
    'knowledge-base',
    'articles',
    'answer-engine',
    'dev-platform',
    'capacitydb',
    'automations',
    'workflows',
    'intelligent-document-processing',
    'analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              Capacity Issue Tracker
            </h1>
            <div className="text-sm text-gray-600">
              Showing: <span className="font-semibold">{filteredIssues.length}</span> of {issues.length}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Section */}
        {!loading && !error && issues.length > 0 && (
          <div className="mb-6 bg-white rounded-lg shadow p-4">
            <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="block w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {formatCategoryName(category)}
                </option>
              ))}
            </select>
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="mt-4 text-gray-600">Loading issues...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && issues.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No issues</h3>
            <p className="mt-1 text-sm text-gray-500">
              No capacity issues have been reported yet.
            </p>
          </div>
        )}

        {!loading && !error && issues.length > 0 && filteredIssues.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No issues in this category</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try selecting a different category filter.
            </p>
          </div>
        )}

        {!loading && !error && filteredIssues.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredIssues.map((issue) => (
              <div
                key={issue.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1">
                    {issue.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {issue.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getCategoryColor(
                      issue.category
                    )}`}
                  >
                    {formatCategoryName(issue.category)}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(
                      issue.severity
                    )}`}
                  >
                    {issue.severity.toUpperCase()}
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                      issue.status
                    )}`}
                  >
                    {issue.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>

                <div className="text-xs text-gray-500">
                  <div>Created: {new Date(issue.createdAt).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
