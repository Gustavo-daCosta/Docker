/** @type {import('next').NextConfig} */
const nextConfig = {
  // Habilita a saída standalone para Docker
  output: 'standalone',
  
  // Otimizações para produção
  compress: true,
  
  // Configurações de imagem otimizadas
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig