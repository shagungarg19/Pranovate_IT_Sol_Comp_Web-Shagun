"use client";
import { useState, useEffect } from "react";

const images = [
  "/images/ai.jpg",
  "/images/datascience.jpg",
  "/images/ml.jpg",
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg border border-white/20">
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, index) => (
          <img key={index} src={src} alt="slide" className="w-full object-cover h-[400px]" />
        ))}
      </div>
    </div>
  );
}
