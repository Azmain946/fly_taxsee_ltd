import { useState } from 'react';

export default function Img({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-navy via-[#1e3a5f] to-sky ${className}`} />;
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}
