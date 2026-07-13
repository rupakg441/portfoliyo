import React, { useContext, useState } from "react";
import "./StartupProjects.scss";
import { bigProjects } from "../../portfolio";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const [filter, setFilter] = useState("All");
  const { isDark } = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }
  const technologies = [
    "All",
    ...new Set(
      bigProjects.projects.flatMap((project) => project.technologies || [])
    ),
  ];
  const projects = bigProjects.projects.filter(
    (project) => filter === "All" || project.technologies.includes(filter)
  );
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="projects">
        <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>
          <div
            className="project-filters"
            aria-label="Filter projects by technology"
          >
            {technologies.map((technology) => (
              <button
                key={technology}
                className={
                  filter === technology
                    ? "project-filter active"
                    : "project-filter"
                }
                onClick={() => setFilter(technology)}
              >
                {technology}
              </button>
            ))}
          </div>

          <div className="projects-container">
            {projects.map((project, i) => {
              return (
                <div
                  key={i}
                  className={
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light"
                  }
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.projectName}
                        className="card-image"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h5
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h5>
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {project.projectDesc}
                    </p>
                    <p
                      className={
                        isDark
                          ? "dark-mode project-responsibility"
                          : "project-responsibility"
                      }
                    >
                      <strong>My responsibilities:</strong>{" "}
                      {project.responsibilities}
                    </p>
                    <div
                      className="project-card-footer"
                      aria-label="Technology stack"
                    >
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className={
                            isDark ? "dark-mode project-tag" : "project-tag"
                          }
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
