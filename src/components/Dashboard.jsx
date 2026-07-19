import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { FileText, Plus, Trash2, Edit, FileDown, Loader2 } from 'lucide-react';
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
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', color: 'var(--primary-blue)' }}>
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--dark-text)' }}>My Resumes</h2>
        <button className="btn-primary" onClick={onCreateNew}>
          <Plus size={20} />
          Create New
        </button>
      </div>

      {error && (
        <div style={{ backgroundColor: '#FEE2E2', color: '#DC2626', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
          Error: {error}
        </div>
      )}

      {resumes.length === 0 && !error ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
          <FileText size={64} style={{ color: 'var(--gray-text)', margin: '0 auto 1rem', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No resumes found</h3>
          <p style={{ color: 'var(--gray-text)', marginBottom: '1.5rem' }}>You haven't created any resumes yet.</p>
          <button className="btn-primary" onClick={onCreateNew}>
            Create your first resume
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {resumes.map(resume => (
            <div key={resume.id} style={{ backgroundColor: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '1.5rem', flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
                  {resume.title}
                </h3>
                <p style={{ color: 'var(--gray-text)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  Template: <span style={{ textTransform: 'capitalize' }}>{resume.template_type}</span>
                </p>
                <p style={{ color: 'var(--gray-text)', fontSize: '0.75rem' }}>
                  Last updated: {new Date(resume.updated_at).toLocaleDateString()}
                </p>
              </div>
              <div style={{ display: 'flex', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--light-gray)' }}>
                <button 
                  onClick={() => onEditResume(resume)}
                  style={{ flex: 1, padding: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--primary-blue)', borderRight: '1px solid var(--border-color)', fontWeight: '500' }}
                >
                  <Edit size={16} /> Edit
                </button>
                <button 
                  onClick={() => handleDownload(resume)}
                  style={{ flex: 1, padding: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#059669', borderRight: '1px solid var(--border-color)', fontWeight: '500' }}
                >
                  <FileDown size={16} /> PDF
                </button>
                <button 
                  onClick={() => handleDelete(resume.id)}
                  style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#DC2626' }}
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
