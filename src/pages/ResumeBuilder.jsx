import React, { useState, useRef } from 'react';
import { Download, FileText } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './ResumeBuilder.css';

const ResumeBuilder = () => {
  const resumeRef = useRef(null);
  const [formData, setFormData] = useState({
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+1 234 567 890',
    address: 'New York, NY',
    summary: 'A passionate frontend developer with 3 years of experience building modern web applications. Skilled in React, JavaScript, and CSS.',
    experienceTitle: 'Frontend Engineer @ TechCorp',
    experienceDate: '2021 - Present',
    experienceDesc: 'Developed and maintained user-facing features using React.js. Improved performance by 30%.',
    educationTitle: 'B.S. Computer Science',
    educationSchool: 'University of Technology',
    educationDate: '2017 - 2021',
    skills: 'React, JavaScript, HTML, CSS, Git, Node.js'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDownloadPdf = async () => {
    const element = resumeRef.current;
    if (!element) return;
    
    // Create a temporary clone for proper PDF generation without dark mode backgrounds
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${formData.name.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  return (
    <div className="resume-container animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Resume <span className="text-gradient">Builder</span></h1>
        <p className="page-subtitle">Build your professional ATS-friendly resume and download as PDF.</p>
      </div>

      <div className="resume-layout">
        {/* Form Section */}
        <div className="glass-card resume-form">
          <h3 className="section-title"><FileText size={18} /> Details</h3>
          
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" name="name" className="form-control" onChange={handleChange} value={formData.name} />
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" name="email" className="form-control" onChange={handleChange} value={formData.email} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input type="text" name="phone" className="form-control" onChange={handleChange} value={formData.phone} />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Professional Summary</label>
            <textarea name="summary" className="form-control" rows="3" onChange={handleChange} value={formData.summary}></textarea>
          </div>

          <h3 className="section-title mt-4">Experience</h3>
          <div className="form-group">
            <label className="form-label">Job Title & Company</label>
            <input type="text" name="experienceTitle" className="form-control" onChange={handleChange} value={formData.experienceTitle} />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea name="experienceDesc" className="form-control" rows="2" onChange={handleChange} value={formData.experienceDesc}></textarea>
          </div>

          <button className="btn btn-primary w-full mt-4" onClick={handleDownloadPdf}>
            <Download size={18} /> Download PDF
          </button>
        </div>

        {/* Preview Section */}
        <div className="resume-preview-wrapper">
          <div className="resume-paper" ref={resumeRef}>
            <div className="resume-header">
              <h1 className="r-name">{formData.name || 'Your Name'}</h1>
              <div className="r-contact">
                <span>{formData.email}</span> • <span>{formData.phone}</span> • <span>{formData.address}</span>
              </div>
            </div>
            
            <div className="r-section">
              <h3 className="r-title">Professional Summary</h3>
              <p className="r-text">{formData.summary}</p>
            </div>

            <div className="r-section">
              <h3 className="r-title">Experience</h3>
              <div className="r-item">
                <div className="r-item-header">
                  <span className="r-item-title">{formData.experienceTitle}</span>
                  <span className="r-item-date">{formData.experienceDate}</span>
                </div>
                <p className="r-text">{formData.experienceDesc}</p>
              </div>
            </div>

            <div className="r-section">
              <h3 className="r-title">Education</h3>
              <div className="r-item">
                <div className="r-item-header">
                  <span className="r-item-title">{formData.educationTitle}</span>
                  <span className="r-item-date">{formData.educationDate}</span>
                </div>
                <p className="r-text">{formData.educationSchool}</p>
              </div>
            </div>

            <div className="r-section">
              <h3 className="r-title">Skills</h3>
              <p className="r-text">{formData.skills}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
