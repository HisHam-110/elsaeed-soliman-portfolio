import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  triggerOnScroll?: boolean;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  as: Tag = 'h2',
  delay = 0,
  triggerOnScroll = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = el.querySelectorAll('.split-word-inner');
    if (reduced || words.length === 0) return;

    const ctx = gsap.context(() => {
      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.045,
        delay,
        ease: 'power4.out',
      };

      if (triggerOnScroll) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(words, { yPercent: 115, opacity: 0 }, animConfig);
    }, el);

    return () => ctx.revert();
  }, [text, delay, triggerOnScroll]);

  const wordList = text.trim().split(/\s+/);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
    >
      {wordList.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            marginInlineEnd: idx < wordList.length - 1 ? '0.28em' : undefined,
          }}
          className="inline-block overflow-hidden align-bottom pb-[0.1em]"
        >
          <span className="split-word-inner inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
};
