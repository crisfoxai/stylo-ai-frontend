import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WardrobeGrid } from '@/components/wardrobe-grid';
import * as useWardrobeModule from '@/hooks/use-wardrobe';

vi.mock('@/lib/firebase-client', () => ({ getAuthClient: () => ({ currentUser: null }) }));

vi.mock('next/image', () => ({
  default: ({ src, alt, ...rest }: any) => <img src={src} alt={alt ?? ''} {...rest} />,
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: any) => <a href={href}>{children}</a>,
}));

vi.mock('@/hooks/use-wardrobe');

const mockUseWardrobeItems = vi.spyOn(useWardrobeModule, 'useWardrobeItems');

describe('WardrobeGrid', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading spinner', () => {
    mockUseWardrobeItems.mockReturnValue({ data: undefined, isLoading: true, error: null } as any);
    const { container } = render(<WardrobeGrid />);
    // The spinner renders a svg with animate-spin class
    expect(container.querySelector('.animate-spin')).toBeTruthy();
  });

  it('shows error state', () => {
    mockUseWardrobeItems.mockReturnValue({ data: undefined, isLoading: false, error: new Error('fail') } as any);
    render(<WardrobeGrid />);
    expect(screen.getByText(/Error al cargar/i)).toBeInTheDocument();
  });

  it('shows empty state when no items', () => {
    mockUseWardrobeItems.mockReturnValue({ data: [], isLoading: false, error: null } as any);
    render(<WardrobeGrid />);
    expect(screen.getByText(/no tenés prendas guardadas/i)).toBeInTheDocument();
  });

  it('renders wardrobe items', () => {
    const items = [
      {
        _id: '1',
        imageUrl: '/img1.jpg',
        imageProcessedUrl: '/proc1.jpg',
        type: 'shirt',
        category: 'tops',
        color: 'blue',
        tags: [],
        archived: false,
        createdAt: '2026-01-01',
      },
      {
        _id: '2',
        imageUrl: '/img2.jpg',
        type: 'pants',
        category: 'bottoms',
        color: 'black',
        tags: ['casual'],
        archived: false,
        createdAt: '2026-01-02',
      },
    ];
    mockUseWardrobeItems.mockReturnValue({ data: items, isLoading: false, error: null } as any);
    render(<WardrobeGrid />);

    expect(screen.getByText(/blue shirt/i)).toBeInTheDocument();
    expect(screen.getByText(/black pants/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('links to item detail page', () => {
    const items = [
      {
        _id: 'item-abc',
        imageUrl: '/img.jpg',
        type: 'dress',
        category: 'dresses',
        color: 'red',
        tags: [],
        archived: false,
        createdAt: '2026-01-01',
      },
    ];
    mockUseWardrobeItems.mockReturnValue({ data: items, isLoading: false, error: null } as any);
    render(<WardrobeGrid />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/wardrobe/item-abc');
  });

  it('uses processedUrl when available, falls back to imageUrl', () => {
    const items = [
      {
        _id: 'x1',
        imageUrl: '/original.jpg',
        imageProcessedUrl: '/processed.jpg',
        type: 'jacket',
        category: 'outerwear',
        color: 'green',
        tags: [],
        archived: false,
        createdAt: '2026-01-01',
      },
    ];
    mockUseWardrobeItems.mockReturnValue({ data: items, isLoading: false, error: null } as any);
    render(<WardrobeGrid />);

    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', '/processed.jpg');
  });
});
