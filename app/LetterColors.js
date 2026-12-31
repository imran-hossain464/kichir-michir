"use client";

import { useEffect, useState } from "react";

// Trace the seams between touching letters on an 887 × 443.5 reference grid.
const letterMasks = [
  "M0 0H218L196 105Q190 140 193 151Q184 180 196 210L190 240H0Z", // H
  "M218 0H304L308 215L295 240H190L196 210Q184 180 193 151Q190 140 196 105Z", // a
  "M304 0H414L420 95Q436 145 417 190L406 257H295V240L308 215Z", // p
  "M414 0H525L530 90Q555 147 539 182L501 236L459 253H436L406 239L417 190Q436 145 420 95Z", // p
  "M525 0H887V230L600 269L553 260L501 236L539 182Q555 147 530 90Z", // y
  "M0 240H185L173 309Q156 350 171 405L180 444H0Z", // N
  "M185 240H247L258 300Q274 333 265 365L276 444H180L171 405Q156 350 173 309Z", // e
  "M247 260H395L418 300L411 444H276L265 365Q274 333 258 300Z", // w
  "M395 260L436 253H459L501 236L553 260L563 273Q506 329 520 393L527 444H411L418 300Z", // Y
  "M563 273H612L625 310Q634 336 617 365L629 444H527L520 393Q506 329 563 273Z", // e
  "M612 265H711L719 307L727 444H629L617 365Q634 336 625 310Z", // a
  "M711 262H789L799 290Q812 324 789 356V444H727L719 307Z", // r
  "M789 232H887V444H789V356Q812 324 799 290Z", // !
];

const palette = [210, 28, 275, 345, 82, 225, 45, 310, 200, 12, 255, 330, 240, 290];

export default function LetterColors({ src }) {
  const [hues, setHues] = useState(() => letterMasks.map((_, i) => palette[i % palette.length]));

  useEffect(() => {
    const pause = document.getElementById("pause-motion");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let previous = -1;

    function changeLetter() {
      let index = Math.floor(Math.random() * letterMasks.length);
      if (index === previous) index = (index + 1) % letterMasks.length;
      previous = index;
      // Keep the new color visibly different from the letter's current color.
      const roll = Math.random();
      setHues(current => {
        const choices = palette.filter(hue => {
          const distance = Math.abs(hue - current[index]);
          return distance >= 60 && distance <= 300;
        });
        const next = [...current];
        next[index] = choices[Math.floor(roll * choices.length)];
        return next;
      });
    }

    function syncMotion() {
      clearInterval(timer);
      if (!pause.checked && !reduced.matches) timer = setInterval(changeLetter, 500);
    }

    syncMotion();
    pause.addEventListener("change", syncMotion);
    reduced.addEventListener("change", syncMotion);
    return () => {
      clearInterval(timer);
      pause.removeEventListener("change", syncMotion);
      reduced.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <svg
      className="letter-colors"
      viewBox="0 0 887 443.5"
      aria-hidden="true"
      style={{ maskImage: `url("${src}")` }}
    >
      {letterMasks.map((path, index) => (
        <path key={path} d={path} fill={`hsl(${hues[index]} 95% 52%)`} />
      ))}
    </svg>
  );
}
