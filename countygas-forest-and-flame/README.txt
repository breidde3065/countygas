COUNTY GAS - FOREST & FLAME
===========================
1. Copy the  src  folder from this zip over your project's  src  folder (replace when asked).
2. Run  npm run dev  and hard-refresh (Ctrl+Shift+R).  No new packages are needed.

NEW FILES:   src/theme.css  src/art.tsx  src/blog.ts  src/QuickRefill.tsx  src/reviews.ts
             src/pages/Blog.tsx  src/pages/BlogPost.tsx  src/pages/blogParts.tsx  src/pages/Reviews.tsx

ADD A BLOG POST:  open src/blog.ts and copy one of the entries in the  posts  list. Newest first.
ADD REAL REVIEWS: open src/reviews.ts, replace the three SAMPLE entries and delete  sample: true .
PRODUCT PHOTOS:   upload through the Admin page as before, or drop a transparent PNG at
                  public/cylinders/cylinder.png to use one AI image as the default for every cylinder card.
                  (The hero cylinder is now drawn in code, so it needs no image.)
FONTS:            titles Playfair Display, reading text Source Sans 3, stencil accents Big Shoulders Stencil.
                  They load from Google Fonts, so no install. Change them in :root in src/index.css.
