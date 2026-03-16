import { motion } from 'framer-motion';

const Visualizer = () => {
    return (
        <motion.div
            whileHover={{
                y: -5,
                boxShadow: "0 20px 40px -10px rgba(16,185,129,0.15)",
                borderColor: "rgba(16,185,129,0.4)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-xl shadow-lg flex-1 p-6 relative flex items-center justify-center overflow-hidden bg-cycle-panelDark text-white border border-cycle-border/60 min-h-0"
        >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_60%)] pointer-events-none" />

            {/* Top Left Status */}
            <div className="absolute top-6 left-6 flex items-center gap-1.5 z-20">
                <motion.span
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="text-cycle-accent text-[8px]"
                >●</motion.span>
                <p className="text-cycle-textMuted text-[10px] font-bold tracking-widest">LOCATION: SECTOR 4A (HOME)</p>
            </div>

            {/* Radar Container - Restored & Increased Size */}
            <div className="relative flex items-center justify-center w-[240px] h-[240px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] 2xl:w-[400px] 2xl:h-[400px]">

                {/* Radar Rings */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.2 }}
                    className="absolute inset-0 border border-cycle-accent/20 rounded-full border-dashed"
                ></motion.div>
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.3 }}
                    className="absolute inset-8 border border-cycle-accent/20 rounded-full"
                ></motion.div>
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.4 }}
                    className="absolute inset-20 border border-cycle-accent/30 rounded-full"
                ></motion.div>

                {/* Center Node */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 }}
                    className="relative z-10 w-8 h-8 rounded-full border border-cycle-accent flex items-center justify-center bg-cycle-panelDark shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                >
                    <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-cycle-accent"
                    ></motion.div>
                </motion.div>

                {/* Scanning Sweep Slice */}
                <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none origin-center animate-radar-spin" style={{ animationDuration: '4s' }}>
                    {/* Conic gradient radar sweep */}
                    <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,rgba(16,185,129,0.25)_360deg)]"></div>
                    {/* Leading edge line */}
                    <div className="absolute top-0 left-1/2 w-[2px] h-1/2 bg-cycle-accent origin-bottom transform -rotate-90 drop-shadow-[0_0_5px_rgba(16,185,129,1)]"></div>
                </div>

                {/* Blips with glowing trails */}
                <motion.div
                    animate={{
                        scale: [1, 1.8, 1],
                        opacity: [0.8, 1, 0.8],
                        filter: ["blur(0px)", "blur(2px)", "blur(0px)"]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[30%] right-[20%] w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_#60A5FA]"
                ></motion.div>
                <motion.div
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 0.9, 0.4]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 1 }}
                    className="absolute bottom-[30%] left-[25%] w-2 h-2 rounded-full bg-cycle-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                ></motion.div>

                {/* Crosshairs */}
                <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-cycle-accent/20 border-dashed"></div>
                <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-cycle-accent/20 border-dashed"></div>

            </div>

            {/* Coordinate Overlay */}
            <div className="absolute bottom-6 right-6 text-right z-20">
                <p className="text-cycle-textMuted text-[8px] font-mono tracking-widest group-hover:text-cycle-accent transition-colors">LAT: 44.9778 (LIVE)</p>
                <p className="text-cycle-textMuted text-[8px] font-mono tracking-widest mt-0.5">LNG: -93.2650 (LIVE)</p>
            </div>

        </motion.div>
    );
};

export default Visualizer;
