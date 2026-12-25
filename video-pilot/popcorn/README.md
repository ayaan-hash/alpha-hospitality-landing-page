# Popcorn Short: "This Popcorn Bucket Costs $88"

29 seconds, 1080x1920, 24 fps. Finished video: `out/popcorn.mp4`. Cover frame: `out/cover.jpg` (0:02.4). Facts checked 25 December 2026.

## Voiceover

`assets/voice.wav` is a computer voice: Kokoro-82M, voice `am_michael`, Apache-2.0 licence. To use your own voice, record this script to the same timings, replace that file and run the build command below.

| Time | Line |
|---|---|
| 0:00 | This popcorn bucket costs eighty-eight dollars. |
| 0:03 | It's a statue of Doctor Doom. That holds popcorn. |
| 0:06.3 | And it was the top-selling collectible at a cinema chain called Regal. |
| 0:10.5 | In four days, Regal sold seven point eight million dollars of movie merch. |
| 0:15.5 | Its old record? Four point eight. For a whole week. |
| 0:18.8 | This year, popcorn buckets could be a hundred million dollar business. |
| 0:23 | People used to buy popcorn for the movie. Now some buy the ticket for the bucket. |

Build: `python3 popcorn/audio.py && node render.mjs --popcorn`

## Sources

Checked through search extracts. The sites could not be opened from the build session.

| Claim | Source |
|---|---|
| $7.8M of merchandise in Regal's US theaters, 17 to 20 December 2026, against a previous record of $4.8M for a full week | [Boxoffice Pro](https://www.boxofficepro.com/regal-global-entertainment-delivers-biggest-weekend-in-company-history/), [Regal release, PR Newswire](https://www.prnewswire.com/news-releases/regal-global-entertainment-delivers-biggest-weekend-in-company-history-302972730.html) |
| Doctor Doom statue was Regal's top-selling collectible of the weekend | [Boxoffice Pro](https://www.boxofficepro.com/regal-global-entertainment-delivers-biggest-weekend-in-company-history/), [Fantasy Land News, 22 Dec](https://www.fantasylandnews.com/2026/12/22/doomsday-dune-popcorn-buckets-regal-amc-marcus-sales-records/) |
| $87.95 in Regal's online store | [Fantasy Land News, 22 Dec](https://www.fantasylandnews.com/2026/12/22/doomsday-dune-popcorn-buckets-regal-amc-marcus-sales-records/), [price list, 14 Dec](https://www.fantasylandnews.com/2026/12/14/avengers-doomsday-popcorn-bucket-prices-where-to-buy-doctor-doom-bucket/) |
| $100M in 2026, a projection | [AFP via Yahoo](https://uk.news.yahoo.com/popcorn-buckets-70-become-cash-194235715.html), [KTLA](https://ktla.com/news/movie-theater-collectable-popcorn-bucket-sales/) |

- The $7.8M covers all merchandise, not only buckets. The video says so on screen.
- Sources disagree on the $100M. AFP calls it the whole market; KTLA and others, citing the New York Times, call it AMC's own estimate. The line and the on-screen label ("2026 estimate, not a final figure") fit both.
- Regal's store page names an $87.95 item "Dr Doom Bust with LED". Fantasy Land News gives the same price for the statue, so the two look like one product, but this is not confirmed.
- The last line is opinion.

## Photos

All from Pexels, by photo ID (Pexels licence, no credit required): popcorn burst 35623662, 3D-glasses row 7991267, audience 7991262, popcorn boxes 7466723, hand in popcorn 7991320. None shows a Regal theater or the real bucket.

The box and loose kernels are cut out of 35623662 by `cut.py`, which expects the 4000 px version at `photos/raw/big.jpg`. The popcorn wall, bars and letters are built from those kernels. The ticket, marquee, receipt and price tag are drawn in `scenes.js`.

### Paste into the video description

```
Regal's Doctor Doom popcorn bucket sells for $87.95 in its online store, and Regal says it was the top-selling collectible of its record weekend.

The $7.8 million is all merchandise in Regal's US theaters, December 17-20, 2026, not just buckets. The old record was $4.8 million for a full week. The $100 million is a 2026 projection, not a final figure.

Sources: Regal, Boxoffice Pro, Fantasy Land News, AFP and KTLA.
Photos: Pexels. Stock photos, not the real bucket.
Computer-generated voice.
Not affiliated with Regal, Marvel or Disney.
```

Title: This Popcorn Bucket Costs $88 🍿

Tags: popcorn bucket, doctor doom popcorn bucket, avengers doomsday, regal, movie merch, movie business, box office, collectibles, shorts

Pinned comment: What's the most you'd pay for a popcorn bucket? 🍿
