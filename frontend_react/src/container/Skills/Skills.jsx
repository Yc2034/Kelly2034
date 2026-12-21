import React from 'react';
import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';

import { AppWrap, MotionWrap } from '../../wrapper';
import { skills, experiences, coreSkills, additionalInfo } from '../../data/content';
import { Star } from '../../components/Doodles';
import './Skills.scss';

const groupColors = ['var(--coral)', 'var(--leaf)', 'var(--sky)'];

const Skills = () => {
  // Newest first
  const timeline = [...experiences].reverse();

  return (
    <>
      <div className="section-intro">
        <p className="eyebrow">
          <Star />
          Resume
        </p>
        <h2 className="head-text">Skills & Experiences</h2>
      </div>

      <div className="app__skills-container">
        <div className="app__skills-left">
          <h3 className="app__skills-subhead hand-text">My toolbox</h3>
          <motion.div className="app__skills-list">
            {skills.map((skill, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: i * 0.04 }}
                whileHover={{ rotate: [0, -8, 8, -4, 0], transition: { duration: 0.5 } }}
                className="app__skills-item"
                key={skill.name}
              >
                <div style={skill.bgColor ? { backgroundColor: skill.bgColor } : undefined}>
                  {skill.icon ? <img src={skill.icon} alt="" /> : <span aria-hidden="true">{skill.emoji}</span>}
                </div>
                <p className="p-text">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>

          <h3 className="app__skills-subhead hand-text">Core skills</h3>
          <div className="app__skills-groups">
            {coreSkills.map((group, i) => (
              <div className="app__skills-group" key={group.group} style={{ '--group': groupColors[i % groupColors.length] }}>
                <h4 className="bold-text">{group.group}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item} className="chip">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="app__skills-right">
          <h3 className="app__skills-subhead hand-text">Experience & education</h3>
          <ol className="app__skills-exp">
            {timeline.map((experience) => (
              <motion.li
                className="app__skills-exp-item"
                key={experience.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
              >
                <div className="app__skills-exp-year">
                  <p>{experience.year}</p>
                </div>
                <div className="app__skills-exp-works">
                  {experience.works.map((work) => (
                    <div className="app__skills-exp-work" key={work.name}>
                      <h4 className="bold-text">{work.name}</h4>
                      <p className="app__skills-exp-company">{work.company}</p>
                      <p className="p-text">{work.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="app__skills-ready">
            <h4 className="bold-text">Ready to work in Canada</h4>
            <ul>
              {additionalInfo.map((line) => (
                <li key={line}>
                  <HiCheck />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Skills, 'app__skills'),
  'skills',
  'app__primarybg',
);
