import React from 'react';

const PlainTemplate = ({ data }) => {
  const { personal, summary, experience, education, skills } = data;

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', color: '#000', backgroundColor: '#fff', minHeight: '1056px' }}>
      <div style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px solid #000', paddingBottom: '20px' }}>
        <h1 style={{ margin: '0 0 5px 0', fontSize: '28px', textTransform: 'uppercase' }}>{personal.name || 'Your Name'}</h1>
        <p style={{ margin: 0, fontSize: '14px' }}>
          {personal.email || 'email@example.com'} | {personal.phone || '(123) 456-7890'} | {personal.linkedin || 'linkedin.com/in/username'}
        </p>
      </div>

      {summary && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '5px', marginBottom: '10px' }}>Summary</h2>
          <p style={{ fontSize: '14px', lineHeight: '1.5' }}>{summary}</p>
        </div>
      )}

      {experience && experience.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '5px', marginBottom: '10px' }}>Experience</h2>
          {experience.map((exp, index) => (
            <div key={index} style={{ marginBottom: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px' }}>
                <span>{exp.title || 'Job Title'} - {exp.company || 'Company'}</span>
                <span>{exp.startDate || 'Start Date'} – {exp.endDate || 'End Date'}</span>
              </div>
              <p style={{ fontSize: '14px', marginTop: '5px', whiteSpace: 'pre-wrap' }}>{exp.description || 'Description of your responsibilities and achievements.'}</p>
            </div>
          ))}
        </div>
      )}

      {education && education.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '5px', marginBottom: '10px' }}>Education</h2>
          {education.map((edu, index) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px' }}>
                <span>{edu.degree || 'Degree'}</span>
                <span>{edu.year || 'Graduation Year'}</span>
              </div>
              <div style={{ fontSize: '14px' }}>{edu.school || 'School/University Name'}</div>
            </div>
          ))}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div>
          <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '5px', marginBottom: '10px' }}>Skills</h2>
          <p style={{ fontSize: '14px' }}>{skills.join(', ') || 'Your skills listed here'}</p>
        </div>
      )}
    </div>
  );
};

export default PlainTemplate;
