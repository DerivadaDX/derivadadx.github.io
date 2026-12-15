---
title: Corne Keyboard Firmware
summary: >-
  My QMK and Vial setup for the Corne, a 42-key split mechanical keyboard.
order: 2
links:
  - label: Code on GitHub
    url: https://github.com/DerivadaDX/corne-keyboard-firmware
  - label: Firmware releases
    url: https://github.com/DerivadaDX/corne-keyboard-firmware/releases
---

I liked split keyboards the moment I saw one. I loved the idea of deciding what each key did, and learning to type on
one sounded like a fun challenge. At the time, my left hand also hurt constantly when I used a conventional keyboard.

A coworker put me in touch with [@cornekeyboard.ar](https://www.instagram.com/cornekeyboard.ar/), and we ended up buying
one each.

![My Corne with blank keycaps, pink and light blue accents, and my logo on the right display](../../../assets/corne.webp)

The keyboard came with blank keycaps. I liked the minimalist look and wanted to learn to type without looking down. I
used it every day from the start, even at work. It took me a few weeks to get used to it. It's now my main keyboard, and
my hand no longer hurts all the time.

I'm a programmer. If I can program something, I can rarely resist figuring out how. In this case, I started with
something I couldn't do in Vial: replace the image on the right OLED display with my own logo. That meant changing the
firmware. The left display still shows the active layer and the key I'm pressing.

To fit everything I need on just 42 keys, I use four layers:

- **Layer 0:** letters and everyday keys.
- **Layer 1:** the number row and its symbols, navigation, and keys like Print Screen and Caps Lock.
- **Layer 2:** function keys and special symbols.
- **Layer 3:** a numeric keypad.

I also wanted to try _Tap Dance_, a feature the original firmware didn't support. While I was getting used to the
keyboard, I tried several combinations in Vial. These days I only use one: tapping Tab works as usual, but holding it
down turns it into Right Alt, which I use to type `@`.

If I ever need another Corne, I want to set it up without starting from scratch. That's why I keep all four layers in
the repository and use Docker to build the firmware. I still have one manual step: setting up _Tap Dance_ in Vial.
