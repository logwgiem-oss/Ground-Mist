import { system, world } from "@minecraft/server";

const PARTICLE_ID = "groundmist:soft_mist";
const SAMPLE_COUNT = 7;
const SAMPLE_RADIUS = 13;
const SCAN_UP = 8;
const SCAN_DOWN = 22;

// Emit a few small clouds around each player. Finding the uppermost solid
// block at each sample keeps the haze close to the local terrain, including
// elevated ground and leafy canopy surfaces.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const dimension = player.dimension;
    const origin = player.location;

    for (let i = 0; i < SAMPLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * SAMPLE_RADIUS;
      const x = Math.floor(origin.x + Math.cos(angle) * distance);
      const z = Math.floor(origin.z + Math.sin(angle) * distance);
      const startY = Math.floor(origin.y + SCAN_UP);
      const endY = Math.floor(origin.y - SCAN_DOWN);

      try {
        for (let y = startY; y >= endY; y--) {
          const block = dimension.getBlock({ x, y, z });
          if (!block) continue;

          if (!block.isAir) {
            dimension.spawnParticle(PARTICLE_ID, {
              x: x + 0.5,
              y: y + 0.12,
              z: z + 0.5
            });
            break;
          }
        }
      } catch {
        // Ignore unloaded chunks and positions outside the world.
      }
    }
  }
}, 10);
