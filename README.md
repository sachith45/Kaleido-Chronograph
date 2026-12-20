# Kaleido Chronograph

A dependency-free HTML5 Canvas stained-glass strategy puzzle.

## Run

Open `index.html` directly in a modern browser, or use VS Code Live Server. No build step or package installation is required.

## Controls

- Click a node to select it.
- Arrow keys move the test-layout node: Left/Right change slot, Up/Down change rail.
- Tab / Shift+Tab cycles test-layout node selection.
- Gameplay rotation buttons or R realign; S splits the selected shard.
- Sync relay: `Sync relay` button.
- P or Escape pauses/resumes.
- Main menu has Play, Continue, and Level Select.

## Rules

- Nodes have charges and occupy rail slots.
- Identically charged nodes cannot share a rail.
- A split shard keeps its charge and receives a unique ID; invalid/conflicting splits are rejected.
- Relays require the target charge, rail, and sector at the staggered beat.
- Level 3 and later enforce correct relay sequence.
- Sync attempts are only valid in the visible central timer success window.
- Failed sync attempts and exhausted moves can cause Game Over.

## State and progress

The Continue action uses the `kaleidoContinue` localStorage value. Restart resets the current level immediately.
