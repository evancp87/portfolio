import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  filterToggled,
  selectFilter,
} from '../features/projects/projectsSlice';
import Github from '../assets/Images/github.png';

const Project = ({ title, link, image, description, stack, github }) => {
  const dispatch = useDispatch();
  const activeFilter = useSelector(selectFilter);

  return (
    <li className="projects__project">
      <div className="projects__proj-img-container">
        <img src={image} alt={title} className="projects__proj-img" />
      </div>
      <div className="projects__project-details">
        <div className="projects__project-header">
          <h3 className="projects__project-header-title">{title}</h3>
        </div>
        <div className="projects__project-details-container">
          <p className="projects__proj-description">{description}</p>
          <ul className="projects__tech-stack">
            {stack.map((tech) => (
              <li key={tech}>
                <button
                  type="button"
                  className="projects__tech-stack-item"
                  aria-pressed={activeFilter === tech}
                  title={`Show projects using ${tech}`}
                  onClick={() => dispatch(filterToggled(tech))}
                >
                  {tech}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div
        className={`projects__source-code${
          github ? '' : ' projects__source-code--live-only'
        }`}
      >
        <a href={link} target="_blank" rel="noreferrer">
          <p className="projects__source-code-live">Live Demo</p>
        </a>

        {github && (
          <div className="projects__source-code-container">
            <img
              src={Github}
              className="projects__source-logo"
              alt="github logo"
            />
            <a href={github} target="_blank" rel="noreferrer">
              <p>Source</p>
            </a>
          </div>
        )}
      </div>
    </li>
  );
};

export default Project;
