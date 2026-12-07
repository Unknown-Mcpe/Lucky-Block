import {
  BlockTypes,
  Container,
  ItemStack,
  ItemTypes,
} from "@minecraft/server";
import BlockIDs from "../data/BlockIDs";
import { LootBagBanItemIds } from "../data/lootbag";

export function isBannedBlockId(blockId: string): boolean {
  return (
    BlockIDs.includes(blockId) ||
    blockId.startsWith("minecraft:element") ||
    blockId.startsWith("minecraft:light_block") ||
    blockId.includes("minecraft:hard_stained_glass_pane") ||
    blockId.includes("minecraft:hard_stained_glass")
  );
}

export function getRandomBlockId(): string | undefined {
  const allBlockIDs = BlockTypes.getAll();
  if (allBlockIDs.length === 0) return undefined;

  for (let attempt = 0; attempt < 15; attempt++) {
    const candidate =
      allBlockIDs[Math.floor(Math.random() * allBlockIDs.length)]?.id;
    if (candidate && !isBannedBlockId(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

export function getRandomItemStack(maxCount = 5): ItemStack | undefined {
  const allItems = ItemTypes.getAll();
  if (allItems.length === 0) return undefined;

  for (let attempt = 0; attempt < 15; attempt++) {
    const itemId = allItems[Math.floor(Math.random() * allItems.length)]?.id;
    if (!itemId || LootBagBanItemIds.includes(itemId)) continue;

    try {
      const stack = new ItemStack(itemId, 1);
      const count = Math.min(
        stack.maxAmount,
        Math.floor(Math.random() * maxCount) + 1
      );
      stack.amount = Math.max(1, count);
      return stack;
    } catch {
      continue;
    }
  }
  return undefined;
}

/**
 * Populates a chest or barrel container with random items from all registered ItemTypes
 * (including items from other installed addons), mimicking a loot table.
 */
export function populateContainerWithRandomLoot(
  container: Container,
  minRolls = 3,
  maxRolls = 7
): void {
  const rolls =
    Math.floor(Math.random() * (maxRolls - minRolls + 1)) + minRolls;

  for (let i = 0; i < rolls; i++) {
    const item = getRandomItemStack();
    if (!item) continue;

    const slot = Math.floor(Math.random() * container.size);
    container.setItem(slot, item);
  }
}
