import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import './Typewriter.css';

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;

/** Hiệu ứng gõ chữ xoay vòng qua danh sách `words`. Tôn trọng prefers-reduced-motion. */
export default function Typewriter({ words }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const word = words[index % words.length];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && text === word) delay = HOLD_MS;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduceMotion]);

  if (reduceMotion) return <span>{words[0]}</span>;

  return (
    <span className="typewriter">
      <span className="visually-hidden">{words.join(', ')}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typewriter__caret" aria-hidden="true" />
    </span>
  );
}
