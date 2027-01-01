'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import s from './CourseFilm.module.css';

export default function SketchPlayer({ children, en, label }: { children: ReactNode; en: boolean; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!media.matches);
    update();
    media.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(box.current!);
    return () => { observer.disconnect(); media.removeEventListener('change', update); };
  }, []);
  const action = playing ? (en ? 'Pause animation' : 'Animation pausieren') : (en ? 'Play animation' : 'Animation abspielen');
  return <div ref={box} className={s.film} data-playing={!!playing && visible} data-started={playing !== null}>
    <svg viewBox="0 0 480 156" role="img" aria-label={label}>{children}</svg>
    {playing !== null && <button type="button" aria-label={action} title={action} onClick={() => setPlaying(!playing)}>
      {playing ? <Pause size={17}/> : <Play size={17}/>}
    </button>}
  </div>;
}
