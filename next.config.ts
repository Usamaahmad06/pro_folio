import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/Usama_Ahmad_CV.docx",
        headers: [
          {
            key: "Content-Type",
            value:
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          },
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Usama_Ahmad_CV.docx"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
