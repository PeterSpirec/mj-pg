import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default withNextIntl(nextConfig);
