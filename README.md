# The GPS Has No Idea Where You Are

![Bounty](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)
![Rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/hadiba924-prog/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)
![Reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/hadiba924-prog/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)

Entry for the [make.fun bounty "The GPS Has No Idea Where You Are"](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52): a program that writes exactly one joke line, spoken by a GPS unit to a lost driver.

## The line

> Turn right in 50 metres, then please ask the farmer on your left for directions. He looks like he knows things.

## How it works

Run `node main.ts` (Node 22 or later, standard library only — no dependencies to install). The program writes the single line above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline. A built-in guard checks the line is 1–200 characters, a single line, and not only whitespace, so the output always satisfies the bounty gate. The output is deterministic: the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
