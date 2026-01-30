
import React, { useState, useEffect, useCallback } from 'react';
import { Gift, Plus, Calendar as CalendarIcon, List, Search, SlidersHorizontal, Bell } from 'lucide-react';
import { BirthdayContact } from './types';
import BirthdayForm from './components/BirthdayForm';
import BirthdayCard from './components/BirthdayCard';

const STORAGE_KEY = 'bday_genie_contacts';

const App: React.FC = () => {
  const [contacts, setContacts] = useState<BirthdayContact[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'scheduled' | 'sent'>('all');

  // Persist contacts
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  // Simulation of "background" email sending
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const nowISO = now.toISOString().split('T')[0];
      const nowTime = now.toTimeString().slice(0, 5);

      setContacts(prev => prev.map(contact => {
        if (contact.status === 'scheduled' && 
            contact.scheduledDate <= nowISO && 
            contact.scheduledTime <= nowTime) {
          console.log(`Simulating email send to ${contact.email}...`);
          return { ...contact, status: 'sent' as const };
        }
        return contact;
      }));
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSave = (data: BirthdayContact) => {
    if (editingId) {
      setContacts(prev => prev.map(c => c.id === editingId ? { ...data, id: editingId } : c));
    } else {
      const newContact = { ...data, id: crypto.randomUUID() };
      setContacts(prev => [newContact, ...prev]);
    }
    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleEdit = (id: string) => {
    setEditingId(id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this birthday schedule?')) {
      setContacts(prev => prev.filter(c => c.id !== id));
    }
  };

  const filteredContacts = contacts.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: contacts.length,
    scheduled: contacts.filter(c => c.status === 'scheduled').length,
    sent: contacts.filter(c => c.status === 'sent').length,
  };

  const editingContact = contacts.find(c => c.id === editingId);

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-xl text-white">
              <Gift className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              B-Day Genie
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-full text-sm font-medium text-gray-600">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Service Online
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 pt-8">
        {/* Hero Section / Stats */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
              <div className="relative z-10">
                <h1 className="text-4xl font-extrabold mb-2">Automate Birthday Joy</h1>
                <p className="text-indigo-100 text-lg mb-6 max-w-md">Schedule personalized emails with the power of AI. Never miss a moment to make someone feel special.</p>
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-2xl hover:bg-indigo-50 transition-all flex items-center gap-2 active:scale-95 shadow-lg"
                >
                  <Plus className="w-5 h-5" /> Schedule Now
                </button>
              </div>
              <Gift className="absolute -right-10 -bottom-10 w-64 h-64 text-indigo-500/20 rotate-12" />
            </div>
            
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-gray-400 font-semibold uppercase text-xs tracking-widest mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 flex items-center gap-2"><List className="w-4 h-4" /> Total Contacts</span>
                    <span className="text-2xl font-bold text-indigo-600">{stats.total}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 flex items-center gap-2"><CalendarIcon className="w-4 h-4" /> Scheduled</span>
                    <span className="text-2xl font-bold text-orange-500">{stats.scheduled}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 flex items-center gap-2"><Bell className="w-4 h-4" /> Sent</span>
                    <span className="text-2xl font-bold text-green-500">{stats.sent}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-[11px] text-gray-400 text-center italic">"The magic happens when you plan ahead."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 bg-white p-1 rounded-2xl border border-gray-100">
            {(['all', 'scheduled', 'sent'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all capitalize ${filter === f ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <button className="bg-white p-3 rounded-2xl border border-gray-100 text-gray-400 hover:text-indigo-600 transition-all">
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        {isFormOpen ? (
          <div className="max-w-4xl mx-auto">
            <BirthdayForm 
              onSave={handleSave} 
              onCancel={() => { setIsFormOpen(false); setEditingId(null); }} 
              initialData={editingContact}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContacts.length > 0 ? (
              filteredContacts.map(contact => (
                <BirthdayCard 
                  key={contact.id} 
                  contact={contact} 
                  onEdit={handleEdit} 
                  onDelete={handleDelete} 
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">No schedules found</h3>
                <p className="text-gray-500 mt-2">Start by creating your first birthday surprise schedule!</p>
                <button 
                  onClick={() => setIsFormOpen(true)}
                  className="mt-6 text-indigo-600 font-bold hover:underline"
                >
                  Create a Schedule
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Action Button for Mobile */}
      {!isFormOpen && (
        <button
          onClick={() => setIsFormOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center md:hidden hover:scale-110 active:scale-95 transition-all z-50"
        >
          <Plus className="w-8 h-8" />
        </button>
      )}
    </div>
  );
};

export default App;
