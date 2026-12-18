import React from "react";
import { Fade } from "react-reveal";
import FeaturedWorkCard from "../../components/featuredWork/FeaturedWorkCard";
import { featuredWork } from "../../portfolio";

export default function FeaturedWork({ theme }) {
  if (!featuredWork.items.length) return null;
  return (
    <div className="main" id="featured-work">
      <div className="featured-work-header">
        <Fade bottom duration={1600} distance="20px">
          <h1
            className="featured-work-heading"
            style={{ color: theme.text, textAlign: "center" }}
          >
            {featuredWork.title}
          </h1>
        </Fade>
        <Fade bottom duration={1800} distance="20px">
          <p
            className="subTitle"
            style={{
              color: theme.secondaryText,
              textAlign: "center",
              fontSize: 18,
              marginBottom: 0,
            }}
          >
            {featuredWork.subtitle}
          </p>
        </Fade>
      </div>
      {featuredWork.items.map((work) => (
        <FeaturedWorkCard key={work.id} work={work} theme={theme} />
      ))}
    </div>
  );
}
