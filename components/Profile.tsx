
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Smartphone, LogOut, ChevronRight, Camera } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, updateUser, logout, showToast } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
    });
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    // Mock image upload
    showToast('Profile photo updated successfully', 'success');
  };

  const handleSettingClick = (setting: string) => {
    showToast(`${setting} settings are locked in demo mode`, 'info');
  };

  return (
    <div className="flex flex-col h-full pb-24 animate-fade-in bg-gray-50 dark:bg-black transition-colors duration-300">
      {/* Header with Avatar */}
      <div className="flex flex-col items-center pt-12 pb-8 px-6">
        <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <img 
                src={user.avatarUrl} 
                alt="Profile" 
                className="w-28 h-28 rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-md transition-transform group-hover:scale-105 active:scale-95"
            />
            <div className="absolute bottom-0 right-0 bg-black dark:bg-white text-white dark:text-black p-2 rounded-full shadow-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
                <Camera className="w-4 h-4" />
            </div>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Member since 2023</p>
      </div>

      {/* Personal Info */}
      <section className="px-6 mb-6">
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white">Personal Info</h3>
                {isEditing ? (
                    <div className="flex gap-3">
                        <button 
                            onClick={handleCancel} 
                            className="px-4 py-1.5 rounded-full text-xs font-bold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors active:scale-95"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleSave} 
                            className="px-4 py-1.5 rounded-full text-xs font-bold text-white dark:text-black bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors active:scale-95"
                        >
                            Save
                        </button>
                    </div>
                ) : (
                    <button 
                        onClick={() => setIsEditing(true)}
                        className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors active:scale-95"
                    >
                        Edit
                    </button>
                )}
            </div>

            <div className="space-y-5">
                <InfoField 
                    label="Full Name" 
                    value={formData.name} 
                    isEditing={isEditing}
                    onChange={(val) => handleInputChange('name', val)}
                />
                <InfoField 
                    label="Email" 
                    value={formData.email} 
                    isEditing={isEditing}
                    type="email"
                    onChange={(val) => handleInputChange('email', val)}
                />
                <InfoField 
                    label="Phone Number" 
                    value={formData.phone} 
                    isEditing={isEditing}
                    type="tel"
                    onChange={(val) => handleInputChange('phone', val)}
                />
                <InfoField 
                    label="Home Address" 
                    value={formData.address} 
                    isEditing={isEditing}
                    onChange={(val) => handleInputChange('address', val)}
                />
            </div>
        </div>
      </section>

      {/* Account Settings */}
      <section className="px-6 mb-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4 px-2">Account</h3>
        <div className="space-y-3">
            <SettingsItem 
                icon={<Shield className="w-5 h-5" />} 
                title="Security Settings" 
                onClick={() => handleSettingClick('Security')} 
            />
            <SettingsItem 
                icon={<Smartphone className="w-5 h-5" />} 
                title="Linked Devices" 
                onClick={() => handleSettingClick('Device')} 
            />
            <SettingsItem 
                icon={<LogOut className="w-5 h-5 text-red-500" />} 
                title="Sign Out" 
                textColor="text-red-500" 
                onClick={logout}
            />
        </div>
      </section>
    </div>
  );
};

interface InfoFieldProps {
    label: string;
    value: string;
    isEditing: boolean;
    onChange?: (val: string) => void;
    type?: string;
}

const InfoField: React.FC<InfoFieldProps> = ({ label, value, isEditing, onChange, type = "text" }) => (
    <div className="border-b border-gray-100 dark:border-gray-800 last:border-0 pb-3 last:pb-0">
        <label className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide block mb-1">{label}</label>
        {isEditing ? (
            <input 
                type={type}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                className="w-full text-sm font-semibold text-gray-900 dark:text-white border-b-2 border-blue-500 outline-none py-1 bg-blue-50/50 dark:bg-blue-900/20 px-1 rounded-t-sm transition-colors"
            />
        ) : (
            <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 py-1">{value}</div>
        )}
    </div>
);

const SettingsItem = ({ icon, title, textColor = "text-gray-900 dark:text-white", onClick }: { icon: React.ReactNode, title: string, textColor?: string, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center justify-between bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group border border-transparent dark:border-gray-800 active:scale-[0.98]"
    >
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full bg-gray-50 dark:bg-gray-800 group-hover:bg-white dark:group-hover:bg-gray-700 transition-colors ${textColor === 'text-red-500' ? 'text-red-500 bg-red-50 dark:bg-red-900/20' : 'text-gray-600 dark:text-gray-300'}`}>
                {icon}
            </div>
            <span className={`font-medium ${textColor}`}>{title}</span>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-600 group-hover:translate-x-1 transition-transform" />
    </button>
);

export default Profile;
