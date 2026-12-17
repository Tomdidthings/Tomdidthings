# Mini Wars • iOS build and game checks

I developed a mobile strategy game and used Codemagic to build it from Windows for internal distribution through TestFlight. The public version includes the HTML game client, a Node.js smoke test and an example of the build configuration.

## Play locally

Open [MiniWars/index.html](MiniWars/index.html) from a downloaded copy in a WebGL-capable browser and choose a solo game. Private matches and native invitations depend on the iOS wrapper and service, which are excluded. Local progress uses a separate browser storage key.

## How do you test a randomly generated map?

Run `node tests/smoke.cjs` in this directory with Node.js 22. The test replaces browser rendering with stand-ins and runs the game rules directly.

Six size settings × two game modes × eight seeds give **96 configurations**. For each offshore rig, the test follows adjacent water and bridge tiles to check whether the connected area reaches usable land. It also checks placement rules, movement orders and rewards.

The portfolio run returned `{ count: 96, min: 4, broken: 0 }`. This checks the selected seeds. It does not measure frame rate or verify live multiplayer.

## Release process

[The example workflow](codemagic.example.yaml) separates an unsigned simulator build from the signed archive. The latter runs the smoke test, selects signing profiles, assigns a build number and exports an IPA. The private Xcode project and Apple integration are required for signing. Automatic submission is disabled in the example.
