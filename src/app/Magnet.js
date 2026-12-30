import { useEffect, useRef } from 'react';

const RADIUS = 40; // 커서가 이 거리(px) 안에 들어오면 끌려옴
const STRENGTH = 0.6;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// 커서 쪽으로 달라붙는 글자. left/right/up/down은 각 방향으로 움직이는 최대 거리(px)
export default function Magnet({
  children,
  left = 16,
  right = 16,
  up = 12,
  down = 12,
  className = '',
  ...props
}) {
  const boxRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const enabled = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    const reset = () => {
      if (innerRef.current) innerRef.current.style.transform = '';
    };

    const follow = (event) => {
      if (!enabled.matches || event.pointerType === 'touch') return reset();

      // 바깥 상자는 움직이지 않으므로 원래 자리를 기준으로 계산됨
      const box = boxRef.current.getBoundingClientRect();
      const distance = Math.hypot(
        Math.max(box.left - event.clientX, 0, event.clientX - box.right),
        Math.max(box.top - event.clientY, 0, event.clientY - box.bottom)
      );
      if (distance >= RADIUS) return reset();

      const pull = STRENGTH * (1 - distance / RADIUS);
      const x = (event.clientX - box.left - box.width / 2) * pull;
      const y = (event.clientY - box.top - box.height / 2) * pull;
      innerRef.current.style.transform = `translate(${clamp(x, -left, right)}px, ${clamp(y, -up, down)}px)`;
    };

    const root = document.documentElement;
    window.addEventListener('pointermove', follow);
    root.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', follow);
      root.removeEventListener('pointerleave', reset);
    };
  }, [left, right, up, down]);

  return (
    <span ref={boxRef} className={`inline-flex ${className}`} {...props}>
      <span
        ref={innerRef}
        className="transition-transform duration-300 ease-out"
      >
        {children}
      </span>
    </span>
  );
}
