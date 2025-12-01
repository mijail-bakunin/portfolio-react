import React from 'react';
import ProjectCard from './ProjectCard';

const Modal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content modal-content-project" onClick={(e) => e.stopPropagation()}>
        <ProjectCard project={project} isModal={true} onExpand={onClose} />
      </div>
    </div>
  );
};

export default Modal;
