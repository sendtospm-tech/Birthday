
import React from 'react';
import { BirthdayContact } from '../types';
import { Mail, Calendar, Clock, Edit2, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

interface BirthdayCardProps {
  contact: BirthdayContact;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const BirthdayCard: React.FC<BirthdayCardProps> = ({ contact, onEdit, onDelete }) => {
  const statusColors = {
    scheduled: 'bg-blue-50 text-blue-600 border-blue-100',
    sent: 'bg-green-50 text-green-600 border-green-100',
    failed: 'bg-red-50 text-red-600 border-red-100',
  };

  const getStatusIcon = () => {
    switch (contact.status) {
      case 'sent': return <CheckCircle className="w-4 h-4" />;
      case 'failed': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="group bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3">
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-lg">
            {contact.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{contact.name}</h3>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <Mail className="w-3 h-3" /> {contact.email}
            </p>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full border flex items-center gap-1 font-medium capitalize ${statusColors[contact.status]}`}>
          {getStatusIcon()}
          {contact.status}
        </span>
      </div>

      <div className="space-y-2 mb-4 bg-gray-50 rounded-xl p-3">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Calendar className="w-3 h-3 text-indigo-400" />
          <span>Birthday: <span className="font-medium text-gray-900">{new Date(contact.birthday).toLocaleDateString()}</span></span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Clock className="w-3 h-3 text-indigo-400" />
          <span>Scheduled: <span className="font-medium text-gray-900">{contact.scheduledDate} @ {contact.scheduledTime}</span></span>
        </div>
      </div>

      <div className="border-t pt-4 flex justify-between items-center">
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(contact.id)}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(contact.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <div className="text-[10px] text-gray-400 font-mono">ID: {contact.id.split('-')[0]}</div>
      </div>
    </div>
  );
};

export default BirthdayCard;
