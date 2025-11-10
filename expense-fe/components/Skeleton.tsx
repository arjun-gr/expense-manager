// components/PlaceholderPattern.tsx
export default function Skeleton({ className = "" }) {
  return (
    <div
      className={`rounded-lg border border-neutral-700 ${className}`}
      style={{
        backgroundImage:
           "repeating-linear-gradient(45deg, rgba(128,128,128,0.3) 0, rgba(128,128,128,0.3) 1px, transparent 1px, transparent 8px)",
      }}
    ></div>
  );
}
