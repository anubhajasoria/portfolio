/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // The old /work page is now the Selected projects section of the Resume page. Old links still land there.
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www\\.anubhajasoria\\.com" }], destination: "https://anubhajasoria.com/:path*", permanent: true },
      { source: "/haveli", destination: "/", permanent: true },
      { source: "/work", destination: "/resume#projects", permanent: true },
    ];
  },
  // Font files never change under the same name (the version is in the name, see app/fonts.css),
  // so browsers may keep them for a year without asking again.
  async headers() {
    return [{ source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
};

export default nextConfig;
