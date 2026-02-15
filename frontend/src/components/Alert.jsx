import { AlertCircle, Check, Info, X } from 'lucide-react';

export const Alert = ({ type = 'info', message, onClose }) => {
  const typeStyles = {
    success: 'bg-green-500/20 border-green-500/30 text-green-200',
    error: 'bg-red-500/20 border-red-500/30 text-red-200',
    warning: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-200',
    info: 'bg-blue-500/20 border-blue-500/30 text-blue-200',
  };

  const iconColorMap = {
    success: 'text-green-400',
    error: 'text-red-400',
    warning: 'text-yellow-400',
    info: 'text-blue-400',
  };

  const iconMap = {
    success: <Check className={`w-5 h-5 ${iconColorMap[type]}`} />,
    error: <AlertCircle className={`w-5 h-5 ${iconColorMap[type]}`} />,
    warning: <AlertCircle className={`w-5 h-5 ${iconColorMap[type]}`} />,
    info: <Info className={`w-5 h-5 ${iconColorMap[type]}`} />,
  };

  return (
    <div className={`border rounded-xl p-4 flex items-start gap-3 backdrop-blur-sm ${typeStyles[type]}`}>
      <div className="flex-shrink-0 mt-0.5">{iconMap[type]}</div>
      <div className="flex-1">
        <p className="text-sm font-medium">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
