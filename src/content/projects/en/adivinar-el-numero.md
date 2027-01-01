---
title: Adivinar el número
summary: >-
  An Android game about working out a four-digit number from the clues you get after each guess.
order: 2
links:
  - label: Google Play
    url: https://play.google.com/store/apps/details?id=derivadadx.juegodelnumero
  - label: Code on GitHub
    url: https://github.com/DerivadaDX/adivinar-el-numero
---

I made this game, whose name means “Guess the Number”, in 2017. I had quit my job to land my first one as a programmer,
and while I was looking, I started learning Android. I wanted to add ads to earn some income, but I couldn’t figure out
how: back then, I didn’t know what an API was. Still, it gave me something to show in interviews.

The game generates a number with four different digits that doesn’t start with 0. After each guess, it gives me two
clues:

- **Aciertos (hits):** how many digits are in the number and in the same position.
- **Regulares (partial matches):** how many digits are in the number but in a different position.

For example, if the number is 5904 and I guess 4951, I get 1 hit (the 9) and 2 partial matches (the 4 and the 5).

![Two moments from a game: on the left, a table with the hits and partial matches for five guesses; on the right, a message showing that the number was 4085 and was guessed in six attempts.](../../../assets/adivinar-el-numero.webp)

In December 2026, I came back to it to bring it up to date and publish the code. The original project no longer built,
so I started by moving the build to current tools inside Docker. Then I added tests for the game logic and the screens.
With those in place, I migrated the code from Java to Kotlin and separated the game rules from the interface.

It works offline, asks for no permissions and has no ads. The app is only available in Spanish.
