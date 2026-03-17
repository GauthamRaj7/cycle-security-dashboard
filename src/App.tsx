import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Visualizer from './components/Visualizer';
import Telemetry from './components/Telemetry';
import Timeline from './components/Timeline';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import Loader from './components/Loader';

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 120, damping: 20, mass: 1 }
  }
};

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="h-[100dvh] w-screen overflow-hidden bg-cycle-bg flex justify-center items-center font-saira tracking-wide selection:bg-cycle-accent selection:text-white relative perspective-1000">
      {/* Background radial gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.03)_0%,transparent_70%)] pointer-events-none" />

      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="dashboard"
            className="w-full h-full max-w-[1600px] p-4 md:p-6 lg:p-8 flex gap-4 md:gap-5 lg:gap-6 z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            {/* Sidebar - Left */}
            <motion.div
              variants={itemVariants}
              className="h-full flex-shrink-0"
            >
              <Sidebar />
            </motion.div>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col gap-4 md:gap-5 lg:gap-6 h-full min-w-0">

              {/* Top Row */}
              <div className="flex flex-col lg:flex-row gap-4 md:gap-5 lg:gap-6 flex-1 min-h-0">

                {/* Header & Visualizer Column */}
                <motion.div
                  variants={itemVariants}
                  className="flex-1 flex flex-col gap-4 md:gap-5 lg:gap-6 min-w-0"
                >
                  <Header />
                  <Visualizer />
                </motion.div>

                {/* Telemetry - Right */}
                <motion.div
                  variants={itemVariants}
                  className="h-full flex-shrink-0"
                >
                  <Telemetry />
                </motion.div>

              </div>

              {/* Bottom Row */}
              <motion.div variants={itemVariants} className="flex-shrink-0">
                <Timeline />
              </motion.div>

            </main>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

