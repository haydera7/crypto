import React, { useState } from 'react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'security', label: 'Security' },
    { id: 'preferences', label: 'Preferences' },
    { id: 'notifications', label: 'Notifications' },
  ];

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-surface-container relative pb-24 lg:pb-12 mt-15">
      <div className="max-w-6xl mx-auto p-4 lg:p-8 space-y-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tighter text-on-surface">Settings</h1>
          <p className="text-on-surface-variant font-medium mt-2">Manage your account preferences and security.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tabs Sidebar */}
          <div className="w-full lg:w-64 shrink-0">
            <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-3 font-inter text-sm tracking-wide uppercase font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${activeTab === tab.id
                    ? 'bg-primary text-on-primary shadow-lg shadow-primary/20'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="flex-1 min-w-0 space-y-6">
            {activeTab === 'profile' && (
              <section className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10 shadow-lg">
                <h2 className="text-xl font-bold mb-6 text-on-surface">Profile Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1 uppercase tracking-wider">Full Name</label>
                    <input type="text" defaultValue="John Doe" className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1 uppercase tracking-wider">Email Address</label>
                    <input type="email" defaultValue="john.doe@example.com" className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="pt-4">
                    <button className="px-6 py-3 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary-container hover:text-on-primary-container transition-all shadow-md">
                      Save Changes
                    </button>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'security' && (
              <section className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10 shadow-lg">
                <h2 className="text-xl font-bold mb-6 text-on-surface">Security Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-surface-container-high border border-outline-variant/10 rounded-xl">
                    <div>
                      <h3 className="font-bold text-on-surface">Two-Factor Authentication (2FA)</h3>
                      <p className="text-sm text-on-surface-variant mt-1">Enhance your account security.</p>
                    </div>
                    <button className="px-4 py-2 bg-on-surface text-surface rounded-lg font-bold text-sm hover:scale-105 transition-transform">
                      Enable
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface-container-high border border-outline-variant/10 rounded-xl">
                    <div>
                      <h3 className="font-bold text-on-surface">Change Password</h3>
                      <p className="text-sm text-on-surface-variant mt-1">Last changed 3 months ago.</p>
                    </div>
                    <button className="px-4 py-2 border border-outline-variant text-on-surface rounded-lg font-bold text-sm hover:bg-surface-container transition-colors">
                      Update
                    </button>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'preferences' && (
              <section className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10 shadow-lg">
                <h2 className="text-xl font-bold mb-6 text-on-surface">System Preferences</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1 uppercase tracking-wider">Default Currency</label>
                    <select className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                      <option value="usd">USD ($)</option>
                      <option value="eur">EUR (€)</option>
                      <option value="gbp">GBP (£)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant mb-1 uppercase tracking-wider">Language</label>
                    <select className="w-full bg-surface-container-high text-on-surface border border-outline-variant/20 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                      <option value="en">English</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                    </select>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'notifications' && (
              <section className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10 shadow-lg">
                <h2 className="text-xl font-bold mb-6 text-on-surface">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { id: 'email', label: 'Email Alerts', desc: 'Receive daily market summaries.' },
                    { id: 'push', label: 'Push Notifications', desc: 'Instant alerts for price changes.' },
                    { id: 'sms', label: 'SMS Security Alerts', desc: 'Alerts for unexpected logins.' }
                  ].map((notif) => (
                    <div key={notif.id} className="flex items-center justify-between p-4 bg-surface-container-high rounded-xl">
                      <div>
                        <h3 className="font-bold text-on-surface">{notif.label}</h3>
                        <p className="text-sm text-on-surface-variant mt-1">{notif.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary border border-outline-variant/10"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
