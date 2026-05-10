import { useRef, useEffect, useState } from 'react';

export interface MouseState {
  x: number;  // raw px
  y: number;
  nx: number; // normalized -0.5 to 0.5
  ny: number;
}

export function useMouse(): MouseState {
  const [state, setState] = useState<MouseState>({ x: 0, y: 0, nx: 0, ny: 0 });
  const lerped = useRef({ x: 0, y: 0 });
  const raw    = useRef({ x: 0, y: 0 });
  const raf    = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      raw.current.x = e.clientX;
      raw.current.y = e.clientY;
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      const lx = lerped.current.x += (raw.current.x - lerped.current.x) * 0.07;
      const ly = lerped.current.y += (raw.current.y - lerped.current.y) * 0.07;
      setState({
        x: lx, y: ly,
        nx: lx / window.innerWidth  - 0.5,
        ny: ly / window.innerHeight - 0.5,
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return state;
}
