"use client";
import img1 from "../../public/asset/img/carousel-imgs/inklusi-keuangan.jpg";
import img2 from "../../public/asset/img/carousel-imgs/Pengumuman.jpg";
import img3 from "../../public/asset/img/carousel-imgs/pacific.jpg";
import img4 from "../../public/asset/img/carousel-imgs/slide15.jpg";
import img5 from "../../public/asset/img/carousel-imgs/piagam2.jpg";
import img6 from "../../public/asset/img/carousel-imgs/live copy.jpg";
import { useEffect, useState } from "react";

export default function ImageCarousel() {
  const imgSrcArr = [
    img1.src,
    img2.src,
    img3.src,
    img4.src,
    img5.src,
    img6.src,
  ];
  const [idx, setIDX] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIDX((prev) => (prev + 1) % imgSrcArr.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [imgSrcArr.length]);

  return (
    <div className="relative h-105 w-full overflow-hidden bg-gray-100">
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {imgSrcArr.map((src, i) => (
          <div
            key={i}
            className="h-full w-full shrink-0 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex justify-between items-center px-8">
        <button
          className="btn btn-circle bg-red-700 border-none hover:bg-red-800"
          onClick={() =>
            setIDX((prev) => (prev - 1 + imgSrcArr.length) % imgSrcArr.length)
          }
        >
          ❮
        </button>
        <button
          className="btn btn-circle bg-red-700 border-none hover:bg-red-800"
          onClick={() => setIDX((prev) => (prev + 1) % imgSrcArr.length)}
        >
          ❯
        </button>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {imgSrcArr.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-all ${idx === i ? "bg-red-800 w-4" : "bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}
