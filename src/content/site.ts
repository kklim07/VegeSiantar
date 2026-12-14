export type PhotoReference = {
  id: string;
  src?: string;
  alt: string;
  label: string;
};

export type Offer = {
  id: 'prasmanan' | 'katering' | 'kemitraan';
  title: string;
  description: string;
};

export type FavoriteMenu = {
  id: string;
  title: string;
  description: string;
  photo: PhotoReference;
};

export type ContactDetails = {
  phoneLabel: string;
  telephoneUrl: string;
  whatsappUrl: string;
  instagramUrl: string;
};

export const siteContent = {
  brandName: 'Vegesiantar',
  locationUrl: 'https://maps.app.goo.gl/cz4yLx5sRDxZMQPJ6',
  contact: {
    phoneLabel: '+62 821-7804-7070',
    telephoneUrl: 'tel:+6282178047070',
    whatsappUrl: 'https://wa.me/6282178047070',
    instagramUrl: 'https://www.instagram.com/rmsiantarvegetarian/',
  } satisfies ContactDetails,
  navigation: [
    { href: '#prasmanan', label: 'Prasmanan' },
    { href: '#katering', label: 'Katering' },
    { href: '#kontak', label: 'Kontak' },
  ],
  favoritesNavigation: [{ href: '/', label: 'Beranda' }],
  headerAction: { href: '/favoritesmenu', label: 'Menu Favorit' },
  favoritesHeaderAction: { href: '#kontak', label: 'Hubungi Kami' },
  heroActions: {
    menu: { href: '/favoritesmenu', label: 'Lihat menu favorit' },
    contact: { href: '#kontak', label: 'Hubungi kami' },
  },
  cateringAction: { href: '#kontak', label: 'Hubungi Vegesiantar' },
  hero: {
    title: 'Vegetarian yang terasa seperti rumah.',
    description: 'Prasmanan vegetarian untuk makan sehari-hari dan berbagai acara.',
  },
  offers: [
    {
      id: 'prasmanan',
      title: 'Prasmanan Harian',
      description: 'Pilihan prasmanan vegetarian untuk kebutuhan makan sehari-hari.',
    },
    {
      id: 'katering',
      title: 'Katering & Acara',
      description: 'Pilihan vegetarian untuk rapat, perayaan keluarga, dan acara komunitas.',
    },
    {
      id: 'kemitraan',
      title: 'Pilihan untuk Berbagi',
      description: 'Pilihan menu vegetarian untuk kebutuhan makan bersama.',
    },
  ] satisfies Offer[],
  favorites: Array.from({ length: 21 }, (_, imageIndex) => {
    const menuNumber = String(imageIndex + 1).padStart(2, '0');

    return {
      id: `favorite-${menuNumber}`,
      title: '',
      description: '',
      photo: {
        id: `favorite-${menuNumber}`,
        src: `/images/menu/image-${imageIndex}.webp`,
        alt: `Foto menu vegetarian Vegesiantar ${menuNumber}`,
        label: `Foto menu ${menuNumber}`,
      },
    };
  }) satisfies FavoriteMenu[],
  photos: [
    {
      id: 'hero',
      src: '/images/menu/image-0.webp',
      alt: 'Sajian prasmanan vegetarian Vegesiantar',
      label: 'Foto utama Vegesiantar',
    },
    {
      id: 'buffet',
      src: '/images/menu/image-1.webp',
      alt: 'Pilihan menu prasmanan vegetarian Vegesiantar',
      label: 'Foto prasmanan vegetarian',
    },
    {
      id: 'catering',
      src: '/images/menu/image-2.webp',
      alt: 'Hidangan vegetarian Vegesiantar untuk katering acara',
      label: 'Foto katering dan acara',
    },
  ] satisfies PhotoReference[],
} as const;
