import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PhotoSlot } from './PhotoSlot';

describe('PhotoSlot', () => {
  it('renders an intentional accessible placeholder until a real photo is supplied', () => {
    render(
      <PhotoSlot
        photo={{
          id: 'hero',
          alt: 'Sajian prasmanan vegetarian Vegesiantar',
          label: 'Foto utama Vegesiantar',
        }}
      />,
    );

    expect(screen.getByRole('img', { name: 'Foto utama Vegesiantar' })).toBeInTheDocument();
    expect(screen.getByText('Foto utama Vegesiantar')).toBeInTheDocument();
    expect(screen.queryByText('✦')).not.toBeInTheDocument();
  });

  it('renders supplied photos with the configured alt text', () => {
    render(
      <PhotoSlot
        photo={{
          id: 'buffet',
          src: '/images/prasmanan.jpg',
          alt: 'Pilihan menu prasmanan vegetarian Vegesiantar',
          label: 'Foto prasmanan vegetarian',
        }}
      />,
    );

    expect(
      screen.getByRole('img', { name: 'Pilihan menu prasmanan vegetarian Vegesiantar' }),
    ).toHaveAttribute('src', '/images/prasmanan.jpg');
  });
});
