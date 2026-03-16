import { motion } from 'framer-motion';

const Timeline = () => {
    const events = [
        { id: 1, time: '08:15:02 AM', event: 'SYSTEM HEARTBEAT', details: 'PERIODIC CHECK-IN', status: 'NOMINAL', statusColor: 'text-cycle-accent' },
        { id: 2, time: '08:00:00 AM', event: 'DAILY CALIBRATION', details: 'GYRO_XY AUTO-LEVEL', status: 'SUCCESS', statusColor: 'text-cycle-accent' },
        { id: 3, time: '07:45:12 AM', event: 'GEOFENCE CHECK', details: 'STATIONARY CONFIRMED', status: 'SECURE', statusColor: 'text-cycle-accent' },
        { id: 4, time: '11:30:45 PM', event: 'POWER STATE', details: 'LOW POWER SLEEP', status: 'ACTIVE', statusColor: 'text-cycle-textDark' },
    ];

    return (
        <motion.section
            whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)", borderColor: "rgba(16,185,129,0.3)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-full glass-panel p-6 flex flex-col bg-white text-cycle-textDark border border-cycle-border flex-shrink-0"
        >

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                    <motion.span
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="text-cycle-accent text-[8px]"
                    >●</motion.span>
                    <h2 className="text-[10px] font-bold text-cycle-textMuted tracking-widest">ACTIVITY TIMELINE</h2>
                </div>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-cycle-accent/50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cycle-accent/30"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cycle-accent/10"></div>
                </div>
            </div>

            <div className="w-full">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-cycle-textMuted text-[9px] tracking-widest border-b border-cycle-border/60">
                            <th className="pb-2 font-semibold w-32">TIME</th>
                            <th className="pb-2 font-semibold w-48">EVENT TYPE</th>
                            <th className="pb-2 font-semibold">DETAILS</th>
                            <th className="pb-2 font-semibold text-right">STATUS</th>
                        </tr>
                    </thead>
                    <motion.tbody
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.1, delayChildren: 0.6 }
                            }
                        }}
                        className="text-xs"
                    >
                        {events.map((item) => (
                            <motion.tr
                                variants={{
                                    hidden: { opacity: 0, x: -20, filter: 'blur(4px)' },
                                    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { type: "spring", stiffness: 100 } }
                                }}
                                whileHover={{
                                    backgroundColor: "rgba(16,185,129,0.05)",
                                    x: 8,
                                    transition: { type: "spring", stiffness: 300, damping: 20 }
                                }}
                                key={item.id}
                                className="border-b border-cycle-border/20 last:border-0 cursor-pointer"
                            >
                                <td className="py-2.5 text-cycle-textMuted font-mono text-[10px]">{item.time}</td>
                                <td className="py-2.5 font-bold tracking-wider text-[10px] flex items-center gap-1.5 mt-1"><span className="text-[6px] text-cycle-accent pointer-events-none">●</span> {item.event}</td>
                                <td className="py-2.5 text-cycle-textMuted text-[10px] tracking-wider">{item.details}</td>
                                <td className={`py-2.5 text-right font-bold tracking-widest text-[10px] ${item.statusColor}`}>
                                    {item.status}
                                </td>
                            </motion.tr>
                        ))}
                    </motion.tbody>
                </table>
            </div>
        </motion.section>
    );
};

export default Timeline;

