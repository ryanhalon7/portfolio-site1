import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.png'
import profile from '../../assets/about_profile.png'

const About = () => {
  return (
    <div id='about' className="about">
        <div  className="about-title">
            <h1>About Me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={profile} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I'm a frontend developer with a passion for creating beautiful and functional user experiences.</p>
                    <p>In my free time, I enjoy hiking, photography, and exploring new technologies.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:'50%'}} /></div>
                    <div className="about-skill"><p>React JS</p><hr style={{width:'70%'}} /></div>
                    <div className="about-skill"><p>JavaScript</p><hr style={{width:'60%'}} /></div>
                    <div className="about-skill"><p>Next JS</p><hr style={{width:'50%'}} /></div>
                </div>
            </div>
        </div>
        <div className="about-acheivements">
            <div className="about-acheivement">
                <h1>10+</h1>
                <p>YEARS OF EXPERIENCE</p>
            </div>
            <hr />
            <div className="about-acheivement">
                <h1>90+</h1>
                <p>Projects Completed</p>
            </div>
            <hr />
            <div className="about-acheivement">
                <h1>50+</h1>
                <p>Happy Clients</p>
            </div>
        </div>
    </div>
  )
}

export default About