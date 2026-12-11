export default function CursorGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(197, 165, 114, 0.08), transparent 70%)',
      }}
    />
  );
}
