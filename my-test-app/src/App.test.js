import { render, screen } from '@testing-library/react';
import App from './App';

describe('App tests', () => {
  it('initial count should be 0', () => {
    render(<App />);
    const counter = screen.getByTestId('count-value');
    expect(counter).toHaveTextContent('Count: 0');
  });

  it('renders learn react link', () => {
    render(<App />);
    const linkElement = screen.getByText(/learn react/i);
    expect(linkElement).toBeInTheDocument();
  });
});
