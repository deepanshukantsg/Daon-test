/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // To render images on next app, you must add the allowed image domains here
    domains: ['cdn2.thecatapi.com', 'avatars.githubusercontent.com', 'cdn.sanity.io'],
  },
};

module.exports = nextConfig;
