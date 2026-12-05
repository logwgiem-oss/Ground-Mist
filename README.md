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

1. Open the repository's **Actions** tab and select the latest **Package Minecraft Add-on** run.
2. Download the **Ground-Mist-1.0.0** artifact and extract it.
3. Open `Ground-Mist-BP.mcpack` and `Ground-Mist-RP.mcpack` with Minecraft Bedrock to import both packs.
4. Activate **Ground Mist BP** and **Ground Mist RP** in the world's Behavior Packs and Resource Packs lists.

The packaging workflow creates the two `.mcpack` files whenever changes are pushed to `main`. The Behavior Pack uses the stable `@minecraft/server` Script API dependency declared in its manifest.

## Notes

This repository contains the add-on source. It has been checked for JSON syntax and pack manifest consistency; it has not been tested inside Minecraft in this environment.
