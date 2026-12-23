# Simply Dice: Roll Anywhere

[Download on the App Store](https://apps.apple.com/us/app/simply-dice-roll-anywhere/id6759136034)

Simply Dice is a 3D dice roller for iPhone. Tap anywhere to roll two dice, or turn on **Shake** in Settings to roll by moving your phone.

<p align="center">
  <img src="assets/roll.gif" width="250" alt="Two dice tumbling and landing on a pair of twos">
  <br><sub>One roll in the web app</sub>
</p>

## How a roll works

A tap or a shake starts a roll. While the dice are moving, the app ignores extra taps and shakes so you can’t accidentally start a second roll.

Three.js renders the dice. The app picks a random result for each die, then uses GSAP to animate it into position. With haptics on, you feel a light pulse when the roll starts and a stronger one when the dice land.

The interface uses Vue 3 and Ionic. Capacitor connects it to the iPhone’s motion sensors and haptics. Capacitor Preferences saves your sound, haptics and shake settings between sessions.

## Run locally

Use Git, Node.js 24 and npm.

```bash
git clone https://github.com/amoralesamaro/simply-dice.git
cd simply-dice
npm ci
npm test
npm run dev
```

The tests check that rapid inputs start a single roll and that tapping before the dice load leaves the next roll available.

Open the local URL that Vite prints in the terminal. You can click to roll in the browser. Use an iPhone to try the motion controls and haptics.

## Build for iPhone

Use a Mac with Xcode. The iOS project uses Firebase Analytics and expects your Firebase app’s `GoogleService-Info.plist` at `ios/App/App/GoogleService-Info.plist`. Git ignores this file.

From the project root, build the web app, sync it to iOS and open Xcode.

```bash
npm run build
npx cap sync ios
npx cap open ios
```

Select your signing team and device in Xcode, then run the app. Once signing is configured, you can also run `npx cap run ios` from the terminal.

## Project structure

- [HomePage.vue](src/views/HomePage.vue) handles taps, shakes, sound and haptic feedback.
- [useRoll.ts](src/composables/useRoll.ts) keeps taps and shakes from starting overlapping rolls.
- [ThreeDice.vue](src/components/ThreeDice.vue) renders the dice and animates each roll.
- [SettingsModal.vue](src/components/SettingsModal.vue) lets you toggle sound, haptics and shake-to-roll.
- [analytics.ts](src/services/analytics.ts) records roll and settings events on native devices.
- [capacitor.config.ts](capacitor.config.ts) configures the native app.

## License

All rights reserved.
