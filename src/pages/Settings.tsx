// import React from 'react';
import { User, Bell, Shield, Globe, Mail } from 'lucide-react';

const Settings = () => {
  const settingsSections = [
    {
      id: 'profile',
      title: 'Profile Settings',
      icon: User,
      settings: [
        { name: 'Name', value: 'Admin User' },
        { name: 'Email', value: 'admin@school.com' },
        { name: 'Role', value: 'Administrator' }
      ]
    },
    {
      id: 'notifications',
      title: 'Notification Preferences',
      icon: Bell,
      settings: [
        { name: 'Email Notifications', value: 'Enabled' },
        { name: 'SMS Alerts', value: 'Disabled' },
        { name: 'System Alerts', value: 'Enabled' }
      ]
    },
    {
      id: 'security',
      title: 'Security Settings',
      icon: Shield,
      settings: [
        { name: 'Two-Factor Authentication', value: 'Enabled' },
        { name: 'Password Last Changed', value: '2 months ago' },
        { name: 'Active Sessions', value: '2 devices' }
      ]
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-600">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {settingsSections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">{section.title}</h2>
              </div>

              <div className="space-y-4">
                {section.settings.map((setting, index) => (
                  <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
                    <div className="text-gray-700">{setting.name}</div>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-600">{setting.value}</span>
                      <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Globe className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">System Settings</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-5 h-5 text-gray-600" />
                <h3 className="font-medium text-gray-800">SMTP Configuration</h3>
              </div>
              <p className="text-sm text-gray-600">Configure email server settings for notifications</p>
              <button className="mt-4 text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                Configure
              </button>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-5 h-5 text-gray-600" />
                <h3 className="font-medium text-gray-800">Site Settings</h3>
              </div>
              <p className="text-sm text-gray-600">Manage general website settings and configurations</p>
              <button className="mt-4 text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                Manage
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;