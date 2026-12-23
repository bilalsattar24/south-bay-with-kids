import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The events API reads content/issues/*.json at request time.
  outputFileTracingIncludes: {
    "/api/v1/events": ["./content/issues/*.json"],
    "/directory": ["./data/directory/**/*"],
    "/directory/[category]": ["./data/directory/**/*"],
    "/directory/[category]/[business]": ["./data/directory/**/*"],
    "/issues/[slug]": ["./data/directory/**/*"],
    "/this-weekend": ["./data/directory/**/*"],
    "/guides": ["./data/directory/**/*"],
    "/guides/[slug]": ["./data/directory/**/*"],
  },
};

export default nextConfig;
