import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Moon, Sun, Bell, Shield, Paintbrush } from 'lucide-react';
import { Card, Button, SectionHeader } from '../components/ui';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } },
};

export default function Settings() {
  const [profile, setProfile] = useState({
    name: 'Om Bhagat',
    email: 'om@lumina.ai',
    role: 'Event Director',
  });

  const [preferences, setPreferences] = useState({
    theme: 'light',
    notifications: true,
    marketingEmails: false,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('lumina_profile');
    const savedPrefs = localStorage.getItem('lumina_prefs');
    if (savedProfile) setProfile(JSON.parse(savedProfile));
    if (savedPrefs) {
      const parsedPrefs = JSON.parse(savedPrefs);
      setPreferences(parsedPrefs);
      if (parsedPrefs.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, []);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePrefChange = (key, value) => {
    const newPrefs = { ...preferences, [key]: value };
    setPreferences(newPrefs);
    
    if (key === 'theme') {
      if (value === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('lumina_profile', JSON.stringify(profile));
      localStorage.setItem('lumina_prefs', JSON.stringify(preferences));
      setIsSaving(false);
      setSavedMessage('Settings saved successfully!');
      setTimeout(() => setSavedMessage(''), 3000);
    }, 800);
  };

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="px-4 md:px-6 py-8 space-y-6 max-w-[1000px] mx-auto"
    >
      <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your account and app preferences</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="min-w-[120px]">
          {isSaving ? 'Saving...' : (
            <>
              <Save size={16} className="mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </motion.div>

      {savedMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-50 text-emerald-700 p-3 rounded-lg text-sm font-medium border border-emerald-200 mb-6"
        >
          {savedMessage}
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Col - Navigation (Static for now, just visual) */}
        <motion.div variants={fadeUp} className="space-y-2">
          <Card className="p-2">
            {[
              { id: 'profile', icon: User, label: 'Profile' },
              { id: 'appearance', icon: Paintbrush, label: 'Appearance' },
              { id: 'notifications', icon: Bell, label: 'Notifications' },
              { id: 'security', icon: Shield, label: 'Security' },
            ].map((item) => (
              <button
                key={item.id}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  item.id === 'profile' || item.id === 'appearance' 
                    ? 'bg-emerald-50 text-emerald-700' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </Card>
        </motion.div>

        {/* Right Col - Settings Forms */}
        <motion.div variants={fadeUp} className="md:col-span-2 space-y-6">
          
          {/* Profile Section */}
          <Card className="p-6">
            <SectionHeader title="Profile Information" className="mb-4" />
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Role / Job Title</label>
                <input
                  name="role"
                  value={profile.role}
                  onChange={handleProfileChange}
                  className="w-full h-10 px-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>
          </Card>

          {/* Appearance Section */}
          <Card className="p-6">
            <SectionHeader title="Appearance" className="mb-4" />
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-2">Theme</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => handlePrefChange('theme', 'light')}
                    className={`flex items-center justify-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                      preferences.theme === 'light'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Sun size={16} /> Light
                  </button>
                  <button
                    onClick={() => handlePrefChange('theme', 'dark')}
                    className={`flex items-center justify-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                      preferences.theme === 'dark'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Moon size={16} /> Dark
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  (Note: Dark mode support is currently minimal in this template)
                </p>
              </div>
            </div>
          </Card>

          {/* Preferences Section */}
          <Card className="p-6">
            <SectionHeader title="Preferences" className="mb-4" />
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer group">
                <div>
                  <p className="text-sm font-medium text-slate-700">Push Notifications</p>
                  <p className="text-xs text-slate-500">Receive alerts for upcoming events and tasks</p>
                </div>
                <div className={`relative w-10 h-6 rounded-full transition-colors ${preferences.notifications ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={preferences.notifications}
                    onChange={(e) => handlePrefChange('notifications', e.target.checked)}
                  />
                  <span className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${preferences.notifications ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </label>

              <label className="flex items-center justify-between cursor-pointer group">
                <div>
                  <p className="text-sm font-medium text-slate-700">Marketing Emails</p>
                  <p className="text-xs text-slate-500">Receive tips and feature updates</p>
                </div>
                <div className={`relative w-10 h-6 rounded-full transition-colors ${preferences.marketingEmails ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={preferences.marketingEmails}
                    onChange={(e) => handlePrefChange('marketingEmails', e.target.checked)}
                  />
                  <span className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${preferences.marketingEmails ? 'translate-x-4' : 'translate-x-0'}`} />
                </div>
              </label>
            </div>
          </Card>

        </motion.div>
      </div>
    </motion.div>
  );
}
