import { useState } from "react";

export default function ImageGridItem({ item }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="grid-item flex flex-col items-center cursor-pointer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative w-full aspect-[150/225] overflow-hidden rounded-md">
        <img
          src={item.url}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300"
        />

        {/* WHITE GLOSSY HOVER EFFECT */}
        <div
          className={`
            absolute inset-0 
            bg-white 
            transition-opacity duration-300
            ${hover ? "opacity-40" : "opacity-0"}
          `}
        />
      </div>

      <div className="mt-2 text-xs font-medium tracking-wide text-gray-600">
        {item.name} — {item.code}
      </div>
    </div>
  );
}
