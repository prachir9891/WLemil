const backendOrigin = process.env.BACKEND_ORIGIN;
if (!backendOrigin) throw new Error('Set BACKEND_ORIGIN to the HTTPS origin of the deployed Backend.');
const backend = new URL(backendOrigin);
if (backend.protocol !== 'https:' || backend.href !== `${backend.origin}/`) {
  throw new Error('BACKEND_ORIGIN must be an HTTPS origin, such as https://api.example.com.');
}

export const config = {
  framework: 'vite',
  installCommand: 'npm ci',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  rewrites: [
    { source: '/api/:path*', destination: `${backend.origin}/api/:path*` },
    { source: '/uploads/:path*', destination: `${backend.origin}/uploads/:path*` },
    { source: '/(.*)', destination: '/index.html' },
  ],
};
