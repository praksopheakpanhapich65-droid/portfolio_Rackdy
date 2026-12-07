import React, { useEffect, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

export default function CvModal({ isOpen, onClose, pdfUrl }) {
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cv-modal-backdrop" onClick={onClose}>
      <div className="cv-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cv-modal-header">
          <span>Curriculum Vitae</span>
          <div className="cv-modal-actions">
            <a href={pdfUrl} download className="cv-modal-link">Download</a>
            <button type="button" className="cv-modal-close" onClick={onClose}>✕</button>
          </div>
        </div>

        <div className="cv-modal-scroll">
          <Document
            file={pdfUrl}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
            loading={<p style={{ padding: '1rem' }}>Loading CV...</p>}
            error={<p style={{ padding: '1rem' }}>Could not load the PDF. Check the file path.</p>}
          >
            {Array.from({ length: numPages }, (_, i) => (
              <Page
                key={i + 1}
                pageNumber={i + 1}
                width={Math.min(window.innerWidth - 60, 880)}
              />
            ))}
          </Document>
        </div>
      </div>
    </div>
  );
}