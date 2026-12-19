import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import EducationImg from "./EducationImg";
import { competitiveSites } from "../../portfolio";
import { certifications } from "../../portfolio";
import "./EducationComponent.css";
import { Fade } from "react-reveal";

class Education extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="education-main">
        <Header theme={this.props.theme} />
        <div className="basic-education">
          <Fade bottom duration={2000} distance="40px">
            <div className="heading-div">
              <div className="heading-img-div">
                {/* <img
									src={require("../../assets/images/education.svg")}
									alt=""
								/> */}
                <EducationImg theme={theme} />
              </div>
              <div className="heading-text-div">
                <h1 className="heading-text" style={{ color: theme.text }}>
                  Education
                </h1>
                <h3 className="heading-sub-text" style={{ color: theme.text }}>
                  Qualifications & Certifications
                </h3>
                <CompetitiveSites logos={competitiveSites.competitiveSites} />
              </div>
            </div>
          </Fade>
          <Educations theme={this.props.theme} />
          <section className="main" style={{color:theme.text}}><h2>Certifications</h2><ul style={{fontSize:18,lineHeight:2}}><li>Python for Data Science (Elite) - NPTEL / IIT Madras - Aug 2025</li><li>OCI 2025 Generative AI Professional - Oracle University · Jul 2025</li><li>Introduction to NLP - Infosys Springboard · May 2025</li><li>Networking Basics - Cisco Networking Academy · Aug 2026</li></ul><h2>Achievements</h2><ul style={{fontSize:18,lineHeight:2}}><li>Five merged pull requests in major open-source projects: <a href="https://github.com/psf/black/pull/5664" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>psf/black #5664</a>, <a href="https://github.com/pytest-dev/pytest/pull/15342" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>pytest #15342</a>, <a href="https://github.com/saltstack/salt/pull/70706" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>SaltStack Salt #70706</a>, <a href="https://github.com/ClickHouse/ClickHouse/pull/132109" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>ClickHouse #132109</a> and <a href="https://github.com/kubernetes-client/python/pull/2849" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>kubernetes-client/python #2849</a>. Merged November to December 2026. Two more are open for review: <a href="https://github.com/python/cpython/pull/162228" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>CPython #162228</a> and <a href="https://github.com/pycontribs/jenkinsapi/pull/1182" target="_blank" rel="noopener noreferrer" style={{color:"inherit",textDecoration:"underline"}}>pycontribs/jenkinsapi #1182</a>.</li><li>Participant - Cognizant Technoverse Hackathon 2026 (Team Konex)</li><li>SIH 2026 - selected at college level, St. Joseph's College of Engineering</li></ul></section>
          {certifications.certifications.length > 0 ? (
            <Certifications theme={this.props.theme} />
          ) : null}
        </div>
        <Footer theme={this.props.theme} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Education;
