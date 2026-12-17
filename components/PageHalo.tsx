// The soft foil light at the top of every page that isn't the homepage.
export default function PageHalo() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70vh]"
      style={{
        background:
          "radial-gradient(45% 60% at 15% 0%, rgba(255,139,209,0.18), transparent 70%), radial-gradient(40% 55% at 85% 5%, rgba(125,227,244,0.14), transparent 70%), radial-gradient(35% 40% at 55% 0%, rgba(255,217,138,0.08), transparent 70%)",
      }}
    />
  );
}
