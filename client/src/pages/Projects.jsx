import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import gsap from 'gsap';
import Project from '../components/Project';
import Controls from '../components/Controls';
import {
  selectFilter,
  selectVisibleProjects,
} from '../features/projects/projectsSlice';

const Projects = () => {
  const projects = useSelector(selectVisibleProjects);
  const filter = useSelector(selectFilter);
  const projectRef = useRef(null);
  const projectsRef = useRef(null);

  useEffect(() => {
    gsap.from(projectsRef.current.children, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.5,
      delay: 0.5,
    });
  }, []);

  useEffect(() => {
    gsap.from(projectRef.current.children, {
      opacity: 0,
      y: 20,
      duration: 0.3,
      stagger: 0.5,
      delay: 0.1,
    });
  }, [filter]);

  return (
    <section className="projects" id="projects" ref={projectsRef}>
      <div className="projects__header">
        <h2>Projects</h2>
        <Controls />
      </div>

      <ul className="projects__list" ref={projectRef}>
        {projects.map((project) => (
          <Project key={project.slug} {...project} />
        ))}
      </ul>
    </section>
  );
};

export default Projects;
