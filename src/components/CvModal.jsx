import React from 'react';
import { PROFILE } from '../data/profile';
import PreviewDialog from './PreviewDialog';

export default function CvModal({ onClose }) {
  return (
    <PreviewDialog
      title={`${PROFILE.fullName} — CV`}
      onClose={onClose}
      actions={<a href={PROFILE.cvUrl} download="Sy_Rackdy_CV.pdf" className="btn-primary-pill btn-sm">Download PDF ↓</a>}
    >
      <iframe src={PROFILE.cvUrl} title="Sy Rackdy CV Preview" className="cv-pdf-frame" />
    </PreviewDialog>
  );
}
