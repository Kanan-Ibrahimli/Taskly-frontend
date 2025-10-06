import { render, screen } from '@testing-library/react';
import { PhoneMockup } from './PhoneMockup';

describe('PhoneMockup', () => {
  it('renders phone mockup image', () => {
    render(<PhoneMockup />);
    expect(screen.getByAltText(/trello on phone/i)).toBeInTheDocument();
  });
});
