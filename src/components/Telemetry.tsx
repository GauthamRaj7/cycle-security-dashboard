import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

const Telemetry = () => {
    // Battery Animation
    const batteryCount = useMotionValue(0);
    const batterySpring = useSpring(batteryCount, { stiffness: 50, damping: 20, duration: 2000 });
    const batteryDisplay = useTransform(batterySpring, (latest) => Math.round(latest) + "%");

    // RPM Animation
    const rpmCount = useMotionValue(0);
    const rpmSpring = useSpring(rpmCount, { stiffness: 50, damping: 20, duration: 2500 });
    const rpmDisplay = useTransform(rpmSpring, (latest) => Math.round(latest));

    // Temp Animation
    const tempCount = useMotionValue(0);
    const tempSpring = useSpring(tempCount, { stiffness: 50, damping: 20, duration: 1500 });
    const tempDisplay = useTransform(tempSpring, (latest) => Math.round(latest) + "°C");

    useEffect(() => {
        batteryCount.set(94);
        rpmCount.set(65);
        tempCount.set(22);
    }, [batteryCount, rpmCount, tempCount]);

    return (
        <motion.aside
            whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)", borderColor: "rgba(16,185,129,0.2)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-64 lg:w-72 flex-shrink-0 glass-panel p-5 lg:p-6 flex flex-col h-full bg-white text-cycle-textDark border border-cycle-border relative overflow-y-auto custom-scrollbar transition-colors"
        >
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-cycle-bg/5 to-transparent pointer-events-none" />

            <div className="flex-1 relative z-10 flex flex-col justify-start">
                <h2 className="text-[10px] font-bold text-cycle-textMuted tracking-widest mb-4 flex items-center gap-1.5">
                    <motion.span
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="text-[8px] text-cycle-accent"
                    >●</motion.span> DEVICE TELEMETRY
                </h2>

                <motion.div
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
                    }}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col gap-5"
                >
                    {/* Battery */}
                    <motion.div
                        variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                        whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 15 } }}
                        className="flex flex-col gap-2 border-b border-cycle-border/20 pb-4 group cursor-pointer relative"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-cycle-textMuted font-medium text-xs tracking-widest group-hover:text-cycle-textDark transition-colors">BATTERY</span>
                            <motion.span className="text-2xl font-bold text-cycle-accent drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]">{batteryDisplay}</motion.span>
                        </div>
                        {/* Battery Bar Animation */}
                        <div className="w-full h-1 bg-[#10161d] overflow-hidden rounded-full border border-cycle-accent/20">
                            <motion.div
                                className="h-full bg-cycle-accent shadow-[0_0_12px_rgba(16,185,129,0.8)]"
                                initial={{ width: 0 }}
                                animate={{ width: "94%" }}
                                transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                            />
                        </div>
                        {/* Pulse effect on bar for 'charging/active' look */}
                        <motion.div
                            className="w-full h-[1px] bg-cycle-accent/50"
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </motion.div>

                    {/* RPM */}
                    <motion.div
                        variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                        whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 15 } }}
                        className="flex items-center justify-between border-b border-cycle-border/20 pb-4 pt-1 group cursor-pointer"
                    >
                        <span className="text-cycle-textMuted font-medium text-xs tracking-widest group-hover:text-cycle-textDark transition-colors">WHEEL RPM</span>
                        <motion.span className="text-2xl font-bold text-cycle-textDark group-hover:text-blue-500 transition-colors">{rpmDisplay}</motion.span>
                    </motion.div>

                    {/* Temp */}
                    <motion.div
                        variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                        whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 15 } }}
                        className="flex items-center justify-between border-b border-cycle-border/20 pb-2 pt-1 group cursor-pointer"
                    >
                        <span className="text-cycle-textMuted font-medium text-xs tracking-widest group-hover:text-cycle-textDark transition-colors">TEMP</span>
                        <motion.span className="text-2xl font-bold text-cycle-textDark group-hover:text-[#ef4444] transition-colors">{tempDisplay}</motion.span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Action Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 20 }}
                className="flex flex-col gap-2 mt-auto relative z-10 pt-4 pb-1"
            >
                <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: "#000", boxShadow: "0 10px 20px -5px rgba(0,0,0,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="w-full bg-[#181f2a] text-white py-3 px-4 text-center font-bold tracking-widest text-xs relative overflow-hidden group border border-transparent"
                >
                    <span className="relative z-10">ENGAGE LOCKDOWN</span>
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shimmer_1s_ease-in-out_infinite]" />
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(0,0,0,0.02)" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="w-full bg-transparent text-[#181f2a] border border-[#181f2a] py-2.5 px-4 text-center font-bold tracking-widest text-xs relative overflow-hidden group"
                >
                    <span className="relative z-10">RUN DIAGNOSTICS</span>
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#181f2a]/10 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shimmer_1s_ease-in-out_infinite]" />
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(16,185,129,0.05)", borderColor: "rgba(16,185,129,0.5)", color: "#10B981" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="w-full bg-transparent text-cycle-textMuted border border-cycle-border/40 py-2.5 px-4 text-center font-bold tracking-widest text-xs transition-colors relative overflow-hidden group"
                >
                    <span className="relative z-10 group-hover:text-cycle-accent">SETTINGS</span>
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cycle-accent/20 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shimmer_1s_ease-in-out_infinite]" />
                </motion.button>
            </motion.div>

        </motion.aside>
    );
};

export default Telemetry;

