import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeEach(() => {
  window.scrollTo = jest.fn();
});

const open = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

test.each([
  ['/', 'Dr Alexandre Tzermias', /Psiquiatra/],
  ['/sobre', 'Alexandre Tzermias', /Sobre/],
  ['/contato', 'Contato', /Contato/],
])('abre %s no topo, com título próprio', (path, heading, title) => {
  open(path);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  expect(document.title).toMatch(title);
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
});

test('contato aponta para o telefone e o WhatsApp atuais', () => {
  open('/contato');
  const phones = screen.getAllByRole('link', { name: '(11) 94349-5073' });
  expect(phones).toHaveLength(2);
  phones.forEach((a) => expect(a).toHaveAttribute('href', 'tel:+5511943495073'));
  expect(screen.getByRole('link', { name: /Chamar no WhatsApp/ }))
    .toHaveAttribute('href', 'https://api.whatsapp.com/send?phone=5511943495073');
});

test('nome no footer abre o WhatsApp do Thales', () => {
  open('/');
  expect(screen.getByRole('link', { name: /Thales Ghinis/ }))
    .toHaveAttribute('href', 'https://api.whatsapp.com/send?phone=5511982637733');
});
