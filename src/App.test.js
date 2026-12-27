import { render, screen } from '@testing-library/react';
import Intro from './intropage';

// Jest 27 (bundled with react-scripts) can't resolve react-router v7, so stub Link.
jest.mock('react-router-dom', () => ({ Link: ({ children }) => <span>{children}</span> }), { virtual: true });

test('renders the portfolio with its main sections', () => {
  render(<Intro />);
  ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].forEach((name) =>
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  );
});
