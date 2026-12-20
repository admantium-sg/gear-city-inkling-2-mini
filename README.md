# Gear City - Local AI Challenge

This repo contains a singlepage HTML app, rendered with local AI.

## ▶ Live demo

[Open Gear City in your browser](https://admantium-sg.github.io/gear-city-inkling-2-mini/)

No install, no build step — the page is self-contained (three.js is inlined), so you can also
download `index.html` and open it locally with a double click.

![Gear City](gear_city.png)

Inspiration: [Gear City Reddit](https://www.reddit.com/r/LocalLLaMA/comments/1yfl493/qwen435b_is_insane/)

## Technical specs

| Component | Spec |
|-----------|------|
| CPU | Ryzen 5 3600 |
| GPU | RX 9060 XT, 16 GB |
| RAM | 64 GB |

## Model specs

- Model: `unsloth/Inkling-2-Mini-GGUF`
- Quantization: `UD-IQ3_XSS`
- Harness: pi v1.10.0
- Skill: ponytail — lazy senior dev mode, level: full
- Skill: gh-pr — commit on a branch, push, open/update GitHub PR

## Prompts

Prompt 1:

  > This is a software development project using git. Make a photorealistic, single-file, self-contained HTML Three.js app of Gear City. The city is made entirely of multiple layers of gears in different sizes. Interlocking gears enable lateral and vertical motion. People, vehicles, nightlife, and shops are also key components of the city. It needs a day/night cycle.
  > First, create SPEC.md to hold all your ideas, and add to this file in incremental steps and commits. Second, using the design in SPEC.md, start developing in incremental steps and commits. Use the gh-pr skill to create a feature branch, commit, push, create a PR, review, merge, and check that the new release is there.

Prompt 2:

  > Imagine 20 other features that would make Gear City even more exciting. Put them in SPEC.md as a "New Features" section. Then build each feature one by one. Develop in incremental steps and commits. Use the gh-pr skill to create a feature branch, commit, push, create a PR, review, merge, and check that the new release is there.
