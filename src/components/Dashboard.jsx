import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { FileText, Plus, Trash2, Edit, FileDown, Loader2, Calendar, Palette } from 'lucide-react';
import { generatePdf } from '../utils/generatePdf';
import ResumePreview from './ResumePreview';

const Dashboard = ({ onEditResume, onCreateNew, session }) => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hiddenPreviewData, setHiddenPreviewData] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, [session]);

  const fetchResumes = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setResumes(data || []);
    } catch (err) {
      console.error('Error fetching resumes:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;
    
    try {
      const { error } = await supabase.from('resumes').delete().eq('id', id);
      if (error) throw error;
      setResumes(resumes.filter(r => r.id !== id));
    } catch (err) {
      console.error('Error deleting resume:', err);
      alert('Failed to delete resume');
    }
  };

  const handleDownload = (resume) => {
    setHiddenPreviewData(resume);
    // Give it a tiny delay to render the hidden preview before capturing
    setTimeout(() => {
      generatePdf('hidden-resume-preview', `${resume.title.replace(/\s+/g, '_')}.pdf`);
      setTimeout(() => setHiddenPreviewData(null), 1000);
    }, 100);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '60vh',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <Loader2 className="animate-spin" size={48} style={{ color: 'var(--color-primary)' }} />
        <p style={{ color: 'var(--color-text-secondary)' }}>Loading your resumes...</p>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      width: '100%'
    }} className="animate-fade-in">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 style={{ 
            fontSize: '2rem', 
            color: 'var(--color-text-primary)',
            fontWeight: 700,
            marginBottom: '0.25rem'
          }}>My Resumes</h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Manage and download all your resumes in one place
          </p>
        </div>
        <button className="btn btn-primary" onClick={onCreateNew}>
          <Plus size={20} />
          Create new resume
        </button>
      </div>

      {error && (
        <div className="card" style={{ 
          backgroundColor: 'var(--color-error-bg)', 
          color: 'var(--color-error)', 
          padding: '1.25rem', 
          marginBottom: '2rem',
          border: 'none'
        }}>
          Error: {error}
        </div>
      )}

      {resumes.length === 0 && !error ? (
        <div className="card" style={{ 
          textAlign: 'center', 
          padding: '4rem',
          border: '1px dashed var(--color-border)'
        }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            backgroundColor: 'var(--color-primary-light)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem'
          }}>
            <FileText size={40} style={{ color: 'var(--color-primary)' }} />
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No resumes yet</h3>
          <p style={{ 
            color: 'var(--color-text-secondary)', 
            marginBottom: '2rem',
            maxWidth: '400px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Create your first resume and start your job search journey!
          </p>
          <button className="btn btn-primary" onClick={onCreateNew}>
            Create your first resume
          </button>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
          gap: '1.5rem'
        }}>
          {resumes.map((resume, index) => (
            <div 
              key={resume.id} 
              className="card animate-fade-in"
              style={{ 
                overflow: 'hidden', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'all var(--transition-base)',
                animationDelay: `${index * 0.05}s`
              }}
            >
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ marginBottom: '1rem' }}>
                  <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                    <Palette size={12} style={{ marginRight: '0.25rem' }} />
                    {resume.template_type.charAt(0).toUpperCase() + resume.template_type.slice(1)}
                  </span>
                </div>
                <h3 style={{ 
                  fontSize: '1.125rem', 
                  marginBottom: '0.5rem', 
                  color: 'var(--color-text-primary)',
                  fontWeight: 600
                }}>
                  {resume.title}
                </h3>
                <p style={{ 
                  color: 'var(--color-text-secondary)', 
                  fontSize: '0.875rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem'
                }}>
                  <Calendar size={14} />
                  Last updated: {new Date(resume.updated_at).toLocaleDateString(undefined, { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
              <div style={{ 
                display: 'flex', 
                borderTop: '1px solid var(--color-border)', 
                backgroundColor: 'var(--color-background)'
              }}>
                <button 
                  onClick={() => onEditResume(resume)}
                  className="btn btn-ghost"
                  style={{ 
                    flex: 1, 
                    borderRadius: 0,
                    borderRight: '1px solid var(--color-border)'
                  }}
                >
                  <Edit size={16} style={{ marginRight: '0.5rem' }} />
                  Edit
                </button>
                <button 
                  onClick={() => handleDownload(resume)}
                  className="btn btn-ghost"
                  style={{ 
                    flex: 1, 
                    borderRadius: 0,
                    borderRight: '1px solid var(--color-border)',
                    color: 'var(--color-primary)'
                  }}
                >
                  <FileDown size={16} style={{ marginRight: '0.5rem' }} />
                  Download
                </button>
                <button 
                  onClick={() => handleDelete(resume.id)}
                  className="btn btn-ghost"
                  style={{ 
                    borderRadius: 0,
                    color: 'var(--color-error)'
                  }}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hidden container for PDF generation from dashboard */}
      {hiddenPreviewData && (
        <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
          <div id="hidden-resume-preview" style={{ width: '794px' }}>
            <ResumePreview data={hiddenPreviewData.data} templateType={hiddenPreviewData.template_type} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
