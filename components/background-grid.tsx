export default function BackgroundGrid() {
  return (
    <>
      <div className="grid-bg" />
      <div className="noise" />

      <div className="absolute top-[-120px] left-[-120px] h-[320px] w-[320px] glow-orb glow-cyan animate-pulseGlow" />

      <div className="absolute right-[-120px] top-[30%] h-[260px] w-[260px] glow-orb glow-purple animate-pulseGlow" />
    </>
  );
}