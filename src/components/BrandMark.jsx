export default function BrandMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="brand-mark">
      <rect width="64" height="64" rx="16" fill="var(--acc)" />
      <path d="M18 40h28M21 40a11 11 0 0 1 22 0M32 26v-3" fill="none" stroke="#FBF7F4" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
