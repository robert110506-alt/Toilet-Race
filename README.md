# Toilet Race — Porcelain Sprint

A single-player, 900 m browser time trial. Steer a racing toilet down a tiled chute, dodge cones and chase a personal best. The track repeats each run so you can practice the same turns. Mystery cubes randomize the tools you get.

## Play

Open index.html in a modern browser. No installation, accounts or server required. Use A/D, the arrow keys or the on-screen arrows. Press Space or tap the middle button to use your item. The best time is stored locally when browser storage is available.

Each cone slows you for 1.15 seconds. Carry one item at a time. All three share a five-second cooldown.

| Item | Effect |
| --- | --- |
| Turbo | Boost speed for 1.6 seconds |
| Shield | Absorb one hit within four seconds |
| Grip | Steer faster for three seconds |

## Development

The simulation in engine.js runs independently of the canvas renderer and controls in game.js. Pass a random number function to Race.create to reproduce item rolls. Run the tests with Node.js 20 or newer from this directory.

```sh
node --test test.js
```

Good first experiments include adding a second course or a replay of your fastest run. When reporting a bug, include the browser, distance and item in use. This prototype has no online multiplayer or shared leaderboard.
