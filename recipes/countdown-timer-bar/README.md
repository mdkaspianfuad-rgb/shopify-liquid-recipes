# Countdown Timer Bar Section

A theme section that shows a countdown bar to a real deadline, such as a sale end or a launch. The bar has a fixed 44px height, so it adds no layout shift. The digits use tabular numerals, so they do not jitter. The bar hides itself when the timer reaches zero. It uses vanilla JavaScript and needs no app.

## Install

1. Copy `sections/countdown-timer.liquid` into the `sections/` folder of your theme.
2. Open the theme editor and add the **Countdown timer** section where you want the bar.
3. Set the label and the end date in ISO format, for example `2026-07-05T23:59:00`.
4. To pin the deadline to the store timezone, add a UTC offset, for example `2026-07-05T23:59:00-05:00`.
5. For a launch page, switch the template selector to **Password** and add the same section there.
6. Set the end date two minutes ahead and watch the bar on a real phone. Make sure it disappears at zero.
7. Reload the page during the countdown and make sure nothing on the page moves.

Full walkthrough: [Shopify Countdown Timer Without an App: Copy-Paste Code (2026)](https://kaspianfuad.com/blog/shopify-countdown-timer-without-app/)
