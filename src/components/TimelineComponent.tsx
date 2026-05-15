import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, DollarSign, FileText, Zap } from 'lucide-react';

export interface TimelineEvent {
  id: string;
  type: 'bill' | 'payment' | 'complaint' | 'service' | 'outage';
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  amount?: number;
}

interface TimelineComponentProps {
  events: TimelineEvent[];
}

const TimelineComponent: React.FC<TimelineComponentProps> = ({ events }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'bill':
        return <FileText className="w-5 h-5" />;
      case 'payment':
        return <DollarSign className="w-5 h-5" />;
      case 'complaint':
        return <AlertCircle className="w-5 h-5" />;
      case 'service':
        return <CheckCircle className="w-5 h-5" />;
      case 'outage':
        return <Zap className="w-5 h-5" />;
      default:
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getColor = (type: string, status: string) => {
    if (status === 'failed') return 'bg-red-100 text-red-600 border-red-200';
    switch (type) {
      case 'bill':
        return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'payment':
        return 'bg-green-100 text-green-600 border-green-200';
      case 'complaint':
        return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'service':
        return 'bg-purple-100 text-purple-600 border-purple-200';
      case 'outage':
        return 'bg-red-100 text-red-600 border-red-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {events.map((event, index) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex gap-4"
        >
          {/* Timeline dot and line */}
          <div className="flex flex-col items-center">
            <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${getColor(event.type, event.status)}`}>
              {getIcon(event.type)}
            </div>
            {index < events.length - 1 && (
              <div className="w-1 h-12 bg-gray-200 mt-2" />
            )}
          </div>

          {/* Event content */}
          <div className="flex-1 pt-2">
            <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                  {event.amount && (
                    <p className="text-sm font-medium text-gray-900 mt-2">
                      Amount: ₹{event.amount.toFixed(2)}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">{formatDate(event.date)}</p>
                  <span className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded ${
                    event.status === 'completed' ? 'bg-green-100 text-green-700' :
                    event.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {event.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TimelineComponent;
