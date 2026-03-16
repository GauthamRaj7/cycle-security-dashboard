import { motion } from 'framer-motion';

const Header = () => {
    return (
        <motion.header
            whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)", borderColor: "rgba(16,185,129,0.2)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-panel p-5 lg:p-6 flex flex-col justify-center bg-white border border-cycle-border transition-colors duration-300 relative overflow-hidden flex-shrink-0"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.04)_0%,transparent_70%)] pointer-events-none" />

            <div className="flex justify-between items-start w-full mb-3 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, filter: 'blur(5px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    whileHover={{ scale: 1.05, rotate: -2, boxShadow: "0 4px 12px rgba(16,185,129,0.3)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.4 }}
                    className="bg-cycle-accent text-white px-2 py-0.5 text-[12px] font-space font-bold leading-normal flex items-center h-5 cursor-default"
                >
                    STATIONARY LOCK
                </motion.div>
                <div className="text-right">
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
                        className="text-cycle-textMuted text-[7px] tracking-[0.2em] font-semibold mt-0.5"
                    >
                        SURVEILLANCE MODE ACTIVE
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
                        className="text-cycle-accent text-[7px] font-bold tracking-[0.2em] mt-0.5"
                    >
                        SYSTEM STABLE
                    </motion.p>
                </div>
            </div>

            <div className="flex flex-row justify-between items-end z-10 relative">
                <motion.h1
                    className="text-[32px] lg:text-[40px] font-[800] tracking-[-1px] leading-none text-cycle-textDark overflow-hidden flex flex-col"
                >
                    <div className="overflow-hidden">
                        <motion.span
                            initial={{ y: "100%", rotateX: 90, filter: 'blur(10px)' }}
                            animate={{ y: 0, rotateX: 0, filter: 'blur(0px)' }}
                            transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.3 }}
                            className="inline-block transform-origin-bottom"
                        >
                            SECURE
                        </motion.span>
                    </div>
                    <div className="overflow-hidden mt-[-4px]">
                        <motion.span
                            initial={{ y: "100%", rotateX: 90, filter: 'blur(10px)' }}
                            animate={{ y: 0, rotateX: 0, filter: 'blur(0px)' }}
                            transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.4 }}
                            className="inline-block transform-origin-bottom"
                        >
                            STANDBY
                        </motion.span>
                    </div>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                    className="inline-flex flex-col gap-1 text-[9px] font-semibold tracking-widest text-cycle-textMuted uppercase bg-cycle-bg/5 p-2 rounded-md border border-cycle-border/10 self-end mb-1"
                >
                    <p className="flex justify-between gap-6">
                        <span>ACTIVE SENSORS:</span>
                        <motion.span
                            animate={{ opacity: [1, 0.7, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-cycle-textDark"
                        >[ ALL_CALIBRATED ]</motion.span>
                    </p>
                    <p className="flex justify-between gap-6 mt-1">
                        <span>GEOFENCE:</span>
                        <span className="text-cycle-accent flex items-center gap-1.5">
                            <motion.span
                                animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-1.5 h-1.5 rounded-full bg-cycle-accent block"
                            ></motion.span>
                            WITHIN RADIUS
                        </span>
                    </p>
                </motion.div>
            </div>

        </motion.header>
    );
};

export default Header;


