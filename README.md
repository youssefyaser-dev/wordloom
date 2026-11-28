# Wordloom

Guess the five letter word in six tries. Green is right, amber is in the word elsewhere, gray is not in it. The answer changes each day.

![Wordloom](docs/screenshots/game.png)

## Scoring
`src/words.js` marks exact matches first, then marks the remaining letters as present only as often as the answer still has them, so a doubled letter in a guess is never over-counted. The hint button filters the word list by every past result and suggests words that use the most common remaining letters.

## Tests
List hygiene, duplicate letter cases, consistency of feedback, filtering after one and two guesses, suggestions, keyboard colors, the daily word and win or loss detection.

## Run
```
npm test
npm start   # http://localhost:8818
```
