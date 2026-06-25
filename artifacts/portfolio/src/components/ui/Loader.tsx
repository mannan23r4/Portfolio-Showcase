import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  "Initializing portfolio...",
  "Loading projects...",
  "Compiling skills...",
  "Ready.",
];

export function Loader({ onDone }: { onDone: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [progress,  setProgress]  = useState(0);
  const [leaving,   setLeaving]   = useState(false);

  useEffect(() => {
    const totalDuration = 2000;
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(progressInterval); return 100; }
        return p + 1.5;
      });
    }, totalDuration / 100);

    const lineTimers = LINES.map((_, i) =>
      setTimeout(() => setLineIndex(i), (i / LINES.length) * totalDuration)
    );

    const leaveTimer = setTimeout(() => {
      setLeaving(true);
      setTimeout(onDone, 700);
    }, totalDuration + 200);

    return () => {
      clearInterval(progressInterval);
      lineTimers.forEach(clearTimeout);
      clearTimeout(leaveTimer);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
          style={{ fontFamily: "Menlo, monospace" }}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[150px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-10 w-full max-w-sm px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 180 }}
              className="text-center"
            >
              <div className="text-5xl font-bold font-display tracking-tight text-foreground">
                AM<span className="text-primary">.</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">
                Abdul Mannan
              </div>
            </motion.div>

            <div className="w-full space-y-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground h-5">
                <span className="text-primary">▶</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={lineIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className={lineIndex === LINES.length - 1 ? "text-primary" : ""}
                  >
                    {LINES[lineIndex]}
                  </motion.span>
                </AnimatePresence>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="text-primary"
                >
                  _
                </motion.span>
              </div>

              <div className="w-full h-0.5 bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-indigo-400 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>

              <div className="flex justify-between text-[10px] text-muted-foreground/60">
                <span>Full Stack Developer</span>
                <span>{Math.min(Math.round(progress), 100)}%</span>
              </div>
            </div>

            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-primary/40"
                  animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
