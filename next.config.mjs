/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // The old /work page is now the Selected projects section of the Resume page. Old links still land there.
  async redirects() {
    return [{ source: "/work", destination: "/#projects", permanent: true }];
  },
};

export default nextConfig;
