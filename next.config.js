/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    api: {
    bodyParser: false // we use multer/next-connect for multipart
    }
    };
    
    
    module.exports = nextConfig;