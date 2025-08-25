// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

import type { NextConfig } from "next";
import { NextConfig as NextConfigWithWebpack } from "next";

const nextConfig: NextConfigWithWebpack = {
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      timers: require.resolve("timers-browserify"),
    };

    return config;
  },
};

export default nextConfig;
