import { render, screen } from '@testing-library/react';
import TestimonialSection from '@/components/sections/TestimonialSection';
import { googleReviewsUrl, testimonials } from '@/data/testimonials';

describe('TestimonialSection', () => {
  it('shows each sourced review and links to the full public list', () => {
    render(<TestimonialSection />);
    for (const review of testimonials) expect(screen.getByText(review.customerName)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /all our Google reviews/i })).toHaveAttribute('href', googleReviewsUrl);
  });
});
