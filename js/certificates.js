/**
 * EduLearn Certificate Engine
 * Automatically syncs with window.EDULEARN_COURSES so any added/updated
 * courses or lessons immediately reflect in earned certificates & PDFs.
 */
window.EduLearnCertificates = (() => {
  function getCatalog() {
    return window.EDULEARN_COURSES || {};
  }

  function getSavedCertificates() {
    return JSON.parse(localStorage.getItem('userCertificates') || '[]');
  }

  function saveCertificates(certs) {
    localStorage.setItem('userCertificates', JSON.stringify(certs));
  }

  function ensureCertificateRecord(courseKey) {
    const catalog = getCatalog();
    const course = catalog[courseKey];
    if (!course) return null;

    const studentName = localStorage.getItem('studentName') || 'Student';
    const certs = getSavedCertificates();
    let existing = certs.find((c) => c.courseKey === courseKey || c.course === course.title);

    if (!existing) {
      existing = {
        id: `EDU-2027-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        courseKey,
        course: course.title,
        category: course.category,
        duration: course.duration,
        instructor: course.instructor || 'Tanishq Agrawal',
        student: studentName,
        date: new Date().toLocaleDateString()
      };
      certs.push(existing);
      saveCertificates(certs);
    } else if (existing.student !== studentName) {
      existing.student = studentName;
      saveCertificates(certs);
    }
    return existing;
  }

  function getEarnedCertificates() {
    const catalog = getCatalog();
    const earned = [];

    Object.keys(catalog).forEach((key) => {
      const course = catalog[key];
      const completed = JSON.parse(localStorage.getItem(`${key}-completed`) || '[]');
      const total = course.lessons ? course.lessons.length : 0;

      if (total > 0 && completed.length >= total) {
        const record = ensureCertificateRecord(key);
        if (record) earned.push({ ...record, courseData: course });
      }
    });

    return earned;
  }

  function downloadPDF(courseKeyOrName) {
    const catalog = getCatalog();
    const matchedKey =
      catalog[courseKeyOrName]
        ? courseKeyOrName
        : Object.keys(catalog).find((k) => catalog[k].title === courseKeyOrName);

    const record = matchedKey
      ? ensureCertificateRecord(matchedKey)
      : {
          id: `EDU-2027-CERT`,
          course: courseKeyOrName,
          category: 'General',
          duration: '',
          instructor: 'Tanishq Agrawal',
          student: localStorage.getItem('studentName') || 'Student',
          date: new Date().toLocaleDateString()
        };

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('l', 'mm', 'a4');

    // Clean Navy & Gold Vector Certificate Frame (works offline & never fails CORS)
    doc.setFillColor(248, 250, 252);
    doc.rect(0, 0, 297, 210, 'F');

    doc.setDrawColor(30, 58, 138);
    doc.setLineWidth(3);
    doc.rect(10, 10, 277, 190);

    doc.setDrawColor(250, 204, 21);
    doc.setLineWidth(1);
    doc.rect(14, 14, 269, 182);

    doc.setTextColor(30, 58, 138);
    doc.setFontSize(14);
    doc.text('EDULEARN LEARNING MANAGEMENT SYSTEM', 148.5, 34, { align: 'center' });

    doc.setFontSize(30);
    doc.text('CERTIFICATE OF COMPLETION', 148.5, 54, { align: 'center' });

    doc.setTextColor(100, 116, 139);
    doc.setFontSize(14);
    doc.text('This is proudly presented to', 148.5, 76, { align: 'center' });

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(28);
    doc.text(record.student, 148.5, 96, { align: 'center' });

    doc.setTextColor(100, 116, 139);
    doc.setFontSize(14);
    doc.text('for successfully completing the course', 148.5, 114, { align: 'center' });

    doc.setTextColor(37, 99, 235);
    doc.setFontSize(22);
    doc.text(record.course, 148.5, 132, { align: 'center' });

    const metaLine = [record.category, record.duration].filter(Boolean).join(' • ');
    if (metaLine) {
      doc.setTextColor(100, 116, 139);
      doc.setFontSize(12);
      doc.text(metaLine, 148.5, 143, { align: 'center' });
    }

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(12);
    doc.text(`Issued by: ${record.instructor}`, 40, 175);
    doc.text(`Date: ${record.date}`, 148.5, 175, { align: 'center' });
    doc.text(`Certificate ID: ${record.id}`, 257, 175, { align: 'right' });

    doc.save(`${record.course.replace(/\s+/g, '_')}_Certificate.pdf`);
    return record;
  }

  return {
    ensureCertificateRecord,
    getEarnedCertificates,
    downloadPDF
  };
})();
