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
      // Links to the previous version of the site keep working.
      {source: '/work', destination: '/library', permanent: true},
      {source: '/work/community-operations', destination: '/library/the-mailing-list', permanent: true},
      {source: '/work/:slug', destination: '/library/:slug', permanent: true},
      {source: '/download/:slug', destination: '/library/:slug', permanent: true},
      {source: '/case', destination: '/library', permanent: true},
      {source: '/curbwyse-demo.html', destination: '/library/curbwyse', permanent: true},
      {source: '/resume.html', destination: '/resume', permanent: true},
      {source: '/index.html', destination: '/', permanent: true},
      // The two paths were renamed.
      {source: '/systems', destination: '/residential', permanent: true},
      {source: '/care', destination: '/gatherings', permanent: true},
    ]
  },
}

export default nextConfig
