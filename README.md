# Wallet Horoscopes for Next Week

[![make.fun · u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/pasukangaming/wallet-horoscopes/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/pasukangaming/wallet-horoscopes/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Entry for [Wallet Horoscopes for Next Week](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969) on make.fun — one line, at most 20 words, forecasting the week ahead for a crypto wallet in horoscope form.

## The line

> Next week, the stars say your wallet moons — only the coins you sold; yours flatline while you refresh anyway.

110 characters, 20 words. The horoscope opens with the stars making a promise, then the promise lands on the wrong wallet: the moon belongs to the coins already sold, while the coins still held flatline. The last beat is the ritual every holder knows — refreshing a portfolio that has nothing new to say. It is funny because it is the exact week every crypto wallet has already lived through.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` with no trailing newline, then reads the file back and verifies it holds exactly that line: a single line of 1–140 characters and at most 20 words, nothing else.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
