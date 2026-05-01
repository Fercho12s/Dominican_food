import { IoFastFoodOutline } from "react-icons/io5";

const RestaurantBanner = () => {
  // start=10s, end=6360s (1h46m), loop con playlist del mismo video
  const videoSrc =
    "https://www.youtube.com/embed/0Fs-4GiNxQ8?autoplay=1&mute=1&loop=1&playlist=0Fs-4GiNxQ8&start=10&end=6360&controls=0&rel=0&modestbranding=1&playsinline=1";

  return (
    <div className="relative rounded-2xl overflow-hidden mb-8 h-40">
      {/* Video de fondo */}
      <iframe
        src={videoSrc}
        allow="autoplay; encrypted-media"
        allowFullScreen={false}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full pointer-events-none"
        title="banner-video"
      />

      {/* Overlay degradado */}
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent" />

      {/* Contenido */}
      <div className="absolute inset-0 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-2xl">
            <IoFastFoodOutline className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-card">Dominican Food</h2>
            <p className="text-sm text-card/80">Fresco &amp; bueno</p>
          </div>
        </div>
        <div className="flex gap-6">
          {[
            { value: "24", label: "Total Item" },
            { value: "24", label: "Category" },
            { value: "24", label: "Outlate" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs text-card/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantBanner;
