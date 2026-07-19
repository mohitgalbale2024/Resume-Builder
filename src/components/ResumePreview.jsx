import React from 'react';
import PlainTemplate from './templates/PlainTemplate';
import ColorfulTemplate from './templates/ColorfulTemplate';

const ResumePreview = ({ data, templateType }) => {
  return (
    <div id="resume-preview-container" style={{ width: '100%', maxWidth: '794px', margin: '0 auto', boxShadow: 'var(--shadow-md)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
      {templateType === 'plain' ? (
        <PlainTemplate data={data} />
      ) : (
        <ColorfulTemplate data={data} />
      )}
    </div>
  );
};

export default ResumePreview;
