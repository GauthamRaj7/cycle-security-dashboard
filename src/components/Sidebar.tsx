import { motion } from 'framer-motion';

const Sidebar = () => {
    return (
        <motion.aside
            whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)", borderColor: "rgba(16,185,129,0.2)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-64 lg:w-72 flex-shrink-0 glass-panel p-6 flex flex-col gap-8 h-full bg-white text-cycle-textDark border border-cycle-border transition-colors duration-300 relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />

            {/* Branding */}
            <div className="border-b border-cycle-border/60 pb-5">
                <motion.h2
                    initial={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-2xl font-black tracking-tight leading-none mb-1"
                >CYCLE SECURITY</motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-cycle-textMuted text-[10px] tracking-widest font-semibold"
                >SYS. VER 4.02</motion.p>
            </div>

            {/* Connection Status */}
            <div className="flex flex-col gap-8 flex-1">

                <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                    <p className="text-cycle-textMuted text-[10px] font-bold tracking-widest mb-1 flex items-center gap-1.5"><span className="text-[8px] text-cycle-accent">●</span> CONNECTION STATUS</p>
                    <motion.p
                        animate={{ textShadow: ["0px 0px 0px rgba(16,185,129,0)", "0px 0px 10px rgba(16,185,129,0.5)", "0px 0px 0px rgba(16,185,129,0)"] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-cycle-accent text-xl font-bold tracking-tight mb-1"
                    >STABLE</motion.p>
                    <p className="text-cycle-textMuted text-[10px] font-medium tracking-widest">LATENCY: 24MS</p>
                </motion.div>

                <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                    <p className="text-cycle-textMuted text-[10px] font-bold tracking-widest mb-1 flex items-center gap-1.5"><span className="text-[8px] text-blue-500">●</span> GPS STATUS</p>
                    <motion.p
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="text-cycle-textDark text-xl font-bold tracking-tight"
                    >PULSING</motion.p>
                </motion.div>

                {/* Signal Strength */}
                <motion.div
                    className="mt-8 cursor-pointer group flex flex-col items-start"
                    whileHover="hover"
                >
                    <p className="text-cycle-textMuted text-[10px] font-bold tracking-widest mb-2 flex items-center gap-1.5"><span className="text-[8px] text-cycle-accent">●</span> SIGNAL STRENGTH</p>
                    <div className="flex gap-1 h-8 w-24 items-end">
                        {[1, 2, 3, 4].map((_, index) => (
                            <motion.div
                                key={index}
                                initial={{ scaleY: 0 }}
                                animate={{
                                    scaleY: 1,
                                    backgroundColor: index < 3 ? '#10B981' : '#e5e7eb',
                                    transition: { duration: 0.15, ease: "easeOut" } // Fast snap back
                                }}
                                whileHover={{
                                    scaleY: index < 3 ? 1.4 : 1.2,
                                    backgroundColor: index < 3 ? '#34d399' : '#d1d5db',
                                    transition: { duration: 0.2, ease: "easeOut", delay: index * 0.03 } // Smooth stagger up
                                }}
                                className={`flex-1 w-full h-[80%] origin-bottom rounded-[2px]`}
                            ></motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </motion.aside>
    );
};

export default Sidebar;

