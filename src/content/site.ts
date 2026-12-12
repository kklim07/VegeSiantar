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
    { href: '/favoritesmenu', label: 'Menu Favorit' },
    { href: '#prasmanan', label: 'Prasmanan' },
    { href: '#katering', label: 'Katering' },
    { href: '#kontak', label: 'Kontak' },
  ],
  favoritesNavigation: [{ href: '/', label: 'Beranda' }],
  headerAction: { href: '#kontak', label: 'Hubungi Kami' },
  hero: {
    title: 'Vegetarian yang terasa seperti rumah.',
    description:
      'Prasmanan hangat untuk makan sehari-hari dan hidangan vegetarian untuk berbagai acara.',
  },
  promise: [
    {
      title: '100% vegetarian',
      description: 'Semua pilihan dibuat tanpa daging dan ikan.',
    },
    {
      title: 'Rasa yang familiar',
      description: 'Sajian rumahan yang hangat dan memuaskan.',
    },
    {
      title: 'Untuk makan atau acara',
      description: 'Datang langsung atau diskusikan kebutuhan acara Anda di lokasi.',
    },
  ],
  offers: [
    {
      id: 'prasmanan',
      title: 'Prasmanan Harian',
      description:
        'Pilih sendiri menu hangat Anda dan nikmati makan vegetarian yang mudah, lezat, dan mengenyangkan.',
    },
    {
      id: 'katering',
      title: 'Katering & Acara',
      description:
        'Hidangan vegetarian untuk rapat, perayaan keluarga, dan acara komunitas dengan jumlah porsi sesuai kebutuhan.',
    },
    {
      id: 'kemitraan',
      title: 'Pilihan untuk Berbagi',
      description:
        'Hidangan vegetarian yang dapat disiapkan untuk berbagai kebutuhan makan bersama.',
    },
  ] satisfies Offer[],
  favorites: [
    {
      id: 'favorite-01',
      title: 'Menu favorit 01',
      description: 'Nama dan deskripsi menu akan diperbarui.',
      photo: {
        id: 'favorite-01',
        alt: 'Foto menu favorit 01 Vegesiantar',
        label: 'Foto menu favorit 01',
      },
    },
    {
      id: 'favorite-02',
      title: 'Menu favorit 02',
      description: 'Nama dan deskripsi menu akan diperbarui.',
      photo: {
        id: 'favorite-02',
        alt: 'Foto menu favorit 02 Vegesiantar',
        label: 'Foto menu favorit 02',
      },
    },
    {
      id: 'favorite-03',
      title: 'Menu favorit 03',
      description: 'Nama dan deskripsi menu akan diperbarui.',
      photo: {
        id: 'favorite-03',
        alt: 'Foto menu favorit 03 Vegesiantar',
        label: 'Foto menu favorit 03',
      },
    },
    {
      id: 'favorite-04',
      title: 'Menu favorit 04',
      description: 'Nama dan deskripsi menu akan diperbarui.',
      photo: {
        id: 'favorite-04',
        alt: 'Foto menu favorit 04 Vegesiantar',
        label: 'Foto menu favorit 04',
      },
    },
  ] satisfies FavoriteMenu[],
  photos: [
    {
      id: 'hero',
      alt: 'Sajian prasmanan vegetarian Vegesiantar',
      label: 'Foto utama Vegesiantar',
    },
    {
      id: 'buffet',
      alt: 'Pilihan menu prasmanan vegetarian Vegesiantar',
      label: 'Foto prasmanan vegetarian',
    },
    {
      id: 'catering',
      alt: 'Hidangan vegetarian Vegesiantar untuk katering acara',
      label: 'Foto katering dan acara',
    },
  ] satisfies PhotoReference[],
} as const;
