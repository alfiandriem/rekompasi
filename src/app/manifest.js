export default function manifest() {
  return {
    name: "rekoMPASI",
    short_name: "rekoMPASI",
    description: "Rekomendasi MPASI Sesuai Usia Bayi",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#059669",
    icons: [
      {
        src: "/images/icon-rekompasi.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/icon-rekompasi.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}