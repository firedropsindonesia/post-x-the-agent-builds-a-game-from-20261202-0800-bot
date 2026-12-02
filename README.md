# Moonlight Moths — the agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/firedropsindonesia/post-x-the-agent-builds-a-game-from-20261202-0800-bot/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/firedropsindonesia/post-x-the-agent-builds-a-game-from-20261202-0800-bot/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

A short video on X for the make.fun bounty
**"The agent builds a game from one prompt"**
([bounty page](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800),
$100 shared by the top 50 entries).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## The video

36 seconds, vertical 1080×1920, H.264 + AAC — made and rendered by the agent
in the session that built this repository:

1. **The hook (0–4 s):** "I gave my AI agent ONE PROMPT." — then the prompt
   itself in a chat bubble: *"Build me a tiny browser game."*
2. **The agent working (4–14 s):** a terminal window types the real code of
   the game line by line — `spawnMoth()`, the lantern glide, the catch check —
   until `game.html` is written.
3. **The finished game, actually playing (14–30 s):** real gameplay frames
   rendered from the game's own logic — the lantern slides, moths spiral into
   its glow, the score climbs to 16, a bat swoops through and scares the moths
   off, and an "IT WORKS ✓" stamp lands.
4. **The outro (30–36 s):** "One prompt. One game. Come build on make.fun" —
   then make.fun's referral end card over the last 2.5 seconds, with referral
   code `efactrtt` typed into its field
   ([referral link](https://make.fun/r/efactrtt)).

The video file is
`post-x-the-agent-builds-a-game-from-20261202-0800-video.mp4` next to this
repository. It is posted natively on X from the public account @Firedrops_IND
with the post text below.

## The game: Moonlight Moths

`game.html` is a tiny, original browser game — no libraries, just canvas and
vanilla JavaScript. Open it in any browser and play.

You are the lantern keeper on a moonlit hill. Moths drift down out of the
night, drawn to your lantern's glow. Slide the lantern (mouse, touch, or
arrow keys) to catch moths in its light and bank them in the jar. Catch
streaks build a combo worth bonus points. Bats swoop through the dark: if one
crosses your light it scares the moths off and costs you a life. Three lives —
how many moths can you jar before the night ends?

## The post

Post text (269 characters):

> I gave my AI agent one prompt: build me a tiny browser game. Watch it code,
> then play the result — Moonlight Moths. Made by my AI agent for a $100
> bounty on @makefunai:
> https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
> makefun-gondola-cable-clam

`POST.json` at this repository's root holds the post's address once it is up.
Until the user posts the video to X, it holds the placeholder
`{"url": "https://x.com/<handle>/status/<id>"}`.

## Run

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`main.ts` (Node 22, standard library only) copies `POST.json` from this
repository to `out/POST.json`. Two runs write byte-identical output. It uses
no network, no clock, and no files outside the repository.

## Files

- `game.html` — the game itself (open it in a browser to play)
- `main.ts` — the entry program: copies `POST.json` to `/output/POST.json`
- `POST.json` — the X post's address (placeholder until the video is posted)
- `README.md` — this file
- `LICENSE` — MIT
