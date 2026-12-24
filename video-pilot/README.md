# Pilot: "The board had the vote"

30 seconds, 1920x1080, 24 fps. Finished video: `out/altman-pilot.mp4`.

## Voiceover script

Record it in one take, dry and close to the mic. Calm and certain, not hyped. About 80 words.

| Time | Line |
|---|---|
| 0:00 | You might think the CEO *runs* the company. |
| 0:02 | But OpenAI's own board… fired Sam Altman. |
| 0:06 | The reason? He was "not consistently candid." |
| 0:09 | But look who had the *money*. |
| 0:11 | Microsoft had put in a reported thirteen billion dollars. Its warning? About one minute. |
| 0:15 | By Monday, Microsoft said it had hired him. |
| 0:17.5 | Then more than 700 employees *threatened* to follow. |
| 0:21.5 | Five days later, he was back. |
| 0:24 | And most of that board was *gone*. |
| 0:26.5 | The board had the vote. It never had the *leverage*. |

## Sources

| Claim | Source |
|---|---|
| Fired 17 Nov 2023; "not consistently candid in his communications with the board" | [NPR](https://www.npr.org/2023/11/17/1213892587/chatgpt-open-ai-ceo-sam-altman-ousted) |
| Microsoft's $13B (reported; Engadget describes a $10B pledge) | [The Week](https://theweek.com/uk/tech/inside-sam-altmans-extraordinary-firing-from-openai) |
| Microsoft learned about a minute before the announcement | [Axios](https://www.axios.com/2023/11/18/sam-altman-fired-greg-brockman-openai-microsoft) |
| Microsoft announced it was hiring Altman | [NBC News](https://www.nbcnews.com/business/business-news/sam-altman-joins-microsoft-openai-ouster-rcna125940) |
| 700+ of about 770 staff signed the letter (early reports said 500+) | [Bloomberg](https://www.bloomberg.com/news/articles/2023-11-20/openai-staff-threaten-to-go-to-microsoft-if-board-doesn-t-quit) |
| Return as CEO with a new board; D'Angelo the only holdover | [OpenAI](https://openai.com/index/sam-altman-returns-as-ceo-openai-has-a-new-initial-board/), [CNBC](https://www.cnbc.com/2023/11/22/sam-altmans-back-heres-whos-on-the-new-openai-board-and-whos-out.html) |

The last line is the channel's opinion, not a reported fact.

## Making changes

- `scenes.js`: this video's words, timings and scenes. `engine.js`: the reusable effects.
- Voice: save as `assets/voice.wav`; the music dips under it. Word timings in `scenes.js` may need nudging to match the read.
- Photo: save a licensed cut-out with a transparent background as `assets/altman.png`; it replaces the mannequin.
- Build: `python3 audio.py && node render.mjs`. Needs numpy, ffmpeg and Playwright with Chromium.

Music and effects are synthesised in `audio.py`. Fonts are open licensed (see `fonts/`).
