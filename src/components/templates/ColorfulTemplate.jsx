import React from 'react';

const ColorfulTemplate = ({ data }) => {
  const { personal, summary, experience, education, skills } = data;

  return (
    <div style={{ display: 'flex', fontFamily: "'Inter', sans-serif", color: '#1F2937', backgroundColor: '#fff', minHeight: '1056px', overflow: 'hidden' }}>
      {/* Sidebar - Blue */}
      <div style={{ width: '35%', backgroundColor: '#2563EB', color: '#fff', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', fontWeight: 'bold', margin: '0 auto 15px' }}>
            {personal.name ? personal.name.charAt(0).toUpperCase() : 'Y'}
          </div>
          <h1 style={{ margin: '0 0 5px 0', fontSize: '24px', fontWeight: '700' }}>{personal.name || 'Your Name'}</h1>
          <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>{personal.title || 'Professional Title'}</p>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '2px solid rgba(255,255,255,0.3)', paddingBottom: '5px', marginBottom: '15px' }}>Contact</h2>
          <div style={{ fontSize: '13px', lineHeight: '1.8' }}>
            {personal.email && <div>{personal.email}</div>}
            {personal.phone && <div>{personal.phone}</div>}
            {personal.linkedin && <div>{personal.linkedin}</div>}
          </div>
        </div>

        {skills && skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '2px solid rgba(255,255,255,0.3)', paddingBottom: '5px', marginBottom: '15px' }}>Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {skills.map((skill, i) => (
                <span key={i} style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '15px', fontSize: '12px' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{ width: '65%', padding: '40px 30px', backgroundColor: '#F9FAFB' }}>
        {summary && (
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '30px', height: '2px', backgroundColor: '#2563EB' }}></span>
              Profile
            </h2>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#4B5563' }}>{summary}</p>
          </div>
        )}

        {experience && experience.length > 0 && (
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '18px', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '30px', height: '2px', backgroundColor: '#2563EB' }}></span>
              Experience
            </h2>
            <div style={{ position: 'relative', borderLeft: '2px solid #E5E7EB', marginLeft: '10px', paddingLeft: '20px' }}>
              {experience.map((exp, index) => (
                <div key={index} style={{ marginBottom: '20px', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-27px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#2563EB', border: '2px solid #fff' }}></div>
                  <h3 style={{ margin: '0 0 2px 0', fontSize: '16px', color: '#1F2937' }}>{exp.title || 'Job Title'}</h3>
                  <div style={{ fontSize: '13px', color: '#2563EB', fontWeight: '500', marginBottom: '5px' }}>{exp.company || 'Company'} | {exp.startDate || 'Start'} - {exp.endDate || 'End'}</div>
                  <p style={{ fontSize: '14px', color: '#4B5563', margin: 0, whiteSpace: 'pre-wrap' }}>{exp.description || 'Description of responsibilities and achievements.'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {education && education.length > 0 && (
          <div>
            <h2 style={{ fontSize: '18px', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '30px', height: '2px', backgroundColor: '#2563EB' }}></span>
              Education
            </h2>
            <div style={{ position: 'relative', borderLeft: '2px solid #E5E7EB', marginLeft: '10px', paddingLeft: '20px' }}>
              {education.map((edu, index) => (
                <div key={index} style={{ marginBottom: '15px', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-27px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#2563EB', border: '2px solid #fff' }}></div>
                  <h3 style={{ margin: '0 0 2px 0', fontSize: '16px', color: '#1F2937' }}>{edu.degree || 'Degree'}</h3>
                  <div style={{ fontSize: '13px', color: '#2563EB', fontWeight: '500' }}>{edu.school || 'School'} | {edu.year || 'Year'}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorfulTemplate;
