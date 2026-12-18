import React from "react";
import { Fade } from "react-reveal";
import "./FeaturedWorkCard.css";

export default function FeaturedWorkCard({ work, theme }) {
  return (
    <div
      className="featured-work-card"
      style={{ backgroundColor: theme.highlight }}
    >
      <Fade bottom duration={1600} distance="30px">
        <div className="featured-work-inner">
          <div className="featured-work-top">
            <span
              className="featured-work-badge"
              style={{ color: theme.imageHighlight, borderColor: theme.imageHighlight }}
            >
              {work.badge}
            </span>
            <span
              className="featured-work-period"
              style={{ color: theme.secondaryText }}
            >
              {work.period}
            </span>
          </div>
          <h2 className="featured-work-title" style={{ color: theme.text }}>
            {work.title}
          </h2>
          <p className="featured-work-summary" style={{ color: theme.text }}>
            {work.summary}
          </p>
          <ul className="featured-work-points">
            {work.points.map((point, i) => (
              <li key={i} style={{ color: theme.secondaryText }}>
                {point}
              </li>
            ))}
          </ul>
          <p className="featured-work-stack" style={{ color: theme.secondaryText }}>
            {work.stack}
          </p>
          <div className="featured-work-links">
            {work.links.map((link) => (
              <a
                key={link.url}
                className="featured-work-link"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: theme.imageHighlight, borderColor: theme.imageHighlight }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Fade>
    </div>
  );
}
