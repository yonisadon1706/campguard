
import React, { useState, useRef } from 'react';

interface UserProfile {
  name: string;
  role: string;
  unit: string;
  personalId: string;
  classification: string;
  image: string;
}

interface ProfileProps {
  onResetAll?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onResetAll }) => {
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [profile, setProfile] = useState<UserProfile>({
    name: 'יוסי כהן',
    role: 'קצין ניהול',
    unit: 'גדוד 101',
    personalId: '7654321',
    classification: 'שמור',
    image: 'https://picsum.photos/seed/soldier/200/200'
  });

  const [editForm, setEditForm] = useState<UserProfile>({ ...profile });

  const handleSave = () => {
    setProfile({ ...editForm });
    setIsEditing(false);
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (isEditing) {
    return (
      <div className="flex flex-col min-h-screen bg-background-dark pb-32 animate-in fade-in duration-300">
        <section className="p-6 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black">עריכת פרופיל</h2>
            <button 
              onClick={() => setIsEditing(false)}
              className="text-accent-purple/50 hover:text-white transition-colors"
            >
              ביטול
            </button>
          </div>

          <div className="flex flex-col items-center mb-8">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            <div 
              onClick={handleImageClick}
              className="relative group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="size-24 rounded-full border-2 border-dashed border-primary/50 p-1 flex items-center justify-center overflow-hidden bg-surface-dark">
                <img src={editForm.image} alt="Preview" className="w-full h-full rounded-full object-cover opacity-50" />
                <span className="material-symbols-outlined absolute text-white text-3xl drop-shadow-lg">photo_camera</span>
              </div>
            </div>
            <p className="text-[10px] text-primary font-bold mt-2 uppercase tracking-widest">החלף תמונה</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-accent-purple/50 mr-1">שם מלא</label>
              <input 
                type="text" 
                value={editForm.name}
                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-accent-purple/50 mr-1">תפקיד</label>
                <input 
                  type="text" 
                  value={editForm.role}
                  onChange={(e) => setEditForm({...editForm, role: e.target.value})}
                  className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-accent-purple/50 mr-1">יחידה</label>
                <input 
                  type="text" 
                  value={editForm.unit}
                  onChange={(e) => setEditForm({...editForm, unit: e.target.value})}
                  className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-accent-purple/50 mr-1">מספר אישי</label>
              <input 
                type="text" 
                value={editForm.personalId}
                onChange={(e) => setEditForm({...editForm, personalId: e.target.value})}
                className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-mono"
              />
            </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full h-14 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 mt-8 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined">save</span>
            שמור שינויים
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-32 animate-in fade-in duration-300">
      <section className="flex flex-col items-center pt-8 pb-10 px-4 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="relative">
          <div className="size-32 rounded-full border-4 border-primary p-1 bg-surface-dark shadow-xl shadow-primary/10">
            <img 
              src={profile.image} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover" 
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full border-2 border-background-dark shadow-lg">
            <span className="material-symbols-outlined text-sm leading-none fill-icon">verified</span>
          </div>
        </div>
        
        <div className="mt-5 text-center">
          <h2 className="text-3xl font-black">{profile.name}</h2>
          <div className="flex items-center justify-center gap-2 mt-1.5">
            <span className="text-accent-purple font-bold">{profile.role}</span>
            <span className="w-1 h-1 rounded-full bg-border-dark"></span>
            <span className="text-accent-purple font-bold">{profile.unit}</span>
          </div>
        </div>

        {/* Quick Info Grid */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-10">
          <div className="bg-surface-dark/50 p-4 rounded-2xl border border-border-dark flex flex-col items-center gap-1">
            <span className="text-[10px] uppercase font-black tracking-widest text-accent-purple/40">מספר אישי</span>
            <span className="font-mono font-black text-primary text-xl tracking-wider">{profile.personalId}</span>
          </div>
          <div className="bg-surface-dark/50 p-4 rounded-2xl border border-border-dark flex flex-col items-center gap-1">
            <span className="text-[10px] uppercase font-black tracking-widest text-accent-purple/40">סיווג ביטחוני</span>
            <span className="font-black text-primary text-xl">{profile.classification}</span>
          </div>
        </div>
      </section>

      {/* Settings Sections */}
      <section className="px-4 space-y-8 mt-4">
        <div>
          <h3 className="text-[10px] font-black text-accent-purple/40 uppercase tracking-[0.2em] mb-4 px-1">חשבון והגדרות אישיות</h3>
          <div className="bg-surface-dark/30 rounded-2xl border border-border-dark overflow-hidden">
            <button 
              onClick={() => {
                setEditForm({ ...profile });
                setIsEditing(true);
              }}
              className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors active:bg-white/10 border-b border-border-dark"
            >
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">person_edit</span>
                </div>
                <span className="font-bold text-lg">עריכת פרטים אישיים</span>
              </div>
              <span className="material-symbols-outlined text-accent-purple/30">chevron_left</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors active:bg-white/10 border-b border-border-dark">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">notifications_active</span>
                </div>
                <span className="font-bold text-lg">התראות ועדכונים</span>
              </div>
              <span className="material-symbols-outlined text-accent-purple/30">chevron_left</span>
            </button>
            
            {onResetAll && (
              <button 
                onClick={onResetAll}
                className="w-full flex items-center justify-between p-4 hover:bg-red-500/5 transition-colors active:bg-red-500/10 border-b border-border-dark text-red-500/80"
              >
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                    <span className="material-symbols-outlined">refresh</span>
                  </div>
                  <span className="font-bold text-lg">איפוס נתוני מערכת</span>
                </div>
                <span className="material-symbols-outlined text-red-500/30">chevron_left</span>
              </button>
            )}

            <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors active:bg-white/10">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">security</span>
                </div>
                <span className="font-bold text-lg">אבטחה ופרטיות</span>
              </div>
              <span className="material-symbols-outlined text-accent-purple/30">chevron_left</span>
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-black text-accent-purple/40 uppercase tracking-[0.2em] mb-4 px-1">הגדרות אפליקציה</h3>
          <div className="bg-surface-dark/30 rounded-2xl border border-border-dark overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border-dark">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">dark_mode</span>
                </div>
                <span className="font-bold text-lg">מצב כהה</span>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute left-6.5 top-1 size-4 bg-white rounded-full"></div>
              </div>
            </div>
            <button className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">language</span>
                </div>
                <span className="font-bold text-lg">שפת ממשק</span>
              </div>
              <div className="flex items-center gap-1 text-accent-purple/50">
                <span className="text-sm font-bold">עברית</span>
                <span className="material-symbols-outlined">chevron_left</span>
              </div>
            </button>
          </div>
        </div>

        <div className="pt-6">
          <button className="w-full h-16 bg-surface-dark border border-red-500/20 text-red-500 font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-red-500/10 transition-colors active:scale-95">
            <span className="material-symbols-outlined">logout</span>
            התנתקות מהמערכת
          </button>
          <div className="mt-8 text-center pb-10">
            <p className="text-[10px] font-black text-accent-purple/20 uppercase tracking-[0.3em]">Version 2.4.1 (Build 882)</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
