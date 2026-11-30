import type {NextConfig} from 'next'

const MAIN = 'https://hosannaunom.com'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Other addresses for the site all go to the main one, keeping the path.
      ...['www.hosannaunom.com', 'hsunom.com', 'www.hsunom.com'].map((host) => ({
        source: '/:path*',
        has: [{type: 'host' as const, value: host}],
        destination: `${MAIN}/:path*`,
        permanent: true,
      })),
      // Links to earlier versions of the site keep working.
      {source: '/work', destination: '/journal', permanent: true},
      {source: '/work/community-operations', destination: '/journal/the-mailing-list', permanent: true},
      {source: '/work/:slug', destination: '/journal/:slug', permanent: true},
      {source: '/download/:slug', destination: '/library/:slug', permanent: true},
      {source: '/case', destination: '/journal', permanent: true},
      {source: '/curbwyse-demo.html', destination: '/shop/curbwyse', permanent: true},
      {source: '/resume.html', destination: '/resume', permanent: true},
      {source: '/index.html', destination: '/', permanent: true},
      {source: '/library', destination: '/journal', permanent: false},
      {source: '/case-studies', destination: '/journal', permanent: false},
      {source: '/videos', destination: '/journal', permanent: false},
      {source: '/systems', destination: '/teams', permanent: false},
      {source: '/care', destination: '/shop', permanent: false},
      {source: '/tools', destination: '/shop', permanent: false},
      {source: '/templates', destination: '/shop', permanent: false},
      {source: '/saved', destination: '/', permanent: false},
    ]
  },
}

export default nextConfig
