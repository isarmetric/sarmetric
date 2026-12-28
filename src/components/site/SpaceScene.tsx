import heroHome from "@/assets/hero-home.jpg";

export function SpaceScene() {
  return (
    <>
      <div className="absolute inset-0 starfield" aria-hidden="true" />
      <img
        src={heroHome}
        alt=""
        className="absolute inset-0 h-full w-full object-cover earth-drift"
        loading="eager"
      />
      <div className="absolute inset-0 space-glow" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="satellite" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/55 to-background" />
    </>
  );
}
