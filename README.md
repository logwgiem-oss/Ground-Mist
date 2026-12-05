# Ground Mist

A Minecraft Bedrock add-on that adds subtle, gently drifting white-grey mist close to nearby terrain.

## Packs

- **Ground Mist BP** — samples nearby terrain around each player and places the mist effect.
- **Ground Mist RP** — defines the soft, translucent mist particle.

## Behaviour

- Runs continuously, day and night, without checking weather or biome.
- Places mist around players and follows the local surface height, including elevated surfaces.
- Uses a low particle count and slow upward drift for a light atmospheric haze.
- Does not alter blocks, entities, player stats, or gameplay rules.

## Installation

Import both packs into Minecraft Bedrock, then activate **Ground Mist BP** and **Ground Mist RP** in the world's Behavior Packs and Resource Packs lists.

The Behavior Pack uses the stable `@minecraft/server` Script API dependency declared in its manifest.

## Notes

This repository contains the add-on source. It has been checked for JSON syntax and pack manifest consistency; it has not been tested inside Minecraft in this environment.
