import { motion } from "framer-motion";
import { clients, publications } from "../data/content";

interface BottomBarProps {
  imageCount: number;
}

const tickerItems = [
  ...clients.map((c) => `Client: ${c}`),
  ...publications.map((p) => `Published in ${p}`),
  "Brooklyn, New York",
  "studio@charlieengman.com",
  "@charlieengman",
  "Represented by MAP Ltd",
  "Move mouse to place images",
  "Click image to expand",
  "Double-click canvas to clear",
];

const tickerStr = tickerItems.join("   ·   ") + "   ·   " + tickerItems.join("   ·   ");

export default function BottomBar({ imageCount }: BottomBarProps) {
  return (
    <div className="bottom-bar">
      {/* Ticker */}
      <motion.div
        style={{ flex: 1, overflow: "hidden", marginRight: 24 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="ticker-wrap">
          <span className="ticker-content">{tickerStr}</span>
        </div>
      </motion.div>

      {/* Image count */}
      <motion.div
        className="img-counter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        {imageCount} images placed
      </motion.div>
    </div>
  );
}
