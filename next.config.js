/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "preview.redd.it"
      },
      {
        protocol: "https",
        hostname: "mir-s3-cdn-cf.behance.net"
      },
      {
        protocol: "https",
        hostname: "www.vhv.rs"
      },
      {
        protocol: "https",
        hostname: "bonoxs.com"
      },
      {
        protocol: "https",
        hostname: "www.gsuplementos.com.br"
      },
      {
        protocol: "https",
        hostname: "cdn.discordapp.com"
      }
    ]
  }
};

module.exports = nextConfig;

