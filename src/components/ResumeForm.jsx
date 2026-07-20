import React, { useState } from 'react';
import { Plus, Trash2, User, Briefcase, GraduationCap, Award } from 'lucide-react';

const SectionHeader = ({ icon: Icon, title }) => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: '0.75rem', 
    marginBottom: '1.25rem',
    paddingBottom: '0.75rem',
    borderBottom: '1px solid var(--color-border)'
  }}>
    <div style={{
      width: '36px',
      height: '36px',
      backgroundColor: 'var(--color-primary-light)',
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Icon size={18} style={{ color: 'var(--color-primary)' }} />
    </div>
    <h3 style={{ 
      fontSize: '1rem', 
      fontWeight: 600, 
      color: 'var(--color-text-primary)',
      margin: 0
    }}>
      {title}
    </h3>
  </div>
);

const ResumeForm = ({ data, setData }) => {
  const [skillInput, setSkillInput] = useState('');

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      personal: { ...data.personal, [name]: value }
    });
  };

  const handleSummaryChange = (e) => {
    setData({ ...data, summary: e.target.value });
  };

  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;
    const newExperience = [...data.experience];
    newExperience[index][name] = value;
    setData({ ...data, experience: newExperience });
  };

  const addExperience = () => {
    setData({
      ...data,
      experience: [...data.experience, { title: '', company: '', startDate: '', endDate: '', description: '' }]
    });
  };

  const removeExperience = (index) => {
    const newExperience = data.experience.filter((_, i) => i !== index);
    setData({ ...data, experience: newExperience });
  };

  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;
    const newEducation = [...data.education];
    newEducation[index][name] = value;
    setData({ ...data, education: newEducation });
  };

  const addEducation = () => {
    setData({
      ...data,
      education: [...data.education, { degree: '', school: '', year: '' }]
    });
  };

  const removeEducation = (index) => {
    const newEducation = data.education.filter((_, i) => i !== index);
    setData({ ...data, education: newEducation });
  };

  const addSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !data.skills.includes(skillInput.trim())) {
      setData({
        ...data,
        skills: [...data.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setData({
      ...data,
      skills: data.skills.filter(skill => skill !== skillToRemove)
    });
  };

  return (
    <div className="card" style={{ padding: '1.5rem' }}>
      {/* Personal Details */}
      <SectionHeader icon={User} title="Personal Details" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="form-group">
          <label className="label">Full name</label>
          <input type="text" name="name" className="input-field" value={data.personal.name} onChange={handlePersonalChange} placeholder="John Doe" />
        </div>
        <div className="form-group">
          <label className="label">Professional title</label>
          <input type="text" name="title" className="input-field" value={data.personal.title} onChange={handlePersonalChange} placeholder="Software Engineer" />
        </div>
        <div className="form-group">
          <label className="label">Email address</label>
          <input type="email" name="email" className="input-field" value={data.personal.email} onChange={handlePersonalChange} placeholder="john@example.com" />
        </div>
        <div className="form-group">
          <label className="label">Phone number</label>
          <input type="text" name="phone" className="input-field" value={data.personal.phone} onChange={handlePersonalChange} placeholder="(123) 456-7890" />
        </div>
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="label">LinkedIn / Portfolio URL</label>
          <input type="text" name="linkedin" className="input-field" value={data.personal.linkedin} onChange={handlePersonalChange} placeholder="linkedin.com/in/johndoe" />
        </div>
      </div>

      {/* Professional Summary */}
      <SectionHeader icon={Award} title="Professional Summary" />
      <div className="form-group" style={{ marginBottom: '2rem' }}>
        <textarea 
          className="input-field" 
          value={data.summary} 
          onChange={handleSummaryChange} 
          placeholder="Write a brief summary of your professional background..." 
          style={{ minHeight: '120px', resize: 'vertical' }}
        />
      </div>

      {/* Work Experience */}
      <SectionHeader icon={Briefcase} title="Work Experience" />
      <div style={{ marginBottom: '0.75rem' }}>
        {data.experience.map((exp, index) => (
          <div 
            key={index} 
            className="card" 
            style={{ 
              padding: '1.25rem', 
              marginBottom: '1rem',
              position: 'relative',
              border: '1px solid var(--color-border)'
            }}
          >
            <button 
              onClick={() => removeExperience(index)}
              className="btn btn-icon btn-ghost"
              style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', color: 'var(--color-error)' }}
              title="Remove experience"
            >
              <Trash2 size={16} />
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div className="form-group">
                <label className="label">Job title</label>
                <input type="text" name="title" className="input-field" value={exp.title} onChange={(e) => handleExperienceChange(index, e)} placeholder="Frontend Developer" />
              </div>
              <div className="form-group">
                <label className="label">Company</label>
                <input type="text" name="company" className="input-field" value={exp.company} onChange={(e) => handleExperienceChange(index, e)} placeholder="Tech Corp" />
              </div>
              <div className="form-group">
                <label className="label">Start date</label>
                <input type="text" name="startDate" className="input-field" value={exp.startDate} onChange={(e) => handleExperienceChange(index, e)} placeholder="Jan 2020" />
              </div>
              <div className="form-group">
                <label className="label">End date</label>
                <input type="text" name="endDate" className="input-field" value={exp.endDate} onChange={(e) => handleExperienceChange(index, e)} placeholder="Present" />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="label">Description</label>
                <textarea name="description" className="input-field" value={exp.description} onChange={(e) => handleExperienceChange(index, e)} placeholder="Describe your responsibilities..." style={{ minHeight: '100px' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-secondary" onClick={addExperience} style={{ marginBottom: '2rem' }}>
        <Plus size={16} style={{ marginRight: '0.5rem' }} />
        Add experience
      </button>

      {/* Education */}
      <SectionHeader icon={GraduationCap} title="Education" />
      <div style={{ marginBottom: '0.75rem' }}>
        {data.education.map((edu, index) => (
          <div 
            key={index} 
            className="card" 
            style={{ 
              padding: '1.25rem', 
              marginBottom: '1rem',
              position: 'relative',
              border: '1px solid var(--color-border)'
            }}
          >
            <button 
              onClick={() => removeEducation(index)}
              className="btn btn-icon btn-ghost"
              style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', color: 'var(--color-error)' }}
              title="Remove education"
            >
              <Trash2 size={16} />
            </button>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div className="form-group">
                <label className="label">Degree</label>
                <input type="text" name="degree" className="input-field" value={edu.degree} onChange={(e) => handleEducationChange(index, e)} placeholder="B.S. Computer Science" />
              </div>
              <div className="form-group">
                <label className="label">School / University</label>
                <input type="text" name="school" className="input-field" value={edu.school} onChange={(e) => handleEducationChange(index, e)} placeholder="University of Technology" />
              </div>
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="label">Graduation year</label>
                <input type="text" name="year" className="input-field" value={edu.year} onChange={(e) => handleEducationChange(index, e)} placeholder="2024" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-secondary" onClick={addEducation} style={{ marginBottom: '2rem' }}>
        <Plus size={16} style={{ marginRight: '0.5rem' }} />
        Add education
      </button>

      {/* Skills */}
      <SectionHeader icon={Award} title="Skills" />
      <form onSubmit={addSkill} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
        <input 
          type="text" 
          className="input-field" 
          value={skillInput} 
          onChange={(e) => setSkillInput(e.target.value)} 
          placeholder="e.g. React.js (Press Enter to add)"
          style={{ flex: 1 }}
        />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {data.skills.map((skill, index) => (
          <div 
            key={index} 
            className="badge badge-primary"
            style={{ 
              fontSize: '0.875rem',
              paddingRight: '0.375rem'
            }}
          >
            {skill}
            <button 
              onClick={() => removeSkill(skill)} 
              style={{
                background: 'none',
                border: 'none',
                padding: '0.25rem',
                cursor: 'pointer',
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                marginLeft: '0.25rem',
                borderRadius: 'var(--radius-sm)'
              }}
              title="Remove skill"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeForm;
