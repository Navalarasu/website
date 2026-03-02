import { useEffect, useRef } from 'react';

export default function Cursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const glowRef = useRef(null);
    const mp = useRef({ x: 0, y: 0 });
    const rp = useRef({ x: 0, y: 0 });
    const raf = useRef(null);

    useEffect(() => {
        const move = (e) => {
            mp.current = { x: e.clientX, y: e.clientY };
            if (dotRef.current) { dotRef.current.style.left = e.clientX + 'px'; dotRef.current.style.top = e.clientY + 'px'; }
            if (glowRef.current) { glowRef.current.style.left = e.clientX + 'px'; glowRef.current.style.top = e.clientY + 'px'; }
        };
        const loop = () => {
            rp.current.x += (mp.current.x - rp.current.x) * 0.12;
            rp.current.y += (mp.current.y - rp.current.y) * 0.12;
            if (ringRef.current) { ringRef.current.style.left = rp.current.x + 'px'; ringRef.current.style.top = rp.current.y + 'px'; }
            raf.current = requestAnimationFrame(loop);
        };
        const down = () => { dotRef.current?.classList.add('click'); ringRef.current?.classList.add('click'); };
        const up = () => { dotRef.current?.classList.remove('click'); ringRef.current?.classList.remove('click'); };

        window.addEventListener('mousemove', move);
        window.addEventListener('mousedown', down);
        window.addEventListener('mouseup', up);
        raf.current = requestAnimationFrame(loop);
        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mousedown', down);
            window.removeEventListener('mouseup', up);
            cancelAnimationFrame(raf.current);
        };
    }, []);

    return (
        <>
            <div ref={dotRef} className="c-dot" />
            <div ref={ringRef} className="c-ring" />
            <div ref={glowRef} className="mouse-glow" />
        </>
    );
}
