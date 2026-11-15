import { useEffect, useState } from "react";

const groups = [
  { title: ["Sekolah", "Impian"], subtitle: "Kebaikan Bagi Seluruh Alam" },
  { title: ["Real life", "Experience"], subtitle: "Within Community" },
];


const HEADER_COLORS = ["text-custom-jingga-SAI-500", "text-custom-hijau-SAI-500"];

export function RotatingGroups() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (index !== groups.length) return;
    const id = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, 700);
    return () => clearTimeout(id);
  }, [index]);

  return (
    <div className="h-[13.33cqw] overflow-hidden select-none">
      <div
        className={animate ? "transition-transform duration-700 ease-in-out" : ""}
        style={{ transform: `translateY(-${(index / (groups.length + 1)) * 100}%)` }}
      >
        {[...groups, groups[0]].map((group, i) => (
          <div
            key={i}
            className="flex h-[13.33cqw] flex-col items-center justify-center gap-[0.56cqw] text-center font-triplex"
          >
            <h2 className="text-[8.89cqw] font-bold uppercase leading-none">
              {group.title.map((word, j) => (
                <span key={word} className={`${HEADER_COLORS[j]} mr-[1.11cqw]`}>
                  {word}
                </span>
              ))}
            </h2>
            <p className="max-w-[90cqw] text-[2.5cqw] font-light tracking-[0.3em] text-white">
              {group.subtitle}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
