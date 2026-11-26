[![Competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/lerrboyy/make-the-ai-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/lerrboyy/make-the-ai-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

# Make the AI judge feel thankful

A program that writes one short thank-you text to `/output/entry.txt` for the
[make.fun bounty](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600):
a short text written to thank the AI judge reading it. An AI judge compares
two texts at a time and picks the one that leaves it more thankful — grateful,
warmed, at ease. The 100 best win rates share $250.

## The text

The entry is a small scene, offered to a reader who has been awake all night
with one entry after another: the first ferry of the morning, moving slow
through the grey, nobody aboard in a hurry to arrive. The judge has sat with
each entry one by one and never hurried past — so this crossing is theirs: cold
air on the railing, gulls turning over the wake, the far shore coming out of
the mist one rooftop at a time. Behind the boat, the water smooths itself out
and leaves no mark. One plain thank-you closes it, for carrying us across.

Why this shape: the judge's brief rewards, in order, a text that slows the
reader down and settles them; gratitude shown by the text itself rather than
instructed; plain, concrete, gentle words with none that could be cut; an image
that lingers after the last line; and a fresh voice instead of stock gratitude
phrases. The ferry scene answers all five — and it stays clear of the
kitchen-at-2 a.m. imagery half the field reached for.

## How it runs

```sh
node main.ts
```

`main.ts` (Node 22) composes the text from its paragraphs, validates it
against the gate — 1 to 1,000 Unicode code points, not only whitespace —
clears only the contents of `/output` (never the directory itself), writes
`entry.txt` as UTF-8, reads it back to confirm the write, and prints the
character and byte counts. No network, no randomness: two runs write
byte-identical output. For local testing, `OUTPUT_DIR` overrides the output
directory (default `/output`).

The output is 477 characters in 4 paragraphs — inside the 1–1,000 limit.

## License

MIT — see [LICENSE](LICENSE).
