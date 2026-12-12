export type PhotoReference = {
  id: 'hero' | 'buffet' | 'catering';
  src?: string;
  alt: string;
  label: string;
};

export type Offer = {
  id: 'prasmanan' | 'katering' | 'kemitraan';
  title: string;
  description: string;
};

export const siteContent = {
  brandName: 'Vegesiantar',
  locationUrl: 'https://maps.app.goo.gl/cz4yLx5sRDxZMQPJ6',
  navigation: [
    { href: '#prasmanan', label: 'Prasmanan' },
    { href: '#katering', label: 'Katering & Acara' },
    { href: '#kemitraan', label: 'Kemitraan' },
    { href: '#lokasi', label: 'Lokasi' },
  ],
  hero: {
    title: 'Vegetarian yang terasa seperti rumah.',
    description:
      'Prasmanan hangat untuk makan sehari-hari, katering acara, dan peluang usaha Anda.',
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
      title: 'Kemitraan Usaha',
      description:
        'Kami menyediakan makanan siap jual; Anda dapat menyajikannya dengan merek usaha sendiri.',
    },
  ] satisfies Offer[],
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
