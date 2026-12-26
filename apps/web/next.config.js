//@ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Memoizes components automatically, so useMemo and useCallback are rarely needed.
  reactCompiler: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
};

module.exports = nextConfig;
