import html2pdf from 'html2pdf.js';

export const generatePdf = (elementId, filename = 'resume.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const opt = {
    margin:       0,
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
};

export const generatePdfBlob = async (elementId) => {
  const element = document.getElementById(elementId);
  if (!element) return null;

  const opt = {
    margin:       0,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  const pdf = await html2pdf().set(opt).from(element).outputPdf('blob');
  return pdf;
};
