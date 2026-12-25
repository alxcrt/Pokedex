import { useEffect } from 'react';

const SITE = 'https://pokedex.alexcretu.com';

/** Every address gets the same index.html, so the title and canonical address are set here. */
export default function usePageHead(title, path) {
  useEffect(() => {
    if (title) document.title = title;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.append(link);
    }
    link.href = `${SITE}${path}`;
  }, [title, path]);
}
