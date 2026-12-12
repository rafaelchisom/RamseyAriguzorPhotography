import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

/** Image that fades in smoothly once loaded. */
export default function Img({ className, alt, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, [rest.src]);

  return (
    <img
      ref={ref}
      alt={alt ?? ''}
      loading="lazy"
      decoding="async"
      className={`img-fade${loaded ? ' loaded' : ''}${className ? ` ${className}` : ''}`}
      onLoad={() => setLoaded(true)}
      {...rest}
    />
  );
}
