export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getCredibilityColor = (score) => {
  if (score >= 70) return 'text-green-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-red-600';
};

export const getCredibilityBgColor = (score) => {
  if (score >= 70) return 'bg-green-100';
  if (score >= 40) return 'bg-yellow-100';
  return 'bg-red-100';
};

export const getLabelBadgeClass = (label) => {
  switch (label) {
    case 'Real':
      return 'badge-real';
    case 'Fake':
      return 'badge-fake';
    case 'Uncertain':
      return 'badge-uncertain';
    default:
      return 'badge bg-gray-100 text-gray-800';
  }
};
