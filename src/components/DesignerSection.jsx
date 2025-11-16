import React from "react";
import ImageGridItem from "./ImageGridItem";

export default function DesignerSection({ name, effect, images = [] }) {
  console.log(`🔍 DEBUG — Section "${name}" images:`, images);

  const safeImages = images.filter(Boolean);

  if (safeImages.length === 0) {
    console.warn(`⚠️ WARNING — "${name}" has 0 valid images`);
  }

  return (
    <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 mt-12 mb-20">
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-4xl sm:text-6xl lg:text-8xl font-extrabold uppercase tracking-tighter">
          {name}
        </h2>
        <div className="text-sm font-light text-gray-500 flex items-center space-x-2">
          <span className="hidden sm:block">{effect}</span>
          <span className="h-2 w-2 bg-black rounded-full block"></span>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-4 sm:grid-cols-8">
        {safeImages.map((item) => (
          <ImageGridItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
