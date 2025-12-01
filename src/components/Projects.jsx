import React, { useState, useEffect, useRef } from 'react';
import ProjectCard from './ProjectCard';

const projectsData = [
  { id: 'alpha', title: 'Project Alpha', description: 'An innovative e-commerce platform.' },
  { id: 'beta', title: 'Project Beta', description: 'A data visualization dashboard.' },
  { id: 'gamma', title: 'Project Gamma', description: 'A modern social media application.' },
  { id: 'delta', title: 'Project Delta', description: 'A new AI-powered mobile app.' },
  { id: 'epsilon', title: 'Project Epsilon', description: 'A futuristic web3 experience.' },
];

const Projects = ({ onClose, onTargetsUpdate, onExpandCard }) => {
  const [visibleProjects, setVisibleProjects] = useState([]);
  const cardRefs = useRef({});

  useEffect(() => {
    setVisibleProjects(projectsData.slice(0, 2));
  }, []);

  useEffect(() => {
    visibleProjects.forEach((project, index) => {
      const cardElement = cardRefs.current[project.id];
      if (cardElement && cardElement.style.opacity !== '1') {
        setTimeout(() => {
          if (cardElement) {
            cardElement.style.opacity = '1';
            cardElement.style.transform = 'translateY(0)';
          }
        }, index * 150);
      }
    });

    const timeoutId = setTimeout(() => {
      const targets = Object.values(cardRefs.current)
        .map(ref => ref ? ref.getBoundingClientRect() : null)
        .filter(Boolean);
      onTargetsUpdate(targets);
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [visibleProjects, onTargetsUpdate]);

  const addMoreProjects = () => {
    const currentCount = visibleProjects.length;
    if (currentCount < projectsData.length) {
      setVisibleProjects(projectsData.slice(0, currentCount + 1));
    }
  };

  return (
    <>
      {visibleProjects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          ref={el => (cardRefs.current[project.id] = el)}
          onExpand={() => onExpandCard(project)}
        />
      ))}
      <div className="controls-container">
        {visibleProjects.length < projectsData.length && (
          <div className="control-btn" onClick={addMoreProjects}>+</div>
        )}
        <div className="control-btn" onClick={onClose}>&times;</div>
      </div>
    </>
  );
};

export default Projects;
