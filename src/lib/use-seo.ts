import { useEffect } from 'react';

/** Update document title and meta description for SEO */
export function useSEO(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | GeoConvert — Coordinate Transformation`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
