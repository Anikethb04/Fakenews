import { Loader } from 'lucide-react';

export const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-50 animate-pulse"></div>
        <Loader className="w-12 h-12 text-purple-400 animate-spin relative" />
      </div>
      <p className="text-gray-300 font-medium text-lg">{message}</p>
    </div>
  );
};
