import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  className?: string;
  speed?: number;
}

export default function Marquee({ items, className = "", speed = 20 }: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* Duplicate items for seamless loop */}
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
