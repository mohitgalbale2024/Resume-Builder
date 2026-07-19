import React, { useState, useEffect } from 'react';
import { FileDown, LogOut, Save, LayoutDashboard, ChevronLeft } from 'lucide-react';
import ResumeForm from './components/ResumeForm';
import TemplateSelector from './components/TemplateSelector';
import ResumePreview from './components/ResumePreview';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import { generatePdf } from './utils/generatePdf';
import { supabase } from './lib/supabase';

const defaultResumeData = {
  personal: {
    name: 'Jane Doe',
    title: 'Full Stack Developer',
    email: 'jane.doe@example.com',
    phone: '(555) 123-4567',
    linkedin: 'linkedin.com/in/janedoe'
  },
  summary: 'Passionate and detail-oriented Full Stack Developer with 5+ years of experience building modern web applications. Expert in React, Node.js, and cloud architecture.',
  experience: [
    {
      title: 'Senior Frontend Engineer',
      company: 'Tech Solutions Inc.',
      startDate: 'Jan 2021',
      endDate: 'Present',
      description: 'Lead the frontend development of the core product using React and Redux.\nImproved performance by 40% and mentored junior developers.'
    }
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      school: 'University of Technology',
      year: '2019'
    }
  ],
  skills: ['React', 'JavaScript', 'Node.js', 'CSS/HTML', 'Git', 'TypeScript']
};

function App() {
  const [session, setSession] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState('editor'); // 'dashboard' or 'editor'
  
  const [templateType, setTemplateType] = useState('colorful');
  const [resumeData, setResumeData] = useState(defaultResumeData);
  const [currentResumeId, setCurrentResumeId] = useState(null);
  const [resumeTitle, setResumeTitle] = useState('My Resume');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) setCurrentView('dashboard');
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session && currentView === 'editor' && !currentResumeId) {
        // If they just signed in and were in the editor, keep them in the editor so they can save
      } else if (session) {
        setCurrentView('dashboard');
      } else {
        setCurrentView('editor');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleDownloadPdf = () => {
    if (!session) {
      setIsAuthModalOpen(true);
      return;
    }
    generatePdf('resume-preview-container', `${resumeData.personal.name.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  const handleSaveResume = async () => {
    if (!session) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        user_id: session.user.id,
        title: resumeTitle,
        template_type: templateType,
        data: resumeData,
        updated_at: new Date().toISOString()
      };

      if (currentResumeId) {
        const { error } = await supabase
          .from('resumes')
          .update(payload)
          .eq('id', currentResumeId);
        if (error) throw error;
        alert('Resume updated successfully!');
      } else {
        const { data, error } = await supabase
          .from('resumes')
          .insert([payload])
          .select()
          .single();
        if (error) throw error;
        setCurrentResumeId(data.id);
        alert('Resume saved successfully!');
      }
    } catch (err) {
      console.error('Error saving resume:', err);
      alert('Failed to save resume: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const handleAuthSuccess = (newSession) => {
    setSession(newSession);
    setIsAuthModalOpen(false);
  };

  const handleEditResume = (resume) => {
    setCurrentResumeId(resume.id);
    setResumeTitle(resume.title);
    setTemplateType(resume.template_type);
    setResumeData(resume.data);
    setCurrentView('editor');
  };

  const handleCreateNew = () => {
    setCurrentResumeId(null);
    setResumeTitle('New Resume');
    setTemplateType('colorful');
    setResumeData(defaultResumeData);
    setCurrentView('editor');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ backgroundColor: 'var(--white)', padding: '1rem 2rem', boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <h1 style={{ color: 'var(--primary-blue)', fontSize: '1.5rem', margin: 0 }}>Resume Builder</h1>
          {session && currentView === 'editor' && (
            <button className="btn-outline" onClick={() => setCurrentView('dashboard')} style={{ border: 'none', padding: '0.5rem' }}>
              <ChevronLeft size={18} /> Back to Dashboard
            </button>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {session && currentView === 'editor' && (
            <button className="btn-outline" onClick={handleSaveResume} disabled={isSaving}>
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          )}
          
          {session && currentView === 'dashboard' && (
             <button className="btn-outline" onClick={handleCreateNew} style={{ border: 'none' }}>
               <LayoutDashboard size={18} style={{ marginRight: '0.25rem' }} /> Dashboard
             </button>
          )}

          {session && (
            <button className="btn-outline" onClick={handleSignOut} style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
              <LogOut size={16} style={{ marginRight: '0.25rem' }} />
              Sign Out
            </button>
          )}

          {currentView === 'editor' && (
            <button className="btn-primary" onClick={handleDownloadPdf}>
              <FileDown size={20} />
              Generate Resume
            </button>
          )}
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', backgroundColor: 'var(--background)' }}>
        {currentView === 'dashboard' ? (
          <Dashboard onEditResume={handleEditResume} onCreateNew={handleCreateNew} session={session} />
        ) : (
          <div style={{ display: 'flex', padding: '2rem', gap: '2rem', maxWidth: '1600px', margin: '0 auto', width: '100%', flexDirection: 'row', flexWrap: 'wrap' }}>
            {/* Left Pane - Controls and Form */}
            <div style={{ flex: '1 1 500px', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {session && (
                <div className="form-group" style={{ backgroundColor: 'var(--white)', padding: '1rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', marginBottom: '-1rem' }}>
                  <label className="label">Resume Title (Visible only in Dashboard)</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={resumeTitle} 
                    onChange={(e) => setResumeTitle(e.target.value)} 
                    placeholder="e.g. Software Engineer Resume" 
                  />
                </div>
              )}

              <div>
                <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>Choose Template</h2>
                <TemplateSelector templateType={templateType} setTemplateType={setTemplateType} />
              </div>
              
              <ResumeForm data={resumeData} setData={setResumeData} />
            </div>

            {/* Right Pane - Live Preview */}
            <div style={{ flex: '1 1 700px', minWidth: '400px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'sticky', top: '2rem' }}>
                <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>Live Preview</h2>
                <div style={{ padding: '1rem', backgroundColor: '#e5e7eb', borderRadius: 'var(--radius-lg)', overflowX: 'auto', display: 'flex', justifyContent: 'center' }}>
                  <div style={{ transformOrigin: 'top center', transform: 'scale(0.8)' }}>
                    <ResumePreview data={resumeData} templateType={templateType} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={handleAuthSuccess} 
      />
    </div>
  );
}

export default App;
