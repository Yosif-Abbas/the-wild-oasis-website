/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vxbdfptuyfpikemovsxb.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/cabin-images/**",
      },
    ],
  },
  // output: "export",
};

// https://vxbdfptuyfpikemovsxb.supabase.co/storage/v1/object/public/cabin-images/0.4006286356544744-cabin-008.jpg

export default nextConfig;
