"use client";

import { useState } from "react";
import FsLightbox from "fslightbox-react";

export default function Gallery({ data }: any) {
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  // Extract URLs and filter out any empties
  const imageUrls =
    data
      ?.flatMap((item: any) => item.images)
      .map((img: any) => img.url)
      .filter(Boolean) || [];

  function openLightboxOnSlide(number: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: number,
    });
  }

  return (
    <>
      {imageUrls.map((src: string, i: number) => (
        <img
          key={i}
          src={src}
          alt={`Gallery image ${i}`}
          className="cursor-pointer rounded hover:opacity-80 transition-opacity"
          onClick={() => openLightboxOnSlide(i + 1)}
        />
      ))}

      <FsLightbox
        toggler={lightboxController.toggler}
        sources={imageUrls}
        slide={lightboxController.slide}
        // Force detection if URLs are weird
        type="image"
      />
    </>
  );
}
