import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import LogoLoop from "./LogoLoop";

const rowOneSkills = [
  { name: "PyTorch", hoverColor: "#EE4C2C" },
  { name: "TensorFlow", hoverColor: "#FF6F00" },
  { name: "OpenCV", hoverColor: "#5C3EE8" },
  { name: "Scikit-learn", hoverColor: "#F7931E" },
  { name: "Wireshark", hoverColor: "#1679A7" },
  { name: "Burp Suite", hoverColor: "#FF6633" },
  { name: "Linux", hoverColor: "#FCC624" },
];

const rowTwoSkills = [
  { name: "Python", hoverColor: "#3776AB" },
  { name: "C++", hoverColor: "#00599C" },
  { name: "C# / .NET", hoverColor: "#512BD4" },
  { name: "SQL Server", hoverColor: "#CC2927" },
  { name: "React", hoverColor: "#61DAFB" },
  { name: "Docker", hoverColor: "#2496ED" },
  { name: "Git & GitHub", hoverColor: "#F05032" },
];

const makeItems = (list) =>
  list.map((skill) => ({
    title: skill.name,
    hoverColor: skill.hoverColor,
    node: (
      <span className='px-5 py-2.5 text-[15px] font-medium text-white-100 bg-tertiary/70 border border-white/10 rounded-full hover:border-[#915EFF]/60 transition-colors duration-200 whitespace-nowrap'>
        {skill.name}
      </span>
    ),
  }));

const firstRow = makeItems(rowOneSkills);
const secondRow = makeItems(rowTwoSkills);

const Tech = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <p className={`${styles.sectionSubText}`}>Technical stack</p>
        <h2 className={`${styles.sectionHeadText}`}>Skills &amp; Tools.</h2>
      </motion.div>

      <div className='mt-12 flex flex-col gap-6'>
        <LogoLoop
          logos={firstRow}
          speed={45}
          direction='left'
          logoHeight={36}
          gap={20}
          pauseOnHover
          fadeOut
          fadeOutWidth={0.12}
          scaleOnHover
          ariaLabel='AI and Cybersecurity skills'
        />

        <LogoLoop
          logos={secondRow}
          speed={40}
          direction='right'
          logoHeight={36}
          gap={20}
          pauseOnHover
          fadeOut
          fadeOutWidth={0.12}
          scaleOnHover
          ariaLabel='Languages and Tools skills'
        />
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "tech");