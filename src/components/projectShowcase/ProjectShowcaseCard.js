import React from "react";
import { Fade } from "react-reveal";
import "./ProjectShowcaseCard.css";

export default function ProjectShowcaseCard({ project, theme }) {
  return (
    <div
      className="ps-card"
      style={{ backgroundColor: theme.highlight }}
    >
      <Fade bottom duration={1400} distance="30px">
        <div className="ps-card-inner">
          <h3 className="ps-title" style={{ color: theme.text }}>
            {project.title}
          </h3>
          <p className="ps-description" style={{ color: theme.text }}>
            {project.description}
          </p>
          <p className="ps-stack" style={{ color: theme.secondaryText }}>
            {project.stack.join(" · ")}
          </p>
          <a
            className="ps-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: theme.imageHighlight, borderColor: theme.imageHighlight }}
          >
            Repository
          </a>
        </div>
      </Fade>
    </div>
  );
}
