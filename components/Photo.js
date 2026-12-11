import { PHOTOS } from '@/lib/photos';

// Real stock photo with honest "Sample photo" tag — never presented as their work.
export default function Photo({ name, alt, className = '', style }) {
  return (
    <div className={`photo ${className}`} style={style}>
      <img src={PHOTOS[name]} alt={alt} loading="lazy" />
      <span className="sample-tag">Sample photo</span>
    </div>
  );
}
