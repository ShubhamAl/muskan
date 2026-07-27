import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Muskan Beauty Parlour',
    short_name: 'Muskan',
    description: 'Luxury Beauty Salon & Bridal Makeup in Diva, Thane.',
    start_url: '/',
    display: 'standalone',
    background_color: '#121212',
    theme_color: '#C89B7B',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
