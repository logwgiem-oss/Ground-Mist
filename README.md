# Ground Mist

A Minecraft Bedrock / Education add-on prototype that renders soft, white-grey ground mist as animated translucent geometry. It does not use particle emitters or the vanilla fog system.

## Packs

- **Ground Mist BP** — defines a lightweight, non-colliding mist mesh entity and surface spawn rules.
- **Ground Mist RP** — supplies the translucent mesh texture, geometry, render controller, and slow drift animation.

## Intended behaviour

- Mist patches spawn on world surfaces, including suitable elevated surfaces such as treetops.
- Spawn rules have no biome, weather, or time-of-day filter, so the effect is eligible in every biome, day and night.
- Each patch is a three-layer translucent mesh that gently shifts and rotates to suggest drifting mist.
- The entity has no AI, gravity, or collision and does not change blocks, player stats, or world rules.
- A surface density limit is used to keep the number of mesh entities bounded.

## Important limitation

Bedrock's natural entity spawning is probabilistic. This no-script approach avoids relying on the Script API, but it cannot guarantee that mist is continuously present at every location or instantly follows each player. The spawn engine may leave gaps or vary the local density. Minecraft Education compatibility and the visual result still need in-game testing.

## Installation

1. Open the repository's **Actions** tab and select the latest **Package Minecraft Add-on** run.
2. Download the **Ground-Mist-1.0.0** artifact and extract it.
3. Open the two .mcpack files with Minecraft Education to import both packs.
4. Activate **Ground Mist BP** and **Ground Mist RP** in the world's Behavior Packs and Resource Packs lists.

The packaging workflow creates the two .mcpack files whenever changes are pushed to main.

## Quick visual check

With both packs active and cheats enabled, run the command: /summon groundmist:mist_patch ~ ~ ~

This places one mesh patch at the command location so its appearance can be checked independently of natural spawning.

## Testing status

The pack files are structured and checked for JSON syntax, identifiers, manifest dependency consistency, and asset references. They have not been run inside Minecraft Education, so the actual rendering, natural spawn rate, and performance are not yet confirmed.
