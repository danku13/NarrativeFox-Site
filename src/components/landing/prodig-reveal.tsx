"use client";

import { useEffect, useRef } from "react";

/*
  Появление блоков по скроллу: когда блок входит в вьюпорт, добавляется
  класс play и CSS проигрывает анимацию (точки календарей, узлы карты).
  При prefers-reduced-motion или без IntersectionObserver блоки остаются
  в статичном виде. Портировано из превью, этап 5 ревизии основателя.
*/

function useRevealClass<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("play");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

/* Обёртка сетки двух календарей демо-блока (div с классом cals). */
export function PdReveal({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const ref = useRevealClass<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* Обёртка карты пути (figure с классом map и описанием для скринридеров). */
export function PdRevealFigure({
  className,
  ariaLabel,
  children,
}: {
  className: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const ref = useRevealClass<HTMLElement>();
  return (
    <figure ref={ref} className={className} aria-label={ariaLabel}>
      {children}
    </figure>
  );
}
