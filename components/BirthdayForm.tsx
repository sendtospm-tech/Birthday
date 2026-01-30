
import React, { useState } from 'react';
import { BirthdayContact } from '../types';
import { generateBirthdayMessage } from '../services/geminiService';
import { Wand2, Calendar, Clock, User, Mail, Sparkles, Loader2 } from 'lucide-react';

interface BirthdayFormProps {
  onSave: (contact: BirthdayContact) => void;
  onCancel: () => void;
  initialData?: BirthdayContact;
}

const BirthdayForm: React.FC<BirthdayFormProps> = ({ onSave, onCancel, initialData }) => {
  const [formData, setFormData] = useState<Partial<BirthdayContact>>(
    initialData || {
      name: '',
      email: '',
      birthday: '',
      scheduledDate: '',
      scheduledTime: '09:00',
      message: '',
      interests: '',
      tone: 'Warm & Heartfelt',
      status: 'scheduled'
    }
  );

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateMessage = async () => {
    if (!formData.name) return alert('Please enter a name first');
    setIsGenerating(true);
    const message = await generateBirthdayMessage(
      formData.name || '',
      formData.interests || 'everything',
      formData.tone || 'warm'
    );
    setFormData(prev => ({ ...prev, message }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.birthday || !formData.scheduledDate || !formData.scheduledTime) {
      return alert('Please fill in all required fields');
    }
    onSave(formData as BirthdayContact);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          {initialData ? 'Edit Birthday Schedule' : 'Schedule New Birthday'}
        </h2>
        <p className="text-indigo-100 text-sm opacity-90">Plan the perfect surprise for your loved ones.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recipient Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Recipient Details</h3>
            
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={formData.name}
                onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={formData.email}
                onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                required
              />
            </div>

            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="text-gray-400 w-4 h-4" />
                <label className="text-xs font-medium text-gray-500">Birthday</label>
              </div>
              <input
                type="date"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={formData.birthday}
                onChange={e => setFormData(p => ({ ...p, birthday: e.target.value }))}
                required
              />
            </div>
          </div>

          {/* Schedule Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Schedule Mailing</h3>
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="text-indigo-400 w-4 h-4" />
                <label className="text-xs font-medium text-gray-500">Send on Date</label>
              </div>
              <input
                type="date"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={formData.scheduledDate}
                onChange={e => setFormData(p => ({ ...p, scheduledDate: e.target.value }))}
                required
              />
            </div>

            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="text-indigo-400 w-4 h-4" />
                <label className="text-xs font-medium text-gray-500">Send at Time</label>
              </div>
              <input
                type="time"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={formData.scheduledTime}
                onChange={e => setFormData(p => ({ ...p, scheduledTime: e.target.value }))}
                required
              />
            </div>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* AI Generator Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              AI Personalization
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Interests (e.g. Hiking, Sci-fi, Cooking)"
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all outline-none"
              value={formData.interests}
              onChange={e => setFormData(p => ({ ...p, interests: e.target.value }))}
            />
            <select
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all outline-none bg-white"
              value={formData.tone}
              onChange={e => setFormData(p => ({ ...p, tone: e.target.value }))}
            >
              <option>Warm & Heartfelt</option>
              <option>Funny & Sarcastic</option>
              <option>Professional & Polished</option>
              <option>Poetic & Deep</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleGenerateMessage}
            disabled={isGenerating}
            className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-700 transition-colors disabled:opacity-50"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            {isGenerating ? 'Generating Magic...' : 'Generate AI Message'}
          </button>

          <textarea
            placeholder="Your message here..."
            className="w-full h-40 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
            value={formData.message}
            onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
            required
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Save Schedule
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 px-6 rounded-xl hover:bg-gray-200 transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BirthdayForm;
