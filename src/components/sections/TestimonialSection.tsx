import { ArrowRight } from 'lucide-react';
import TestimonialCard from '@/components/cards/TestimonialCard';
import { googleRating, googleReviewsUrl, testimonials } from '@/data/testimonials';

export default function TestimonialSection() {
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block font-body font-semibold text-forest text-sm uppercase tracking-widest mb-3">
            Customer Reviews
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-charcoal">
            What Our Customers Say
          </h2>
          <p className="mt-4 font-body text-charcoal-light text-lg leading-relaxed">
            Our Murrieta listing is rated {googleRating.score} stars from {googleRating.count} Google reviews ({googleRating.asOf}). Here are a few of them.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((review) => (
            <TestimonialCard
              key={review.customerName}
              rating={review.rating}
              quote={review.reviewText}
              name={review.customerName}
              location="Google review"
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 font-heading font-bold text-forest hover:text-forest-dark underline underline-offset-4"
          >
            Read all our Google reviews
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
