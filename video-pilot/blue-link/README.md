# The Blue Link: marketing in 2027

54.5 seconds, 1920x1080, 24 fps. Finished video: `out/blue-link.mp4`. Facts checked 24 December 2026.

Style reference: a "Red Car Theory" kinetic-type explainer. The structure, type mixing, pacing and music lift follow it. The script, pictures and music are new.

**Idea:** blue is the click everyone chases. The colour turns orange when the story turns to people, and the same flower opens in blue and closes in orange.

## Voiceover

`assets/voice.wav` is a computer voice: Kokoro-82M, voice `am_michael`, Apache-2.0 licence.

| Time | Line |
|---|---|
| 0:00 | When did you last click a blue link? |
| 0:02 | If you searched for something today, how many websites did you open? |
| 0:06 | Be honest. Maybe none. You just read the answer. |
| 0:10 | Your customers do the same. |
| 0:12 | They never left. They just stopped clicking. |
| 0:14.5 | So, here's twenty twenty-seven. |
| 0:17 | One. The AI answer is the new shop window. Three in four marketers plan to spend more to be seen there. |
| 0:24 | Two. Proof beats polish. A third of consumers will turn away content with no clear source. |
| 0:30 | Three. The AI bill lands. Consumer brands scale back a third of their AI projects. |
| 0:36 | Keep chasing clicks, and you'll only count the ones you lose. |
| 0:41 | But show real faces. Real customers. Straight answers. |
| 0:45 | And people repeat you. So do the machines. |
| 0:48 | In twenty twenty-seven, be the brand the answer can't leave out. |

## Sources

Kantar's, Forrester's and Pew's own pages could not be opened from the build machine. Their wording was read through search results, so open each link once before publishing.

| Claim | Source |
|---|---|
| Three in four marketers plan to spend more on AI answers. Kantar's figure is a **net** 75% planning to raise spend on ads or visibility in AI answers in 2027 | [Kantar, Marketing Trends 2027](https://www.kantar.com/uki/campaigns/marketing-trends-2027) |
| A third of consumers will turn away content whose origin can't be established (a prediction) | [Forrester, 2027 B2C, CX and digital predictions](https://www.forrester.com/predictions/b2c-cx-digital-2027/) |
| Rising AI costs will make B2C leaders scale back a third of AI initiatives (a prediction) | [Forrester press release](https://www.forrester.com/press-newsroom/forresters-2027-b2c-marketing-cx-and-digital-predictions-rising-ai-costs-will-force-b2c-leaders-to-scale-back-a-third-of-ai-initiatives/) |
| A search result was clicked in 8% of visits with an AI summary and 15% without (900 US adults, March 2025) | [Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) |

Opinion, not reported fact: "They never left", "The AI answer is the new shop window", "Proof beats polish" and everything from 0:36 on.

## Photos

All from Pexels, by photo ID. Some were cut out, recoloured or cropped, and maker's names were painted out.

flower 6616430, computer 37148217, field 11188591, pug 374906, crossing 16456839, sky 125457, shopfront 8122150, disco ball 16014585, woman covering one eye 3760759, butterfly 32170947, forest 326055, smiling woman 5622588, man in hat 7322093, laughing man 31750367, parrot 2540644, wheat field 31608738

The people are stock models, not customers of any brand. Don't caption them as real customers.

## Making changes

- Words or pace: edit `script.json`, then `python3 tools/voice.py blue-link`. Scenes read `words.json`, so pictures and captions re-time themselves.
- Your own voice: replace `assets/voice.wav` and adjust the times in `words.json`.
- Sign-off: the last lines of `s13` in `scenes.js`.
- Build: `python3 blue-link/audio.py && node render.mjs --blue-link`
