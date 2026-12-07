import {
  BlockComponentTypes,
  BlockPermutation,
  Dimension,
  type StructurePlaceOptions,
  StructureRotation,
  StructureSaveMode,
  type Vector3,
  world,
} from "@minecraft/server";
import {
  type StructureTemplate,
  VANILLA_STRUCTURES,
} from "../data/vanillaStructures";
import {
  getRandomBlockId,
  populateContainerWithRandomLoot,
} from "./randomLoot";

const ROTATIONS: readonly StructureRotation[] = [
  StructureRotation.None,
  StructureRotation.Rotate90,
  StructureRotation.Rotate180,
  StructureRotation.Rotate270,
];

const BUILTIN_TEMPLATE_MAP = new Map<string, StructureTemplate>(
  VANILLA_STRUCTURES.map((template) => [template.id, template])
);

function rotateOffset(
  offset: Vector3,
  size: Vector3,
  rotation: StructureRotation
): Vector3 {
  switch (rotation) {
    case StructureRotation.Rotate90:
      return { x: size.z - 1 - offset.z, y: offset.y, z: offset.x };
    case StructureRotation.Rotate180:
      return { x: size.x - 1 - offset.x, y: offset.y, z: size.z - 1 - offset.z };
    case StructureRotation.Rotate270:
      return { x: offset.z, y: offset.y, z: size.x - 1 - offset.x };
    case StructureRotation.None:
    default:
      return offset;
  }
}

function findSymbolOffsets(
  template: StructureTemplate,
  symbol: string
): Vector3[] {
  const offsets: Vector3[] = [];
  for (let y = 0; y < template.layers.length; y++) {
    const layer = template.layers[y];
    if (!layer) continue;

    for (let z = 0; z < layer.length; z++) {
      const row = layer[z];
      if (!row) continue;

      for (let x = 0; x < row.length; x++) {
        if (row[x] === symbol) {
          offsets.push({ x, y, z });
        }
      }
    }
  }
  return offsets;
}

function buildTemplateStructure(template: StructureTemplate): boolean {
  if (world.structureManager.get(template.id)) return true;

  try {
    const structure = world.structureManager.createEmpty(
      template.id,
      template.size,
      StructureSaveMode.Memory
    );

    const permutationCache = new Map<string, BlockPermutation>();
    for (let y = 0; y < template.layers.length; y++) {
      const layer = template.layers[y];
      if (!layer) continue;

      for (let z = 0; z < layer.length; z++) {
        const row = layer[z];
        if (!row) continue;

        for (let x = 0; x < row.length; x++) {
          const symbol = row[x];
          if (!symbol || symbol === " ") continue;

          const entry = template.legend[symbol];
          if (!entry) continue;

          const blockId = typeof entry === "string" ? entry : entry.id;
          const states = typeof entry === "string" ? undefined : entry.states;
          const cacheKey = states
            ? `${blockId}:${JSON.stringify(states)}`
            : blockId;

          let permutation = permutationCache.get(cacheKey);
          if (!permutation) {
            permutation = BlockPermutation.resolve(blockId, states);
            permutationCache.set(cacheKey, permutation);
          }

          structure.setBlockPermutation({ x, y, z }, permutation);
        }
      }
    }

    return true;
  } catch {
    return false;
  }
}

function applyRandomLootBlocks(
  template: StructureTemplate,
  dimension: Dimension,
  placeLocation: Vector3,
  rotation: StructureRotation
): void {
  if (!template.randomBlockSymbol) return;

  const offsets = findSymbolOffsets(template, template.randomBlockSymbol);
  for (const offset of offsets) {
    const randomBlockId = getRandomBlockId();
    if (!randomBlockId) continue;

    const rotated = rotateOffset(offset, template.size, rotation);
    const block = dimension.getBlock({
      x: placeLocation.x + rotated.x,
      y: placeLocation.y + rotated.y,
      z: placeLocation.z + rotated.z,
    });
    try {
      block?.setType(randomBlockId);
    } catch {
      // Keep the fallback block from the template if setType fails
    }
  }
}

function populateLootContainers(
  template: StructureTemplate,
  dimension: Dimension,
  placeLocation: Vector3,
  rotation: StructureRotation
): void {
  if (!template.lootContainers) return;

  for (const containerCfg of template.lootContainers) {
    const rotated = rotateOffset(containerCfg.offset, template.size, rotation);
    const block = dimension.getBlock({
      x: placeLocation.x + rotated.x,
      y: placeLocation.y + rotated.y,
      z: placeLocation.z + rotated.z,
    });
    const container = block?.getComponent(
      BlockComponentTypes.Inventory
    )?.container;
    if (!container) continue;

    populateContainerWithRandomLoot(
      container,
      containerCfg.minRolls,
      containerCfg.maxRolls
    );
  }
}

/**
 * Returns all available structure IDs: built-in small vanilla-style structures
 * plus any `.mcstructure` files bundled in the Behavior Pack's `structures/` folder.
 */
export function getAvailableStructureIds(): string[] {
  const ids = new Set<string>(world.structureManager.getPackStructureIds());
  for (const template of VANILLA_STRUCTURES) {
    ids.add(template.id);
  }
  return Array.from(ids);
}

/**
 * Places a specific structure at the given dimension and location using `world.structureManager`.
 */
export function spawnStructureById(
  structureId: string,
  dimension: Dimension,
  location: Vector3,
  options?: StructurePlaceOptions
): boolean {
  const template = BUILTIN_TEMPLATE_MAP.get(structureId);
  if (template && !buildTemplateStructure(template)) {
    return false;
  }

  const rotation = options?.rotation ?? StructureRotation.None;

  try {
    const placeLocation = template
      ? {
          x: location.x - Math.floor(template.size.x / 2),
          y: location.y,
          z: location.z - Math.floor(template.size.z / 2),
        }
      : location;

    world.structureManager.place(
      structureId,
      dimension,
      placeLocation,
      options
    );

    if (template) {
      applyRandomLootBlocks(template, dimension, placeLocation, rotation);
      populateLootContainers(template, dimension, placeLocation, rotation);

      if (template.spawnEntity) {
        const rotatedEntity = rotateOffset(
          template.spawnEntity.offset,
          template.size,
          rotation
        );
        dimension.spawnEntity(template.spawnEntity.id, {
          x: placeLocation.x + rotatedEntity.x + 0.5,
          y: placeLocation.y + rotatedEntity.y,
          z: placeLocation.z + rotatedEntity.z + 0.5,
        });
      }
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Spawns a random structure from the available pool (built-in vanilla-style + pack `.mcstructure`s)
 * with a random 90-degree rotation. Returns `false` if no structures are available or placement fails.
 */
export function spawnRandomStructure(
  dimension: Dimension,
  location: Vector3,
  structureIds?: readonly string[]
): boolean {
  const ids = structureIds ?? getAvailableStructureIds();
  if (ids.length === 0) return false;

  const structureId = ids[Math.floor(Math.random() * ids.length)];
  if (!structureId) return false;

  const rotation =
    ROTATIONS[Math.floor(Math.random() * ROTATIONS.length)] ??
    StructureRotation.None;

  return spawnStructureById(structureId, dimension, location, {
    rotation,
    includeBlocks: true,
    includeEntities: true,
  });
}
