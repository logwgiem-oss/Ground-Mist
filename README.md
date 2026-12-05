# Ground Mist

A Minecraft Bedrock / Education resource-pack prototype. It now includes an optional soft distance-fog preset that can be activated with the Bedrock/Education `/fog` command. This is **view-distance fog**, not true ground-hugging volumetric mist.

## Packs

- **Ground Mist RP** — includes the optional `groundmist:soft_haze` fog definition. It also contains an experimental translucent mesh asset set.
- **Ground Mist BP** — contains the earlier experimental mist-patch entity and surface spawn rules. These are not required to use the fog preset.

## Use the optional soft haze

1. Import both packs and activate **Ground Mist RP** in the world's Resource Packs.
2. Enable cheats in the world.
3. In chat, run:

   `/fog @a push groundmist:soft_haze groundmist`

4. To remove the effect, run:

   `/fog @a remove groundmist`

The fog preset uses a soft grey colour (`#C8CBCD`) and starts at 35% of the current render distance, reaching full opacity at 85%. It changes distance visibility across the view; it does not create a separate layer near the ground. The pack definition does not activate itself—you must run the command.

## Installation

1. Open the repository's **Actions** tab and select the latest **Package Minecraft Add-on** run.
2. Download the **Ground-Mist-1.0.0** artifact and extract it.
3. Open the .mcpack files with Minecraft Education to import the packs.
4. Activate **Ground Mist RP** in the world's Resource Packs list. The BP is only needed for the experimental entity prototype.

## Testing status

The fog JSON follows the documented Bedrock fog format. The pack has not been tested in-game on Minecraft Education for iPhone, so check the appearance in a copy/test world first. Fog is global distance fog and cannot independently stay low around terrain while leaving the distant sky clear.
