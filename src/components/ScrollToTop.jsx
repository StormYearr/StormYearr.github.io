import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type='button'
          onClick={scrollToTop}
          aria-label='Scroll to top'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.25 }}
          className='fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#1d1836]/90 border border-[#915EFF]/50 text-white flex items-center justify-center shadow-[0_0_15px_rgba(145,94,255,0.3)] hover:bg-[#915EFF] hover:shadow-[0_0_20px_rgba(145,94,255,0.6)] transition-all duration-300 cursor-pointer'
        >
          <span className='text-[20px] leading-none font-bold'>↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;