import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { StyleQuizForm } from '@/components/style-quiz-form';

const mockApiPut = vi.fn().mockResolvedValue({});

vi.mock('@/lib/api-client', () => ({
  apiGet: vi.fn().mockResolvedValue({
    preferredStyles: ['casual'],
    preferredColors: ['black'],
    commonOccasions: ['work'],
  }),
  apiPut: (...args: any[]) => mockApiPut(...args),
}));

vi.mock('@/lib/firebase-client', () => ({ getAuthClient: () => ({ currentUser: null }) }));

const mockMutate = vi.fn();

// Mock at the query layer for synchronous rendering — avoids jsdom async timing issues
vi.mock('@tanstack/react-query', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tanstack/react-query')>();
  return {
    ...actual,
    useQuery: vi.fn().mockReturnValue({
      data: {
        preferredStyles: ['casual'],
        preferredColors: ['black'],
        commonOccasions: ['work'],
      },
      isLoading: false,
      error: null,
    }),
    useMutation: vi.fn().mockReturnValue({
      mutate: (...args: any[]) => mockMutate(...args),
      mutateAsync: vi.fn().mockResolvedValue({}),
      isPending: false,
      isSuccess: false,
      isError: false,
    }),
    useQueryClient: vi.fn().mockReturnValue({
      invalidateQueries: vi.fn(),
    }),
  };
});

describe('StyleQuizForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Re-apply return values after clearAllMocks resets call history (not implementations)
  });

  it('renders style options', () => {
    render(<StyleQuizForm />);
    // 'casual' appears in both STYLES and OCCASIONS — use getAllByText
    expect(screen.getAllByText('casual').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('formal')).toBeInTheDocument();
    expect(screen.getByText('sporty')).toBeInTheDocument();
    expect(screen.getByText('bohemian')).toBeInTheDocument();
    expect(screen.getByText('minimalist')).toBeInTheDocument();
  });

  it('renders color options', () => {
    render(<StyleQuizForm />);
    expect(screen.getByText('black')).toBeInTheDocument();
    expect(screen.getByText('white')).toBeInTheDocument();
    expect(screen.getByText('navy')).toBeInTheDocument();
    expect(screen.getByText('beige')).toBeInTheDocument();
  });

  it('renders occasion options', () => {
    render(<StyleQuizForm />);
    expect(screen.getByText('work')).toBeInTheDocument();
    expect(screen.getByText('gym')).toBeInTheDocument();
    expect(screen.getByText('beach')).toBeInTheDocument();
  });

  it('renders save button', () => {
    render(<StyleQuizForm />);
    expect(screen.getByRole('button', { name: /guardar perfil/i })).toBeInTheDocument();
  });

  it('marks already-selected option with primary border', () => {
    // 'casual' is in preferredStyles from the mocked query data (and also in OCCASIONS)
    render(<StyleQuizForm />);
    // Get all 'casual' buttons — one in Styles section (selected), one in Occasions
    const casualBtns = screen.getAllByText('casual').map((el) => el.closest('button')!);
    // At least one should have the primary border (the one in preferredStyles)
    const hasSelected = casualBtns.some((btn) => btn?.classList.contains('border-primary'));
    expect(hasSelected).toBe(true);
  });

  it('toggles an unselected option to selected on click', () => {
    render(<StyleQuizForm />);
    const formalBtn = screen.getByText('formal').closest('button')!;

    // 'formal' starts unselected
    expect(formalBtn).not.toHaveClass('border-primary');

    fireEvent.click(formalBtn);

    // After click, 'formal' should be selected
    expect(screen.getByText('formal').closest('button')).toHaveClass('border-primary');
  });

  it('submits form and calls mutation', async () => {
    render(<StyleQuizForm />);
    fireEvent.click(screen.getByRole('button', { name: /guardar perfil/i }));

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        expect.objectContaining({ preferredStyles: expect.any(Array) })
      );
    });
  });
});
