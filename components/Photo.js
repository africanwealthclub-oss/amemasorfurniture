// Real stock photo with honest "Sample photo" tag — never presented as their work.
// Images are served from /img/<name>.jpg (cached) instead of inline base64.
export default function Photo({ name, alt, className = '', style }) {
  return (
    <div className={`photo ${className}`} style={style}>
      <img src={`/img/${name}.jpg`} alt={alt} loading="lazy" decoding="async" />
      <span className="sample-tag">Sample photo</span>
    </div>
  );
}
