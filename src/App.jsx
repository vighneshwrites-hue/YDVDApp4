import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function App() {
  const FloatingEmojis = () => (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {[...Array(25)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", x: Math.random() * 100 + "%", opacity: 0 }}
          animate={{ y: "-10%", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
          className="absolute text-3xl"
        >
          {["💖", "💘", "🧸", "💕", "🌸"][i % 5]}
        </motion.span>
      ))}
    </div>
  );

  const [yesScale, setYesScale] = useState(1);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [answered, setAnswered] = useState(false);

  const handleNoHover = () => {
    const randX = Math.floor(Math.random() * 200 - 100);
    const randY = Math.floor(Math.random() * 200 - 100);
    setNoPos({ x: randX, y: randY });
    setYesScale((s) => Math.min(s + 0.1, 2.5));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-400 via-rose-400 to-fuchsia-500 p-4">
      <FloatingEmojis />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        className="backdrop-blur-xl bg-white/20 p-6 sm:p-10 rounded-3xl shadow-2xl text-center w-full max-w-md border border-white/30"
      >
        {!answered ? (
          <>
            <div className="text-5xl mb-2">🧸💖🧸</div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow mb-3">
              Yashashree 💕
            </h1>

            <p className="text-xl sm:text-2xl text-white mb-8">
              Will you be my Valentine? 💌
            </p>

            <div className="relative flex flex-col sm:flex-row justify-center gap-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                style={{ scale: yesScale }}
                onClick={() => {
                  confetti({
                    particleCount: 200,
                    spread: 100,
                    origin: { y: 0.6 },
                  });
                  setAnswered(true);
                }}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white text-lg rounded-2xl shadow-xl"
              >
                Yes 💕
              </motion.button>

              <motion.button
                animate={{ x: noPos.x, y: noPos.y }}
                onMouseEnter={handleNoHover}
                className="px-8 py-3 bg-white/30 text-white text-lg rounded-2xl shadow-lg"
              >
                No 🙈
              </motion.button>
            </div>
          </>
        ) : (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
            <div className="text-6xl mb-4">🧸💘🧸</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              Yay!!! 🎉💖
            </h2>
            <p className="text-xl sm:text-2xl text-white">
              See you on Valentine’s Day 😘❤️
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
