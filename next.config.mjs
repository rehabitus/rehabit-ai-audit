/** @type {import('next').NextConfig} */
// This site is deprecated: the audit funnel now lives on rehabit.biz.
// Everything a visitor can land on redirects there. Left in place on purpose:
// /api (Stripe webhook), /admin, /success and /scorecard-results (links already
// emailed to people carry tokens that only this site can read).
const NEW_SITE = "https://rehabit.biz";
const SAME_PATH = ["scorecard", "fast", "sprint", "twin", "apply"];

const nextConfig = {
  async redirects() {
    return [
      ...SAME_PATH.map((p) => ({
        source: `/${p}`,
        destination: `${NEW_SITE}/${p}`,
        permanent: true,
      })),
      { source: "/sk/:path*", destination: `${NEW_SITE}/audit`, permanent: true },
      {
        source: "/:path(slides|cancel|score-thank-you|home-v1-backup)",
        destination: `${NEW_SITE}/audit`,
        permanent: true,
      },
      { source: "/", destination: `${NEW_SITE}/audit`, permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(self), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
