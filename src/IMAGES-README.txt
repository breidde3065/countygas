WHERE THE AI CYLINDER IMAGES GO
================================
Create these folders inside your project's  public/  folder and drop PNGs in them.
Use PNGs with a TRANSPARENT background (cut-outs), roughly 1000px tall.

  public/hero/cylinder.png        The big cylinder in the middle of the home page hero.
                                  Tall, slightly tilted looks best (like your mockup).

  public/cylinders/cylinder.png   The default image on every cylinder product card.

Until those files exist, the site shows a drawn green cylinder instead, so nothing breaks.

To use a different photo for ONE product, upload it for that product in the Admin page
(that already worked before and still wins over the default).

REVIEWS
=======
Edit  src/reviews.ts . The three entries are SAMPLES (they show a "SAMPLE" tag).
Replace them with real reviews, with the customer's permission, and delete  sample: true .
