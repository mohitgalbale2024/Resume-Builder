import React, { useState, useEffect } from 'react';
import { FileDown, LogOut, Save, LayoutDashboard, ChevronLeft, Sparkles } from 'lucide-react';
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
      {/* Header */}
      <header style={{ 
        backgroundColor: 'var(--color-surface)', 
        padding: '1rem 2rem', 
        boxShadow: 'var(--shadow-sm)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              width: '36px', 
              height: '36px', 
              background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Sparkles size={20} style={{ color: 'var(--color-text-inverse)' }} />
            </div>
            <h1 style={{ 
              fontSize: '1.25rem', 
              fontWeight: 700,
              background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Resume Builder
            </h1>
          </div>
          {session && currentView === 'editor' && (
            <button 
              className="btn btn-secondary" 
              onClick={() => setCurrentView('dashboard')}
              style={{ gap: '0.5rem' }}
            >
              <ChevronLeft size={18} /> Back to Dashboard
            </button>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {session && currentView === 'editor' && (
            <button className="btn btn-secondary" onClick={handleSaveResume} disabled={isSaving}>
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          )}
          


          {session && (
            <button className="btn btn-ghost" onClick={handleSignOut}>
              <LogOut size={16} style={{ marginRight: '0.25rem' }} />
              Sign Out
            </button>
          )}

          {currentView === 'editor' && (
            <button className="btn btn-primary" onClick={handleDownloadPdf}>
              <FileDown size={20} />
              Generate Resume
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', backgroundColor: 'var(--color-background)', padding: '2rem' }}>
        {currentView === 'dashboard' ? (
          <Dashboard onEditResume={handleEditResume} onCreateNew={handleCreateNew} session={session} />
        ) : (
          <div style={{ 
            display: 'flex', 
            gap: '2rem', 
            maxWidth: '1600px', 
            margin: '0 auto', 
            width: '100%', 
            flexDirection: 'row',
            flexWrap: 'wrap'
          }}>
            {/* Left Pane - Controls and Form */}
            <div style={{ 
              flex: '1 1 500px', 
              minWidth: '300px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.5rem' 
            }}>
              {session && (
                <div className="card" style={{ padding: '1.5rem' }}>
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

              <div className="card" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 600 }}>Choose Template</h3>
                <TemplateSelector templateType={templateType} setTemplateType={setTemplateType} />
              </div>
              
              <ResumeForm data={resumeData} setData={setResumeData} />
            </div>

            {/* Right Pane - Live Preview */}
            <div style={{ 
              flex: '1 1 700px', 
              minWidth: '400px', 
              display: 'flex', 
              flexDirection: 'column'
            }}>
              <div style={{ 
                position: 'sticky', 
                top: '6rem' 
              }}>
                <div className="card" style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    marginBottom: '1rem'
                  }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Live Preview</h3>
                  </div>
                  <div style={{ 
                    padding: '1.5rem', 
                    backgroundColor: 'var(--color-background)', 
                    borderRadius: 'var(--radius-lg)', 
                    overflowX: 'auto', 
                    display: 'flex', 
                    justifyContent: 'center'
                  }}>
                    <div style={{ 
                      transformOrigin: 'top center', 
                      transform: 'scale(0.8)'
                    }}>
                      <ResumePreview data={resumeData} templateType={templateType} />
                    </div>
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
