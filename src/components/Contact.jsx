import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import CrystalizedBall from "./CrystalizedBall";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const contactLinks = [
  {
    name: "Email",
    value: "nazanin.ahmadi832018@gmail.com",
    href: "mailto:nazanin.ahmadi832018@gmail.com",
  },
  {
    name: "GitHub",
    value: "github.com/StormYearr",
    href: "https://github.com/StormYearr",
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/nazaninahmadi2004",
    href: "https://www.linkedin.com/in/nazaninahmadi2004",
  },
  {
    name: "Telegram",
    value: "@Vnazl",
    href: "https://t.me/Vnazl",
  },
];

const Contact = () => {
  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <p className='mt-4 text-secondary text-[16px] leading-[26px]'>
          Feel free to reach out for research collaborations, academic
          opportunities, or technical discussions.
        </p>

        <div className='mt-10 flex flex-col gap-5'>
          {contactLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.name === "Email" ? "_self" : "_blank"}
              rel='noopener noreferrer'
              className='bg-tertiary py-4 px-6 rounded-xl flex items-center justify-between hover:bg-[#1d1836] transition-colors duration-200 border border-transparent hover:border-[#915EFF]'
            >
              <div>
                <p className='text-white font-semibold text-[16px]'>
                  {item.name}
                </p>
                <p className='text-secondary text-[14px] mt-1'>{item.value}</p>
              </div>
              <span className='text-[#915EFF] text-[20px] font-bold'>↗</span>
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px] relative'
      >
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <CrystalizedBall
            preset='plasma'
            color='#F25BD0'
            size={0.7}
            crackle={0.85}
            fill={0.5}
            interactive
            hoverStrength={0.7}
            strands={6}
            flares={0.65}
            glow={0.9}
            sparks={0.6}
            particleCount={15000}
            motion='rise'
            particleShape='square'
            depth={0.6}
            sway={0.5}
            twinkle={0.5}
            haze={0.7}
            dustSpeed={1}
            speed={1}
            intro
            paused={false}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");