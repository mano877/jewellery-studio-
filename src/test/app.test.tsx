import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';
import { CartProvider } from '../context/CartContext';

beforeAll(() => {
  window.scrollTo = () => {};
});

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <CartProvider>
        <App />
      </CartProvider>
    </MemoryRouter>,
  );
}

describe('App', () => {
  it('renders the homepage hero and best sellers', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1, name: /light, held/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /best sellers/i })).toBeInTheDocument();
  });

  it('uses the configured brand name throughout', () => {
    renderAt('/about');
    expect(screen.getAllByRole('link', { name: /the jewellery studio home page/i }).length).toBeGreaterThan(0);
    expect(document.title).toBe('Our story · The Jewellery Studio');
    expect(document.body.textContent).not.toMatch(/aur[ée]vane|monsa|maison/i);
  });

  it('requires a ring size before adding a ring to the bag', async () => {
    const user = userEvent.setup();
    renderAt('/product/etoile-halo-ring');
    await user.click(screen.getByRole('button', { name: /^add to bag$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/select a ring size/i);

    await user.click(screen.getByRole('button', { name: '7' }));
    await user.click(screen.getByRole('button', { name: /^add to bag$/i }));
    const bag = screen.getByRole('dialog', { name: /shopping bag/i });
    expect(within(bag).getByText('Étoile Halo Ring')).toBeInTheDocument();
    expect(within(bag).getByText(/Platinum · Size 7/)).toBeInTheDocument();
    expect(within(bag).getByRole('link', { name: /enquire about these pieces/i })).toHaveAttribute('href', expect.stringContaining('wa.me'));
  });

  it('validates the contact form without sending anything', async () => {
    const user = userEvent.setup();
    renderAt('/contact');
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/^email$/i), 'jane@example.com');
    await user.type(screen.getByLabelText(/message/i), 'I would like to book a viewing.');
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/has not been sent/i);
  });

  it('shows a not-found page for unknown products', () => {
    renderAt('/product/does-not-exist');
    expect(screen.getByRole('heading', { name: /misplaced/i })).toBeInTheDocument();
  });
});
