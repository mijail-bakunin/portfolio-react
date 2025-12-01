import React, { forwardRef } from 'react';

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ProjectCard = forwardRef(({ project, onExpand, isModal = false }, ref) => {
  return (
    <div className="project-card" ref={ref}>
      <div className="expand-icon" onClick={onExpand}>
        {isModal ? <XIcon /> : <EyeIcon />}
      </div>

      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="embedded-ui">
        <span>[ Interactive UI Placeholder ]</span>
      </div>
    </div>
  );
});

export default ProjectCard;
