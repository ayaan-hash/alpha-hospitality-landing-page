# Barbie Short: "The world's pink paint"

29.25 seconds, 1080x1920, 24 fps. Finished video: `out/barbie.mp4`. Cover frame: `out/cover.jpg` (0:00). Facts checked 25 December 2026.

## Voiceover

`assets/voice.wav` is a computer voice: Kokoro-82M, voice `am_michael`, Apache-2.0 licence. To use your own voice, record this script to the same timings, replace that file and run the build command below.

| Time | Line |
|---|---|
| 0:00 | Did the Barbie movie really use up the world's pink paint? |
| 0:03.8 | Its designer said the world ran out of pink. |
| 0:06.5 | And the paint company said: they did clean us out. |
| 0:09.8 | But here's the catch. That paint was already running low. |
| 0:13.5 | A freeze in Texas had damaged the ingredients. Barbie took what was left. |
| 0:18.8 | It didn't matter. The story went around the world. For free. |
| 0:22.8 | Barbie made one point four billion dollars. And its best ad was a can of paint. |

Build: `python3 barbie/audio.py && node render.mjs --barbie`

## Sources

Checked through search extracts. The only article tried directly (LAist) was blocked by the build session's network rules.

| Claim | Source |
|---|---|
| "The world ran out of pink", production designer Sarah Greenwood to Architectural Digest | [NPR](https://www.npr.org/2023/06/05/1180133265/barbie-movie-pink-paint-shortage), [Fortune](https://fortune.com/2023/06/05/barbie-movie-pink-paint-shortage-was-real/) |
| "They did clean us out on paint", Lauren Proud, Rosco's VP of global marketing | [NPR](https://www.npr.org/2023/06/05/1180133265/barbie-movie-pink-paint-shortage) |
| One shade from one company: Rosco's fluorescent pink | [Fortune](https://fortune.com/2023/06/05/barbie-movie-pink-paint-shortage-was-real/) |
| Supply already short: pandemic supply chains and the February 2021 Texas freeze, which damaged raw materials. "We gave [Barbie] everything we could", but "I don't know [if] they can claim credit" | [Smithsonian](https://www.smithsonianmag.com/smart-news/barbie-movie-pink-paint-shortage-180982321/) |
| The designer later said the shortage was already happening and the film did not cause it | [Yahoo](https://ca.news.yahoo.com/barbie-set-movie-pink-paint-shortage-real-life-doll-house-192426938.html), [CinemaBlend](https://www.cinemablend.com/movies/barbie-production-designer-walks-back-claims-international-pink-paint-shortage) |
| $1.447 billion worldwide | [Box Office Mojo](https://www.boxofficemojo.com/title/tt1517268), [The Numbers](https://www.the-numbers.com/movie/Barbie-(2023)) |

"Best ad" and "for free" are the channel's opinion, and the last shot is labelled "Our opinion". The video does not say the paint story caused the box office result or was planned. "0 left" stands for the company's "clean us out" quote, not a stock count.

## Photos

Pexels, by photo ID: pink paint wall 11016984, paint cans from above 4616238, used cans 1887946, brush on a can 13606561, pink house with shutters 27050620, pink wall with door 19874440, icicles 1679610. None show the film, its set or Rosco products, and the icicles are not from Texas.

Globe: NASA Blue Marble (public domain), from the `three-globe` npm package. Texas outline: US Census Bureau (public domain), from the `us-atlas` npm package.

Changes: cropped, cut out and recoloured. The empty can is drawn.

### Paste into the video description

```
Did Barbie really use up the world's pink paint? Sort of. It was one shade from one company: Rosco's fluorescent pink. Supply was already short after the pandemic and the 2021 Texas freeze, and the film took what was left. The designer later said the shortage came first.

Barbie made about $1.44 billion worldwide. "Best ad" is our opinion.

Sources: NPR, Fortune, Smithsonian, CinemaBlend, Box Office Mojo.

Photos: Pexels, cropped and recoloured. Globe: NASA Blue Marble. No footage or images from the film are used.
Voice: computer-generated.
Not affiliated with Mattel, Warner Bros. or Rosco.
```
