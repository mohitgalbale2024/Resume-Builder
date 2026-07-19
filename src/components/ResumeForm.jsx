import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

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
    <div style={{ padding: '2rem', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Personal Details</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div className="form-group">
          <label className="label">Full Name</label>
          <input type="text" name="name" className="input-field" value={data.personal.name} onChange={handlePersonalChange} placeholder="e.g. John Doe" />
        </div>
        <div className="form-group">
          <label className="label">Professional Title</label>
          <input type="text" name="title" className="input-field" value={data.personal.title} onChange={handlePersonalChange} placeholder="e.g. Software Engineer" />
        </div>
        <div className="form-group">
          <label className="label">Email Address</label>
          <input type="email" name="email" className="input-field" value={data.personal.email} onChange={handlePersonalChange} placeholder="e.g. john@example.com" />
        </div>
        <div className="form-group">
          <label className="label">Phone Number</label>
          <input type="text" name="phone" className="input-field" value={data.personal.phone} onChange={handlePersonalChange} placeholder="e.g. (123) 456-7890" />
        </div>
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="label">LinkedIn/Portfolio URL</label>
          <input type="text" name="linkedin" className="input-field" value={data.personal.linkedin} onChange={handlePersonalChange} placeholder="e.g. linkedin.com/in/johndoe" />
        </div>
      </div>

      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Professional Summary</h2>
      <div className="form-group" style={{ marginBottom: '2rem' }}>
        <textarea className="input-field" value={data.summary} onChange={handleSummaryChange} placeholder="Write a brief summary of your professional background..." style={{ minHeight: '100px', resize: 'vertical' }}></textarea>
      </div>

      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Work Experience</h2>
      {data.experience.map((exp, index) => (
        <div key={index} style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', position: 'relative' }}>
          <button 
            onClick={() => removeExperience(index)}
            style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#EF4444' }}
            title="Remove Experience"
          >
            <Trash2 size={18} />
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="label">Job Title</label>
              <input type="text" name="title" className="input-field" value={exp.title} onChange={(e) => handleExperienceChange(index, e)} placeholder="e.g. Frontend Developer" />
            </div>
            <div className="form-group">
              <label className="label">Company</label>
              <input type="text" name="company" className="input-field" value={exp.company} onChange={(e) => handleExperienceChange(index, e)} placeholder="e.g. Tech Corp" />
            </div>
            <div className="form-group">
              <label className="label">Start Date</label>
              <input type="text" name="startDate" className="input-field" value={exp.startDate} onChange={(e) => handleExperienceChange(index, e)} placeholder="e.g. Jan 2020" />
            </div>
            <div className="form-group">
              <label className="label">End Date</label>
              <input type="text" name="endDate" className="input-field" value={exp.endDate} onChange={(e) => handleExperienceChange(index, e)} placeholder="e.g. Present" />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="label">Description</label>
              <textarea name="description" className="input-field" value={exp.description} onChange={(e) => handleExperienceChange(index, e)} placeholder="Describe your responsibilities..." style={{ minHeight: '80px' }}></textarea>
            </div>
          </div>
        </div>
      ))}
      <button className="btn-outline" onClick={addExperience} style={{ marginBottom: '2rem' }}>
        <Plus size={18} /> Add Experience
      </button>

      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Education</h2>
      {data.education.map((edu, index) => (
        <div key={index} style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', position: 'relative' }}>
          <button 
            onClick={() => removeEducation(index)}
            style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#EF4444' }}
            title="Remove Education"
          >
            <Trash2 size={18} />
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="label">Degree</label>
              <input type="text" name="degree" className="input-field" value={edu.degree} onChange={(e) => handleEducationChange(index, e)} placeholder="e.g. BS Computer Science" />
            </div>
            <div className="form-group">
              <label className="label">School/University</label>
              <input type="text" name="school" className="input-field" value={edu.school} onChange={(e) => handleEducationChange(index, e)} placeholder="e.g. MIT" />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="label">Graduation Year</label>
              <input type="text" name="year" className="input-field" value={edu.year} onChange={(e) => handleEducationChange(index, e)} placeholder="e.g. 2024" />
            </div>
          </div>
        </div>
      ))}
      <button className="btn-outline" onClick={addEducation} style={{ marginBottom: '2rem' }}>
        <Plus size={18} /> Add Education
      </button>

      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Skills</h2>
      <form onSubmit={addSkill} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input 
          type="text" 
          className="input-field" 
          value={skillInput} 
          onChange={(e) => setSkillInput(e.target.value)} 
          placeholder="e.g. React.js (Press Enter to add)" 
        />
        <button type="submit" className="btn-primary">Add</button>
      </form>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {data.skills.map((skill, index) => (
          <div key={index} style={{ backgroundColor: 'var(--light-blue)', color: 'var(--primary-blue)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {skill}
            <button onClick={() => removeSkill(skill)} style={{ color: 'var(--primary-blue)', display: 'flex', alignItems: 'center' }}>
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeForm;
