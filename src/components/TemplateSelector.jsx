import React from 'react';
import { LayoutTemplate, Palette } from 'lucide-react';

const TemplateSelector = ({ templateType, setTemplateType }) => {
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
      <button 
        onClick={() => setTemplateType('plain')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '1rem 2rem',
          border: `2px solid ${templateType === 'plain' ? 'var(--primary-blue)' : 'var(--border-color)'}`,
          borderRadius: 'var(--radius-md)',
          backgroundColor: templateType === 'plain' ? 'var(--light-blue)' : 'var(--white)',
          color: templateType === 'plain' ? 'var(--primary-blue)' : 'var(--gray-text)',
          transition: 'all 0.2s',
          width: '150px'
        }}
      >
        <LayoutTemplate size={24} />
        <span style={{ fontWeight: '500' }}>Plain</span>
      </button>

      <button 
        onClick={() => setTemplateType('colorful')}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '1rem 2rem',
          border: `2px solid ${templateType === 'colorful' ? 'var(--primary-blue)' : 'var(--border-color)'}`,
          borderRadius: 'var(--radius-md)',
          backgroundColor: templateType === 'colorful' ? 'var(--light-blue)' : 'var(--white)',
          color: templateType === 'colorful' ? 'var(--primary-blue)' : 'var(--gray-text)',
          transition: 'all 0.2s',
          width: '150px'
        }}
      >
        <Palette size={24} />
        <span style={{ fontWeight: '500' }}>Colorful</span>
      </button>
    </div>
  );
};

export default TemplateSelector;
