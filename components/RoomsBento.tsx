"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ROOMS = [
  {
    name: "Living Room",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
    gridColumn: "1 / 3",
    gridRow: "1 / 3",
  },
  {
    name: "Kitchen",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900",
    gridColumn: "3 / 5",
    gridRow: "1 / 2",
  },
  {
    name: "Home Office",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=900",
    gridColumn: "3 / 4",
    gridRow: "2 / 3",
  },
  {
    name: "Bedroom",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900",
    gridColumn: "4 / 5",
    gridRow: "2 / 3",
  },
  {
    name: "Outdoor",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
    gridColumn: "1 / 2",
    gridRow: "3 / 4",
  },
  {
    name: "Theater",
    image: "https://images.unsplash.com/photo-1524055988636-436cfa46e59e?w=900",
    gridColumn: "2 / 5",
    gridRow: "3 / 4",
  },
];

export default function RoomsBento() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="rooms"
      className="py-32"
      style={{ backgroundColor: "var(--color-cream)" }}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="mb-16">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-brown)" }}
          >
            Every Space
          </p>
          <h2
            className="font-black"
            style={{
              fontSize: "clamp(3rem, 6vw, 6rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: "var(--color-ink)",
            }}
          >
            ROOM BY ROOM.
            <br />
            PERFECT.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "280px 240px 260px",
            gap: "12px",
          }}
        >
          {ROOMS.map((room, i) => (
            <motion.div
              key={room.name}
              className="relative overflow-hidden rounded-2xl cursor-pointer"
              style={{
                gridColumn: room.gridColumn,
                gridRow: room.gridRow,
              }}
              data-cursor
              animate={{
                opacity: hoveredIdx !== null && hoveredIdx !== i ? 0.7 : 1,
                scale: hoveredIdx === i ? 1.015 : 1,
                boxShadow:
                  hoveredIdx === i
                    ? "0 24px 60px rgba(45,101,164,0.28)"
                    : "0 4px 20px rgba(45,101,164,0.08)",
              }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              onHoverStart={() => setHoveredIdx(i)}
              onHoverEnd={() => setHoveredIdx(null)}
            >
              <Image
                src={room.image}
                alt={room.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />

              {/* Duotone overlay clears on hover */}
              <motion.div
                className="absolute inset-0"
                animate={{ opacity: hoveredIdx === i ? 0 : 1 }}
                transition={{ duration: 0.5 }}
                style={{
                  background:
                    "linear-gradient(160deg, rgba(27,63,107,0.65) 0%, rgba(45,101,164,0.35) 100%)",
                  mixBlendMode: "multiply",
                }}
              />

              {/* Room label */}
              <div className="absolute inset-0 flex items-end">
                <div
                  className="w-full px-6 pb-6 pt-20"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(139,94,60,0.82) 0%, transparent 100%)",
                  }}
                >
                  <motion.p
                    className="text-white font-black uppercase"
                    style={{
                      fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
                      fontWeight: 900,
                      letterSpacing: "-0.02em",
                    }}
                    animate={{
                      y: hoveredIdx === i ? 0 : 6,
                      opacity: hoveredIdx === i ? 1 : 0.88,
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    {room.name}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
