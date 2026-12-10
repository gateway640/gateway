import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/services.php", destination: "/services", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/portfolio.php", destination: "/portfolio", permanent: true },
      { source: "/portfolio.html", destination: "/portfolio", permanent: true },
      { source: "/blog.php", destination: "/blog", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/privacy-policy.php", destination: "/privacy-policy", permanent: true },
      { source: "/terms-conditions.php", destination: "/terms-conditions", permanent: true },

      // Service PHP & HTML legacy routes
      { source: "/website-design.php", destination: "/services/website-design", permanent: true },
      { source: "/website-design.html", destination: "/services/website-design", permanent: true },
      { source: "/website-development.php", destination: "/services/website-development", permanent: true },
      { source: "/website-development.html", destination: "/services/website-development", permanent: true },
      { source: "/web-development.html", destination: "/services/website-development", permanent: true },
      { source: "/web-development.php", destination: "/services/website-development", permanent: true },
      { source: "/software-development.php", destination: "/services/software-development", permanent: true },
      { source: "/software-development.html", destination: "/services/software-development", permanent: true },
      { source: "/ecommerce-development.php", destination: "/services/ecommerce-development", permanent: true },
      { source: "/ecommerce-development.html", destination: "/services/ecommerce-development", permanent: true },
      { source: "/seo-services.php", destination: "/services/seo-services", permanent: true },
      { source: "/seo-services.html", destination: "/services/seo-services", permanent: true },
      { source: "/digital-marketing.php", destination: "/services/digital-marketing", permanent: true },
      { source: "/digital-marketing.html", destination: "/services/digital-marketing", permanent: true },
      { source: "/social-media-marketing.php", destination: "/services/social-media-marketing", permanent: true },
      { source: "/social-media-marketing.html", destination: "/services/social-media-marketing", permanent: true },
      { source: "/google-ads.php", destination: "/services/google-ads", permanent: true },
      { source: "/google-ads.html", destination: "/services/google-ads", permanent: true },
      { source: "/graphic-design.php", destination: "/services/graphic-design", permanent: true },
      { source: "/graphic-design.html", destination: "/services/graphic-design", permanent: true },
      { source: "/mobile-app-development.php", destination: "/services/mobile-app-development", permanent: true },
      { source: "/mobile-app-development.html", destination: "/services/mobile-app-development", permanent: true },
      { source: "/app-development.html", destination: "/services/mobile-app-development", permanent: true },
      { source: "/domain-hosting.php", destination: "/services/domain-hosting", permanent: true },
      { source: "/domain-hosting.html", destination: "/services/domain-hosting", permanent: true },
      { source: "/website-maintenance.php", destination: "/services/website-maintenance", permanent: true },
      { source: "/website-maintenance.html", destination: "/services/website-maintenance", permanent: true },

      // Industry PHP legacy routes
      { source: "/healthcare.php", destination: "/industries/healthcare", permanent: true },
      { source: "/real-estate.php", destination: "/industries/real-estate", permanent: true },
      { source: "/education.php", destination: "/industries/education", permanent: true },

      // Location PHP legacy routes
      { source: "/visakhapatnam.php", destination: "/locations/visakhapatnam", permanent: true },
      { source: "/vizag.php", destination: "/locations/visakhapatnam", permanent: true },
      { source: "/vizianagaram.php", destination: "/locations/vizianagaram", permanent: true },
      { source: "/srikakulam.php", destination: "/locations/srikakulam", permanent: true },
      { source: "/kakinada.php", destination: "/locations/kakinada", permanent: true },
      { source: "/rajahmundry.php", destination: "/locations/rajahmundry", permanent: true },
      { source: "/vijayawada.php", destination: "/locations/vijayawada", permanent: true },
      { source: "/hyderabad.php", destination: "/locations/hyderabad", permanent: true },
      { source: "/secunderabad.php", destination: "/locations/secunderabad", permanent: true },
    ];
  },
};

export default nextConfig;
