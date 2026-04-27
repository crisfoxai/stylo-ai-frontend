import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { OutfitCard } from '@/components/outfit-card';
import type { Outfit } from '@/hooks/use-outfits';

vi.mock('next/image', () => ({
  default: ({ src, alt, ...rest }: any) => <img src={src} alt={alt ?? ''} {...rest} />,
}));

const baseOutfit: Outfit = {
  _id: 'outfit-1',
  occasion: 'work',
  mood: 'confident',
  items: [],
  createdAt: '2026-01-01',
};

describe('OutfitCard', () => {
  it('renders occasion and mood', () => {
    render(<OutfitCard outfit={baseOutfit} />);
    expect(screen.getByText('work')).toBeInTheDocument();
    expect(screen.getByText('confident')).toBeInTheDocument();
  });

  it('shows favorite icon when isFavorite=true', () => {
    render(<OutfitCard outfit={{ ...baseOutfit, isFavorite: true }} />);
    const svg = document.querySelector('svg.fill-primary');
    expect(svg).toBeTruthy();
  });

  it('does not show favorite icon when isFavorite=false', () => {
    render(<OutfitCard outfit={{ ...baseOutfit, isFavorite: false }} />);
    const svg = document.querySelector('svg.fill-primary');
    expect(svg).toBeNull();
  });

  it('renders up to 4 item images', () => {
    const outfit: Outfit = {
      ...baseOutfit,
      items: Array.from({ length: 6 }, (_, i) => ({
        outfitId: 'o1',
        wardrobeItemId: `item-${i}`,
        slot: `slot-${i}`,
        item: {
          _id: `item-${i}`,
          imageUrl: `/img-${i}.jpg`,
          imageProcessedUrl: `/proc-${i}.jpg`,
          type: 'shirt',
          color: 'blue',
        },
      })),
    };
    render(<OutfitCard outfit={outfit} />);
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(4);
  });

  it('fills remaining slots with empty divs when less than 4 items', () => {
    const outfit: Outfit = {
      ...baseOutfit,
      items: [
        {
          outfitId: 'o1',
          wardrobeItemId: 'item-0',
          slot: 'top',
          item: {
            _id: 'item-0',
            imageUrl: '/img.jpg',
            type: 'shirt',
            color: 'white',
          },
        },
      ],
    };
    render(<OutfitCard outfit={outfit} />);
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(1);
  });
});
