import type { Testimonial } from '../types';

// Public list of every review on the Murrieta Google listing.
export const googleReviewsUrl = 'https://search.google.com/local/reviews?placeid=ChIJPwTx63d0QQMRWSPiLhgwbUQ';

// Rating and count shown on that Google listing; update all three together.
export const googleRating = { score: '5.0', count: 32, asOf: 'December 2026' };

// Publish only reviews with a verifiable source and permission to display.
// These are word-for-word Google reviews of the "Murphy's Turf - Murrieta, CA"
// listing, checked on the public Google page on 2026-12-29. Last names
// are shortened to an initial. customerLocation is the reviewed listing;
// serviceType is our best match and is not displayed.
export const testimonials: Testimonial[] = [
  {
    "sourceUrl": googleReviewsUrl,
    "customerName": "James H.",
    "customerLocation": "Murrieta",
    "rating": 5,
    "reviewText": "I have about 2,000 sqft of turf and Ryan was able to clean, deodorize and make it look brand new in about 1 1/2 hours. He did a great job and was about 1/2 the price of the other companies out there. Communication and service was A+++. Thanks Ryan!",
    "serviceType": "disinfect-deodorize"
  },
  {
    "sourceUrl": googleReviewsUrl,
    "customerName": "Christopher G.",
    "customerLocation": "Murrieta",
    "rating": 5,
    "reviewText": "Ryan did an exceptional job revitalizing our turf today, it smells so much better and the turf looks brand new. Highly recommend his services ⭐️⭐️⭐️⭐️⭐️",
    "serviceType": "disinfect-deodorize"
  },
  {
    "sourceUrl": googleReviewsUrl,
    "customerName": "Shane R.",
    "customerLocation": "Murrieta",
    "rating": 5,
    "reviewText": "What a great service! Completely shocked when Kevin was finished with the cleaning. Can’t recommend them more! On time, on budget. Before photos show dull, stinky, tramped down ugly turf. After! Bright, clean and odor free!",
    "serviceType": "disinfect-deodorize"
  },
  {
    "sourceUrl": googleReviewsUrl,
    "customerName": "Sarah R.",
    "customerLocation": "Murrieta",
    "rating": 5,
    "reviewText": "Ryan with Murphy’s Turf was great getting back to us with a quote for decompacting, blooming, and deodorization. The service was reasonably priced and done with great efficiency. Would highly recommend!",
    "serviceType": "blooming-decompacting"
  },
  {
    "sourceUrl": googleReviewsUrl,
    "customerName": "Morrie L.",
    "customerLocation": "Murrieta",
    "rating": 5,
    "reviewText": "Ryan did a great job cleaning and sanitizing my turf that had high traffic and 2 dogs. Restored it to look and smell fresh as new as if it was freshly installed. I would reccomend his service and use him again.",
    "serviceType": "disinfect-deodorize"
  },
  {
    "sourceUrl": googleReviewsUrl,
    "customerName": "Melissa B.",
    "customerLocation": "Murrieta",
    "rating": 5,
    "reviewText": "Murphy’s turf care brought the life back in our turf. This was our first time having our turf professionally cleaned. We have lots of trees and plants around that it inevitably gets trapped. Ryan had all the right tools to get our turf fresh and clean!",
    "serviceType": "pet-hair-debris"
  }
];
