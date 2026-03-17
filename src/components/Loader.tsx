import { useEffect, useState } from 'react';
import { motion, animate, useMotionValue } from 'framer-motion';

export default function Loader({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);
    const progressValue = useMotionValue(0);
    // We will use the React state `progress` directly in the view because the `animate` function's `onUpdate`
    // callback applies the same eased value directly to state on every tick.

    useEffect(() => {
        // Create an animation that has anticipation (starts fast, slows down, then finishes)
        const controls = animate(progressValue, 100, {
            duration: 3.5, // slightly longer overall duration
            ease: [0.8, 0, 0.2, 1], // Slow start (anticipation), rushes through middle, then slow finish
            onUpdate: (latest) => {
                setProgress(Math.floor(latest));
            }
        });

        return () => controls.stop();
    }, [progressValue]);

    // Safety fallback: Once visual progress hits 100, wait a moment and trigger completion
    useEffect(() => {
        if (progress >= 100) {
            const timeout = setTimeout(() => {
                onComplete();
            }, 400);
            return () => clearTimeout(timeout);
        }
    }, [progress, onComplete]);

    return (
        <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cycle-bg overflow-hidden"
            exit={{
                opacity: 0,
                filter: 'blur(10px)',
                scale: 1.05,
                transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
            }}
        >
            {/* Background radial gradient for depth */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_60%)] pointer-events-none" />

            <div className="flex flex-col items-center gap-8 w-full max-w-sm px-8 z-10">

                {/* Brutalist Boot Sequence */}
                <div className="w-full flex flex-col items-center justify-center h-full gap-6">
                    <div className="text-6xl text-cycle-accent font-saira font-black tracking-tighter uppercase drop-shadow-[0_0_15px_rgba(16,185,129,0.4)] relative">
                        CYCLE_SEC<span className="text-cycle-textMuted/40">/OS</span>
                        {/* glitch overlay */}
                        <motion.div
                            className="absolute top-0 left-0 text-cycle-accent opacity-50 select-none clip-path-polygon"
                            animate={{
                                x: [-2, 2, -1, 3, 0],
                                y: [1, -1, 2, -2, 0],
                                filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)']
                            }}
                            transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
                        >
                            CYCLE_SEC<span className="text-cycle-textMuted/40">/OS</span>
                        </motion.div>
                    </div>

                    <div className="flex gap-2 w-full mt-4">
                        {[...Array(10)].map((_, i) => {
                            // Calculate how much this specific block should fill (0 to 1) based on total progress (0-100)
                            const blockStart = i * 10;
                            const blockEnd = (i + 1) * 10;
                            let blockFill = 0;

                            if (progress >= blockEnd) {
                                blockFill = 1;
                            } else if (progress > blockStart) {
                                blockFill = (progress - blockStart) / 10;
                            }

                            return (
                                <motion.div
                                    key={i}
                                    className="h-6 flex-1 bg-cycle-accent/20 border border-cycle-accent/40 origin-bottom"
                                    initial={{ opacity: 0.2, scaleY: 0.5 }}
                                    animate={{
                                        opacity: 0.2 + (blockFill * 0.8), // interpolate from 0.2 to 1.0
                                        scaleY: 0.5 + (blockFill * 0.5),  // interpolate from 0.5 to 1.0
                                        backgroundColor: blockFill > 0.9 ? '#10B981' : 'rgba(16,185,129,0.2)'
                                    }}
                                    transition={{ duration: 0.05 }} // Faster transition for smoother continuous flow
                                />
                            );
                        })}
                    </div>
                </div>


            </div>
        </motion.div>
    );
}
