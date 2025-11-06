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
  resolutionReason?: string;
  resolutionDetails?: string;
}

export default function Home() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed'>('ongoing');
  const [showModal, setShowModal] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [resolutionReason, setResolutionReason] = useState('');
  const [resolutionDetails, setResolutionDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
      // Sort by most recent first (descending order)
      const sortedIssues = (data.data || []).sort((a: Issue, b: Issue) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
      setIssues(sortedIssues);
      setError(null);
      setLastUpdated(new Date().toLocaleTimeString());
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
        return 'bg-red-50 text-red-700 border border-red-200';
      case 'high':
        return 'bg-orange-50 text-orange-700 border border-orange-200';
      case 'medium':
        return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
      case 'low':
        return 'bg-blue-50 text-blue-700 border border-blue-200';
      default:
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'in-progress':
        return 'bg-purple-50 text-purple-700 border border-purple-200';
      case 'resolved':
        return 'bg-green-50 text-green-700 border border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'concierge':
        return 'bg-purple-50 text-purple-700 border border-purple-200';
      case 'sms':
        return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'voice':
        return 'bg-indigo-50 text-indigo-700 border border-indigo-200';
      case 'helpdesk':
        return 'bg-cyan-50 text-cyan-700 border border-cyan-200';
      case 'livechat':
        return 'bg-teal-50 text-teal-700 border border-teal-200';
      case 'crm':
        return 'bg-green-50 text-green-700 border border-green-200';
      case 'knowledge-base':
        return 'bg-lime-50 text-lime-700 border border-lime-200';
      case 'articles':
        return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
      case 'answer-engine':
        return 'bg-amber-50 text-amber-700 border border-amber-200';
      case 'dev-platform':
        return 'bg-orange-50 text-orange-700 border border-orange-200';
      case 'capacitydb':
        return 'bg-red-50 text-red-700 border border-red-200';
      case 'automations':
        return 'bg-pink-50 text-pink-700 border border-pink-200';
      case 'workflows':
        return 'bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200';
      case 'intelligent-document-processing':
        return 'bg-violet-50 text-violet-700 border border-violet-200';
      case 'analytics':
        return 'bg-slate-50 text-slate-700 border border-slate-200';
      default:
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  };

  // Helper to format category name for display
  const formatCategoryName = (category: string) => {
    if (category === 'all') return 'All Categories';
    
    // Special cases for proper capitalization
    const specialCases: { [key: string]: string } = {
      'concierge': 'Concierge',
      'sms': 'SMS',
      'voice': 'Voice',
      'helpdesk': 'Helpdesk',
      'livechat': 'LiveChat',
      'crm': 'CRM',
      'knowledge-base': 'Knowledge Base',
      'articles': 'Articles',
      'answer-engine': 'Answer Engine',
      'dev-platform': 'Dev Platform',
      'capacitydb': 'CapacityDB',
      'automations': 'Automations',
      'workflows': 'Workflows',
      'intelligent-document-processing': 'Intelligent Document Processing',
      'analytics': 'Analytics',
    };
    
    return specialCases[category] || category
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const handleCompleteClick = (issue: Issue) => {
    setSelectedIssue(issue);
    setResolutionReason('');
    setResolutionDetails('');
    setShowModal(true);
  };

  const handleCompleteIssue = async () => {
    if (!selectedIssue || !resolutionReason.trim() || !resolutionDetails.trim()) {
      alert('Please provide both reason and resolution details');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`/api/issues/${selectedIssue.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer huddle-hackathon-2025-secret-token',
        },
        body: JSON.stringify({
          status: 'resolved',
          resolutionReason: resolutionReason.trim(),
          resolutionDetails: resolutionDetails.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to complete issue');
      }

      // Refresh issues
      await fetchIssues();
      setShowModal(false);
      setSelectedIssue(null);
      setResolutionReason('');
      setResolutionDetails('');
    } catch (err) {
      console.error(err);
      alert('Failed to complete issue. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Filter issues based on tab (ongoing vs completed)
  const tabFilteredIssues = issues.filter(issue => {
    if (activeTab === 'ongoing') {
      return issue.status === 'open' || issue.status === 'in-progress';
    } else {
      return issue.status === 'resolved';
    }
  });

  // Filter issues based on selected category
  const filteredIssues = selectedCategory === 'all' 
    ? tabFilteredIssues 
    : tabFilteredIssues.filter(issue => issue.category === selectedCategory);

  const categories = [
    'all',
    'analytics',
    'answer-engine',
    'articles',
    'automations',
    'capacitydb',
    'concierge',
    'crm',
    'dev-platform',
    'helpdesk',
    'intelligent-document-processing',
    'knowledge-base',
    'livechat',
    'sms',
    'voice',
    'workflows'
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Header */}
      <header className="bg-[#007DFF] border-b-4 border-[#0066CC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold text-white mb-1">
                Capacity Issue Tracker
              </h1>
              <p className="text-sm text-blue-50">
                Last updated: {lastUpdated || 'Loading...'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="text-blue-50">Total Issues: </span>
                <span className="font-semibold text-white">{issues.length}</span>
              </div>
              {selectedCategory !== 'all' && (
                <div className="text-sm">
                  <span className="text-blue-50">Filtered: </span>
                  <span className="font-semibold text-white">{filteredIssues.length}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        {!loading && !error && (
          <div className="mb-6 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('ongoing')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'ongoing'
                    ? 'border-[#007DFF] text-[#007DFF]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Ongoing Issues
                <span className="ml-2 py-0.5 px-2.5 rounded-full text-xs bg-gray-100 text-gray-900">
                  {issues.filter(i => i.status === 'open' || i.status === 'in-progress').length}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('completed')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'completed'
                    ? 'border-[#007DFF] text-[#007DFF]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Completed Issues
                <span className="ml-2 py-0.5 px-2.5 rounded-full text-xs bg-gray-100 text-gray-900">
                  {issues.filter(i => i.status === 'resolved').length}
                </span>
              </button>
            </nav>
          </div>
        )}

        {/* Filter Section */}
        {!loading && !error && issues.length > 0 && (
          <div className="mb-6 bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label htmlFor="category-filter" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                Filter by Category:
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex-1 sm:max-w-xs px-4 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007DFF] focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {formatCategoryName(category)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="mt-4 text-gray-600">Loading issues...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-red-700 font-medium">{error}</div>
          </div>
        )}

        {!loading && !error && issues.length === 0 && (
          <div className="text-center py-16 bg-white border border-gray-200 rounded-lg">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">All Systems Operational</h3>
            <p className="text-gray-500">
              No capacity issues have been reported.
            </p>
          </div>
        )}

        {!loading && !error && issues.length > 0 && filteredIssues.length === 0 && (
          <div className="text-center py-16 bg-white border border-gray-200 rounded-lg">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No issues in this category</h3>
            <p className="text-gray-500">
              Try selecting a different category filter.
            </p>
          </div>
        )}

        {!loading && !error && filteredIssues.length > 0 && (
          <div className="space-y-4">
            {filteredIssues.map((issue) => (
              <div
                key={issue.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {issue.title}
                        </h3>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getSeverityColor(
                            issue.severity
                          )}`}
                        >
                          {issue.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {issue.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Category:</span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${getCategoryColor(
                          issue.category
                        )}`}
                      >
                        {formatCategoryName(issue.category)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Status:</span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${getStatusColor(
                          issue.status
                        )}`}
                      >
                        {issue.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                    <div className="text-gray-500 ml-auto">
                      {new Date(issue.createdAt).toLocaleString()}
                    </div>
                  </div>

                  {/* Resolution Details (for completed issues) */}
                  {issue.status === 'resolved' && issue.resolutionReason && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="text-sm">
                        <p className="font-medium text-gray-700 mb-1">Why it happened:</p>
                        <p className="text-gray-600 mb-3">{issue.resolutionReason}</p>
                        <p className="font-medium text-gray-700 mb-1">How it was resolved:</p>
                        <p className="text-gray-600">{issue.resolutionDetails}</p>
                      </div>
                    </div>
                  )}

                  {/* Complete Button (only for ongoing issues) */}
                  {(issue.status === 'open' || issue.status === 'in-progress') && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => handleCompleteClick(issue)}
                        className="w-full sm:w-auto px-4 py-2 bg-[#007DFF] text-white text-sm font-medium rounded-lg hover:bg-[#0066CC] transition-colors"
                      >
                        Mark as Completed
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Resolution Modal */}
      {showModal && selectedIssue && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Complete Issue</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{selectedIssue.title}</h3>
                <p className="text-gray-600 text-sm">{selectedIssue.description}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="resolutionReason" className="block text-sm font-medium text-gray-700 mb-2">
                    Why did this issue happen? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="resolutionReason"
                    value={resolutionReason}
                    onChange={(e) => setResolutionReason(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007DFF] focus:border-transparent"
                    placeholder="Explain the root cause of the issue..."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="resolutionDetails" className="block text-sm font-medium text-gray-700 mb-2">
                    How was it resolved? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="resolutionDetails"
                    value={resolutionDetails}
                    onChange={(e) => setResolutionDetails(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007DFF] focus:border-transparent"
                    placeholder="Describe the steps taken to resolve the issue..."
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCompleteIssue}
                  disabled={submitting || !resolutionReason.trim() || !resolutionDetails.trim()}
                  className="flex-1 px-4 py-2 bg-[#007DFF] text-white font-medium rounded-lg hover:bg-[#0066CC] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? 'Completing...' : 'Complete Issue'}
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  disabled={submitting}
                  className="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
