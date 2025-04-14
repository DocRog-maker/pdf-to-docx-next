/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ['@pdftron/pdfnet-node'],

    // You may want to increase the size of the body that can be passed to the server action. 
    experimental: {
        serverActions: {
            bodySizeLimit: '4mb',
        },
    },
};
export default nextConfig;
