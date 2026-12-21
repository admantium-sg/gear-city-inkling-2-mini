# Gear City - Local AI Challenge

This repo contains a singlepage HTML app, rendered with local AI.

Live Demo: [Open Gear City in your browser](https://admantium-sg.github.io/gear-city-inkling-2-mini/)

![Gear City](gear_city.png)

Inspiration: [Gear City Reddit](https://www.reddit.com/r/LocalLLaMA/comments/1yfl493/qwen435b_is_insane/)

## Technical specs

| Component | Spec |
|-----------|------|
| CPU | Ryzen 5 3600 |
| GPU | RX 9060 XT, 16 GB |
| RAM | 64 GB |

## Model specs

- Unsloth: `v0.1.935-beta`
- Model: `unsloth/Inkling-2-Mini-GGUF`
- Quantization: `UD-IQ3_XSS`
- Unsloth params:

  ```c
  --n-gpu-layers all
  --n-cpu-moe 2
  --flash-attn on
  --ctx-size 81000
  --cache-type-k q8_0
  --cache-type-v q8_0
  --ubatch-size 512
  --cache-ram 1024
  ```

- Tokens: Read `298 tps`, Write `28 tps`
- Harness: pi v1.10.0
- Skill: ponytail — lazy senior dev mode, level: full
- Skill: gh-pr — commit on a branch, push, open/update GitHub PR

## Prompts

Prompt 1:

  > This is a software development project using git. Make a photorealistic, single-file, self-contained HTML Three.js app of Gear City. The city is made entirely of multiple layers of gears in different sizes. Interlocking gears enable lateral and vertical motion. People, vehicles, nightlife, and shops are also key components of the city. It needs a day/night cycle.
  First, create SPEC.md to hold all your ideas, and add to this file in incremental steps and commits. Second, using the design in SPEC.md, start developing in incremental steps and commits. Use the gh-pr skill to create a feature branch, commit, push, create a PR, review, merge, and check that the new release is there.

Prompt 2:

  > Imagine 20 other features that would make Gear City even more exciting. Put them in SPEC.md as a "New Features" section. Then build each feature one by one, and mark each completed feature in SPEC.md. Use the gh-pr skill to create a feature branch, commit, push, create a PR, review, merge, and check that the new release is there.

Prompt 3:

  > Check the source code for any bugs. Work incrementally: discover, verify, then put them in BUGS.md with name, description, and code lines. Then, read BUGS.md, and one by one, fix the bug, mark it completed in BUGS.md, and commit the source code changes (do not commit BUGS.md). Use the gh-pr skill to create a feature branch, commit, push, create a PR, review, merge, and check that the new release is there.
