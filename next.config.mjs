const origin = (process.env.API_ORIGIN || 'http://localhost:4000').replace(/\/$/, '');
export default {
  async rewrites() {
    return [{ source: '/api/:path*', destination: origin + '/api/:path*' }];
  },
};
