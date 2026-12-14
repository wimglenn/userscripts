# Advent Of Code Easter eggs reveal

The prose in every Advent of Code puzzle has an Easter egg somewhere, which is some extra text revealed by a hover mouseover event.
They remain hidden until you've completed all stars for that year, after which they're highlighted in the prose with a dotted yellow underline.

For example, here is the highlighted Easter egg for [`--- 2026 Day 11: Sprawling Warehouse ---`](https://adventofcode.com/2026/day/11)

![2026-q11-easter-egg.png](2026-q11-easter-egg.png)

The userscript ``easter-eggs.user.js`` will highlight them immediately as you work through the days, so you don't have to go back and find them later.

# last-star-timestamp column on your private leaderboards

Here's a script for showing the time of last star on your private leaderboards. I've tried not to mess up the minimalist aesthetic of the website. It looks like this (before/after):

![last-star-ts-userscript-before-after](before-after.gif)

There are no background API requests, the time of last star information is already there in the document, although not visible by default. The userscript just adds a new column into the table to display that information.

To get this:

- Install [tampermonkey extension](https://www.tampermonkey.net/) if you don't have it already
- Click the raw button on ``leaderboard-star-ts.user.js`` or visit the direct link: https://github.com/wimglenn/userscripts/raw/master/adventofcode.com/leaderboard-star-ts.user.js
- A tampermonkey dialog should appear, on which you can click "Install"

_Note: the extra column is only available when the ``[Ordering]`` mode is using ``?order=stars``._

If you like it, please **[⬆  upvote this craft submission here](https://www.reddit.com/r/adventofcode/comments/k4emxn/advent_of_code_2020_craft_submissions_megathread/ggkfez4?utm_source=share&utm_medium=web2x&context=3)**.

## My other AoC stuff:

- [advent-of-code-data](https://github.com/wimglenn/advent-of-code-data): Get your puzzle data with a single import statement.
- [advent-of-code-wim](https://github.com/wimglenn/advent-of-code-wim): Solutions in Python, since 2015.
