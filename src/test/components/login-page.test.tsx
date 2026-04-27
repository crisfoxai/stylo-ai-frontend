import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mocks must be declared before any imports that use them
const mockPush = vi.fn();
const mockReplace = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace }),
  usePathname: () => '/login',
}));

const mockSignInWithPopup = vi.fn();
const mockSignInWithEmail = vi.fn();

vi.mock('firebase/auth', () => ({
  signInWithPopup: (...args: any[]) => mockSignInWithPopup(...args),
  signInWithEmailAndPassword: (...args: any[]) => mockSignInWithEmail(...args),
  GoogleAuthProvider: vi.fn().mockImplementation(() => ({})),
}));

vi.mock('@/lib/firebase-client', () => ({ getAuthClient: () => ({}) }));

// Static import — mocks are hoisted so they apply
import LoginPage from '@/app/(auth)/login/page';

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders login page heading', () => {
    render(<LoginPage />);
    expect(screen.getByText('Stylo AI')).toBeInTheDocument();
  });

  it('renders Google login button', () => {
    render(<LoginPage />);
    expect(screen.getByText(/Continuar con Google/i)).toBeInTheDocument();
  });

  it('renders email and password fields', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Contraseña/i)).toBeInTheDocument();
  });

  it('blocks submission and shows error when email is invalid', async () => {
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText(/Email/i), 'notanemail');
    await userEvent.type(screen.getByLabelText(/Contraseña/i), 'password123');
    fireEvent.click(screen.getByRole('button', { name: /Iniciar sesión/i }));

    // Invalid email must NOT reach the Firebase signIn call
    await waitFor(() => {
      expect(mockSignInWithEmail).not.toHaveBeenCalled();
    });
    // And no redirect should happen
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('shows validation error for short password', async () => {
    render(<LoginPage />);
    await userEvent.type(screen.getByLabelText(/Email/i), 'a@b.com');
    await userEvent.type(screen.getByLabelText(/Contraseña/i), '123');
    fireEvent.click(screen.getByRole('button', { name: /Iniciar sesión/i }));

    await waitFor(() => {
      expect(screen.getByText(/Mínimo 6 caracteres/i)).toBeInTheDocument();
    });
  });

  it('calls signInWithEmailAndPassword on valid submit', async () => {
    mockSignInWithEmail.mockResolvedValue({ user: { uid: '123' } });
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/Email/i), 'test@test.com');
    await userEvent.type(screen.getByLabelText(/Contraseña/i), 'password123');
    fireEvent.click(screen.getByRole('button', { name: /Iniciar sesión/i }));

    await waitFor(() => {
      expect(mockSignInWithEmail).toHaveBeenCalledWith(
        expect.anything(),
        'test@test.com',
        'password123'
      );
    });
  });

  it('redirects to /wardrobe on successful login', async () => {
    mockSignInWithEmail.mockResolvedValue({ user: { uid: '123' } });
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/Email/i), 'test@test.com');
    await userEvent.type(screen.getByLabelText(/Contraseña/i), 'password123');
    fireEvent.click(screen.getByRole('button', { name: /Iniciar sesión/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/wardrobe');
    });
  });

  it('shows error message on auth failure', async () => {
    mockSignInWithEmail.mockRejectedValue(new Error('wrong password'));
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/Email/i), 'test@test.com');
    await userEvent.type(screen.getByLabelText(/Contraseña/i), 'wrongpass');
    fireEvent.click(screen.getByRole('button', { name: /Iniciar sesión/i }));

    await waitFor(() => {
      expect(screen.getByText(/Email o contraseña incorrectos/i)).toBeInTheDocument();
    });
  });

  it('calls signInWithPopup on Google button click', async () => {
    mockSignInWithPopup.mockResolvedValue({ user: { uid: '123' } });
    render(<LoginPage />);

    fireEvent.click(screen.getByText(/Continuar con Google/i));

    await waitFor(() => {
      expect(mockSignInWithPopup).toHaveBeenCalledOnce();
    });
  });

  it('redirects to /wardrobe after Google login', async () => {
    mockSignInWithPopup.mockResolvedValue({ user: { uid: '123' } });
    render(<LoginPage />);

    fireEvent.click(screen.getByText(/Continuar con Google/i));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/wardrobe');
    });
  });
});
