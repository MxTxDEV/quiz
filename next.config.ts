import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // área do aluno estática (public/acesso/<pasta>/index.html) acessível pela URL da pasta
  async rewrites() {
    return [
      { source: "/acesso/:dir", destination: "/acesso/:dir/index.html" },
      // página de vendas estática do kit Traço & Conta (public/traco-e-conta/index.html)
      { source: "/traco-e-conta", destination: "/traco-e-conta/index.html" },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // material pago: nunca indexar em buscadores (vale também para os PDFs)
      { source: "/acesso/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] },
    ];
  },
};

export default nextConfig;
