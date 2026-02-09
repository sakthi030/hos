import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart } from 'lucide-react';

const SplashScreen = ({ onComplete }) => {
    const [stage, setStage] = useState('enter'); // enter, reveal, exit

    useEffect(() => {
        // Stage progression
        const revealTimer = setTimeout(() => setStage('reveal'), 500);
        const exitTimer = setTimeout(() => setStage('exit'), 2500);
        const completeTimer = setTimeout(() => onComplete(), 3000);

        return () => {
            clearTimeout(revealTimer);
            clearTimeout(exitTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {stage !== 'complete' && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="splash-screen"
                >
                    {/* Animated Background Gradient */}
                    <motion.div
                        className="gradient-bg"
                        animate={{
                            background: [
                                'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                            ]
                        }}
                        transition={{ duration: 2.5, ease: 'easeInOut' }}
                    />

                    {/* Floating Particles */}
                    {[...Array(12)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="particle"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: window.innerHeight + 50,
                                opacity: 0
                            }}
                            animate={{
                                y: -100,
                                opacity: [0, 0.6, 0],
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                delay: Math.random() * 1,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                            style={{
                                left: `${Math.random() * 100}%`,
                            }}
                        />
                    ))}

                    {/* Main Content */}
                    <div className="splash-content">
                        {/* Pulse Icon */}
                        <motion.div
                            className="icon-wrapper"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{
                                scale: stage === 'exit' ? 0 : 1,
                                rotate: stage === 'exit' ? 180 : 0
                            }}
                            transition={{
                                type: 'spring',
                                stiffness: 200,
                                damping: 15,
                                delay: 0.2
                            }}
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: 'easeInOut'
                                }}
                            >
                                <Activity size={60} strokeWidth={2.5} />
                            </motion.div>

                            {/* Pulse Rings */}
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    className="pulse-ring"
                                    animate={{
                                        scale: [1, 2.5],
                                        opacity: [0.5, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        delay: i * 0.4,
                                        repeat: Infinity,
                                        ease: 'easeOut'
                                    }}
                                />
                            ))}
                        </motion.div>

                        {/* App Name Animation */}
                        <motion.div className="app-name-container">
                            {/* "Health" Part */}
                            <motion.div
                                className="app-name-part"
                                initial={{ x: -100, opacity: 0 }}
                                animate={{
                                    x: stage === 'exit' ? -100 : 0,
                                    opacity: stage === 'exit' ? 0 : 1
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 100,
                                    damping: 10,
                                    delay: 0.5
                                }}
                            >
                                <span className="health-text">Health</span>
                            </motion.div>

                            {/* Heart Icon in Middle */}
                            <motion.div
                                className="heart-icon"
                                initial={{ scale: 0, rotate: 0 }}
                                animate={{
                                    scale: stage === 'exit' ? 0 : 1,
                                    rotate: stage === 'exit' ? 360 : 0
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 200,
                                    damping: 12,
                                    delay: 0.8
                                }}
                            >
                                <motion.div
                                    animate={{
                                        scale: [1, 1.3, 1],
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                        ease: 'easeInOut'
                                    }}
                                >
                                    <Heart size={32} fill="currentColor" />
                                </motion.div>
                            </motion.div>

                            {/* "Hub" Part */}
                            <motion.div
                                className="app-name-part"
                                initial={{ x: 100, opacity: 0 }}
                                animate={{
                                    x: stage === 'exit' ? 100 : 0,
                                    opacity: stage === 'exit' ? 0 : 1
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 100,
                                    damping: 10,
                                    delay: 0.5
                                }}
                            >
                                <span className="hub-text">Hub</span>
                            </motion.div>
                        </motion.div>

                        {/* Tagline */}
                        <motion.p
                            className="tagline"
                            initial={{ y: 20, opacity: 0 }}
                            animate={{
                                y: stage === 'exit' ? 20 : 0,
                                opacity: stage === 'exit' ? 0 : [0, 1, 1]
                            }}
                            transition={{ delay: 1.2, duration: 0.8 }}
                        >
                            Your Healthcare, Simplified
                        </motion.p>

                        {/* Loading Bar */}
                        <motion.div className="loading-bar-container">
                            <motion.div
                                className="loading-bar"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: stage === 'exit' ? 1 : [0, 0.3, 0.7, 1] }}
                                transition={{ duration: 2.5, ease: 'easeInOut' }}
                            />
                        </motion.div>
                    </div>

                    <style jsx>{`
            .splash-screen {
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              width: 100vw;
              height: 100vh;
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 9999;
              overflow: hidden;
            }

            .gradient-bg {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              width: 100%;
              height: 100%;
            }

            .particle {
              position: absolute;
              width: 8px;
              height: 8px;
              background: rgba(255, 255, 255, 0.6);
              border-radius: 50%;
              pointer-events: none;
              box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
            }

            .splash-content {
              position: relative;
              z-index: 10;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 32px;
              padding: 40px;
            }

            .icon-wrapper {
              position: relative;
              width: 120px;
              height: 120px;
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              background: rgba(255, 255, 255, 0.15);
              border-radius: 30px;
              backdrop-filter: blur(10px);
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            }

            .pulse-ring {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 120px;
              height: 120px;
              border: 3px solid rgba(255, 255, 255, 0.8);
              border-radius: 30px;
              pointer-events: none;
            }

            .app-name-container {
              display: flex;
              align-items: center;
              gap: 12px;
            }

            .app-name-part {
              font-size: 48px;
              font-weight: 900;
              color: white;
              text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
              letter-spacing: -1px;
            }

            .health-text {
              background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }

            .hub-text {
              background: linear-gradient(135deg, #ffffff 0%, #fef3c7 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }

            .heart-icon {
              color: #fca5a5;
              filter: drop-shadow(0 4px 12px rgba(252, 165, 165, 0.6));
            }

            .tagline {
              font-size: 16px;
              font-weight: 600;
              color: rgba(255, 255, 255, 0.95);
              letter-spacing: 1px;
              text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            }

            .loading-bar-container {
              width: 200px;
              height: 4px;
              background: rgba(255, 255, 255, 0.3);
              border-radius: 10px;
              overflow: hidden;
            }

            .loading-bar {
              height: 100%;
              background: white;
              border-radius: 10px;
              transform-origin: left;
              box-shadow: 0 0 20px rgba(255, 255, 255, 0.8);
            }

            @media (max-width: 768px) {
              .app-name-part {
                font-size: 36px;
              }

              .icon-wrapper {
                width: 100px;
                height: 100px;
              }

              .pulse-ring {
                width: 100px;
                height: 100px;
              }

              .tagline {
                font-size: 14px;
              }
            }
          `}</style>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SplashScreen;
