import { AlertCircle, AlertTriangle, Info, CheckCircle } from 'lucide-react';

const Alert = ({ type = 'info', title, message, action }) => {
  const config = {
    danger: {
      bg: 'bg-red-50 border-red-200',
      text: 'text-red-800',
      icon: AlertCircle,
      iconBg: 'bg-red-100'
    },
    warning: {
      bg: 'bg-yellow-50 border-yellow-200',
      text: 'text-yellow-800',
      icon: AlertTriangle,
      iconBg: 'bg-yellow-100'
    },
    success: {
      bg: 'bg-green-50 border-green-200',
      text: 'text-green-800',
      icon: CheckCircle,
      iconBg: 'bg-green-100'
    },
    info: {
      bg: 'bg-blue-50 border-blue-200',
      text: 'text-blue-800',
      icon: Info,
      iconBg: 'bg-blue-100'
    }
  };

  const { bg, text, icon: Icon, iconBg } = config[type];

  return (
    <div className={`rounded-lg border p-4 ${bg}`}>
      <div className="flex items-start space-x-3">
        <div className={`${iconBg} rounded-lg p-2 flex-shrink-0`}>
          <Icon className={`w-5 h-5 ${text}`} />
        </div>
        <div className="flex-1 min-w-0">
          {title && <h3 className={`font-semibold ${text} mb-1`}>{title}</h3>}
          <p className={`text-sm ${text}`}>{message}</p>
          {action && (
            <button
              onClick={action.onClick}
              className={`mt-3 text-sm font-medium ${text} underline hover:no-underline`}
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Alert;
