import React from 'react';
import { LayoutTemplate, Palette } from 'lucide-react';

const TemplateSelector = ({ templateType, setTemplateType }) => {
  const templates = [
    {
      id: 'plain',
      name: 'Professional',
      icon: LayoutTemplate,
      description: 'Clean and minimal design'
    },
    {
      id: 'colorful',
      name: 'Modern',
      icon: Palette,
      description: 'Vibrant and eye-catching'
    }
  ];

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {templates.map((template) => {
        const isSelected = templateType === template.id;
        const Icon = template.icon;
        return (
          <button 
            key={template.id}
            onClick={() => setTemplateType(template.id)}
            style={{
              flex: 1,
              minWidth: '150px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1.25rem',
              border: `2px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
              borderRadius: 'var(--radius-lg)',
              backgroundColor: isSelected ? 'var(--color-primary-light)' : 'var(--color-surface)',
              color: isSelected ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              transition: 'all var(--transition-base)',
              cursor: 'pointer'
            }}
            className={isSelected ? 'animate-scale-in' : ''}
          >
            <Icon size={28} style={{ color: isSelected ? 'var(--color-primary)' : 'var(--color-text-tertiary)' }} />
            <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{template.name}</span>
            <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>{template.description}</span>
          </button>
        );
      })}
    </div>
  );
};

export default TemplateSelector;
