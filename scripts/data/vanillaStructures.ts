import type { Vector3 } from "@minecraft/server";

export interface LootContainerConfig {
  offset: Vector3;
  minRolls?: number;
  maxRolls?: number;
}

export type LegendEntry =
  | string
  | {
      id: string;
      states?: Record<string, string | number | boolean>;
    };

export interface StructureTemplate {
  id: string;
  size: Vector3;
  legend: Record<string, LegendEntry>;
  layers: string[][];
  randomBlockSymbol?: string;
  lootContainers?: LootContainerConfig[];
  spawnEntity?: {
    id: string;
    offset: Vector3;
  };
}

export const VANILLA_STRUCTURES: readonly StructureTemplate[] = [
  {
    id: "lucky_block:vanilla_igloo",
    size: { x: 5, y: 4, z: 5 },
    legend: {
      S: "minecraft:snow",
      P: "minecraft:packed_ice",
      I: "minecraft:ice",
      R: "minecraft:red_carpet",
      C: "minecraft:crafting_table",
      T: "minecraft:torch",
      B: "minecraft:barrel",
      ".": "minecraft:air",
    },
    layers: [
      ["SSSSS", "SPPPS", "SPRPS", "SPPPS", "SS.SS"],
      ["SSISS", "SC.TS", "S..BS", "S...S", "SS.SS"],
      ["SSSSS", "S...S", "S...S", "S...S", "SSSSS"],
      ["     ", " SSS ", " SSS ", " SSS ", "     "],
    ],
    lootContainers: [{ offset: { x: 3, y: 1, z: 2 }, minRolls: 3, maxRolls: 6 }],
  },
  {
    id: "lucky_block:vanilla_pyramid",
    size: { x: 7, y: 5, z: 7 },
    legend: {
      S: "minecraft:sandstone",
      C: "minecraft:chiseled_sandstone",
      O: "minecraft:orange_terracotta",
      B: "minecraft:blue_terracotta",
      H: "minecraft:chest",
      T: "minecraft:torch",
      "?": "minecraft:gold_block",
      ".": "minecraft:air",
    },
    layers: [
      [
        "SSSSSSS",
        "S.....S",
        "S.....S",
        "S..B..S",
        "S.....S",
        "S.....S",
        "SSS.SSS",
      ],
      [
        " SSSSS ",
        " S...S ",
        " S.T.S ",
        " S.?.S ",
        " S.H.S ",
        " SO.OS ",
        "       ",
      ],
      [
        "       ",
        " SSSSS ",
        " S...S ",
        " S...S ",
        " S...S ",
        " SSSSS ",
        "       ",
      ],
      [
        "       ",
        "       ",
        "  SCS  ",
        "  C.C  ",
        "  SCS  ",
        "       ",
        "       ",
      ],
      [
        "       ",
        "       ",
        "       ",
        "   O   ",
        "       ",
        "       ",
        "       ",
      ],
    ],
    randomBlockSymbol: "?",
    lootContainers: [{ offset: { x: 3, y: 1, z: 4 }, minRolls: 4, maxRolls: 8 }],
  },
  {
    id: "lucky_block:vanilla_pillager_tower",
    size: { x: 5, y: 7, z: 5 },
    legend: {
      C: "minecraft:cobblestone",
      L: "minecraft:dark_oak_log",
      P: "minecraft:dark_oak_planks",
      F: "minecraft:dark_oak_fence",
      H: "minecraft:chest",
      ".": "minecraft:air",
    },
    layers: [
      ["LCCCL", "C...C", "C...C", "C...C", "LC.CL"],
      ["L...L", ".....", ".....", ".....", "L...L"],
      ["LCCCL", "C...C", "C...C", "C...C", "LCCCL"],
      ["LPPPL", "PPPPP", "PPPPP", "PPPPP", "LPPPL"],
      ["FFFFF", "F.H.F", "F...F", "F...F", "FFFFF"],
      ["L...L", ".....", ".....", ".....", "L...L"],
      ["PPPPP", "PPPPP", "PPPPP", "PPPPP", "PPPPP"],
    ],
    lootContainers: [{ offset: { x: 2, y: 4, z: 1 }, minRolls: 3, maxRolls: 7 }],
    spawnEntity: {
      id: "minecraft:pillager",
      offset: { x: 2, y: 4, z: 2 },
    },
  },
  {
    id: "lucky_block:vanilla_desert_well",
    size: { x: 5, y: 5, z: 5 },
    legend: {
      S: "minecraft:sandstone",
      H: "minecraft:sandstone_slab",
      W: "minecraft:water",
      ".": "minecraft:air",
    },
    layers: [
      ["SSSSS", "SWWWS", "SWWWS", "SWWWS", "SSSSS"],
      ["SSSSS", "S...S", "S...S", "S...S", "SSSSS"],
      ["     ", " S S ", "     ", " S S ", "     "],
      ["     ", " S S ", "     ", " S S ", "     "],
      ["     ", " HHH ", " HSH ", " HHH ", "     "],
    ],
  },
  {
    id: "lucky_block:house_cabin",
    size: { x: 5, y: 5, z: 5 },
    legend: {
      L: "minecraft:oak_log",
      P: "minecraft:oak_planks",
      G: "minecraft:glass",
      C: "minecraft:crafting_table",
      F: "minecraft:furnace",
      T: "minecraft:torch",
      B: "minecraft:barrel",
      H: "minecraft:chest",
      ".": "minecraft:air",
    },
    layers: [
      ["LPPPL", "PPPPP", "PPPPP", "PPPPP", "LP.PL"],
      ["LPGPL", "PC.BL", "G...G", "PF.HL", "LP.PL"],
      ["LPPPL", "P...P", "P.T.P", "P...P", "LPPPL"],
      ["LLLLL", "LPPPL", "LPPPL", "LPPPL", "LLLLL"],
      ["     ", " PPP ", " PPP ", " PPP ", "     "],
    ],
    lootContainers: [
      { offset: { x: 3, y: 1, z: 1 }, minRolls: 3, maxRolls: 5 },
      { offset: { x: 3, y: 1, z: 3 }, minRolls: 3, maxRolls: 6 },
    ],
  },
  {
    id: "lucky_block:house_forge",
    size: { x: 6, y: 5, z: 5 },
    legend: {
      B: "minecraft:stone_bricks",
      C: "minecraft:cobblestone",
      L: "minecraft:lava",
      F: "minecraft:furnace",
      A: "minecraft:anvil",
      H: "minecraft:chest",
      P: "minecraft:oak_planks",
      "?": "minecraft:gold_block",
      ".": "minecraft:air",
    },
    layers: [
      ["BBBBBB", "BCCCCB", "BCCLCB", "BCCCCB", "BB..BB"],
      ["BBBBBB", "BF.?.B", "B....B", "BA..HB", "BB..BB"],
      ["BCCCCB", "B....B", "B....B", "B....B", "BCCCCB"],
      ["BBBBBB", "BPPPPB", "BPPPPB", "BPPPPB", "BBBBBB"],
      ["      ", " BBBB ", " BBBB ", " BBBB ", "      "],
    ],
    randomBlockSymbol: "?",
    lootContainers: [{ offset: { x: 4, y: 1, z: 3 }, minRolls: 4, maxRolls: 7 }],
  },
  {
    id: "lucky_block:trap_tnt_cage",
    size: { x: 5, y: 4, z: 5 },
    legend: {
      O: "minecraft:obsidian",
      I: "minecraft:iron_bars",
      T: "minecraft:tnt",
      P: "minecraft:stone_pressure_plate",
      "?": "minecraft:gold_block",
      ".": "minecraft:air",
    },
    layers: [
      ["OOOOO", "OTTTO", "OTTTO", "OTTTO", "OOOOO"],
      ["OIIIO", "I...I", "I.?.I", "I.P.I", "OI.IO"],
      ["OIIIO", "I...I", "I...I", "I...I", "OIIIO"],
      ["OOOOO", "OOOOO", "OOOOO", "OOOOO", "OOOOO"],
    ],
    randomBlockSymbol: "?",
  },
  {
    id: "lucky_block:trap_lava_pit",
    size: { x: 5, y: 4, z: 5 },
    legend: {
      N: "minecraft:netherrack",
      C: "minecraft:cobblestone",
      L: "minecraft:lava",
      W: "minecraft:web",
      H: "minecraft:chest",
      ".": "minecraft:air",
    },
    layers: [
      ["NNNNN", "NLLLN", "NLLLN", "NLLLN", "NNNNN"],
      ["CCCCC", "CWWWC", "CWWWC", "CWWWC", "CC.CC"],
      ["CCCCC", "C...C", "C.H.C", "C...C", "CC.CC"],
      ["     ", " C C ", "     ", " C C ", "     "],
    ],
    lootContainers: [{ offset: { x: 2, y: 2, z: 2 }, minRolls: 3, maxRolls: 6 }],
  },
  {
    id: "lucky_block:scarecrow",
    size: { x: 5, y: 8, z: 5 },
    legend: {
      F: "minecraft:farmland",
      B: "minecraft:barrel",
      W: { id: "minecraft:wheat", states: { growth: 7 } },
      M: "minecraft:mud_brick_wall",
      A: "minecraft:acacia_fence",
      L: { id: "minecraft:lantern", states: { hanging: true } },
      P: "minecraft:lit_pumpkin",
      N: "minecraft:nether_brick_slab",
      C: "minecraft:crimson_planks",
      S: "minecraft:crimson_stairs",
      K: "minecraft:crimson_fence",
    },
    layers: [
      ["FFFFF", "FFFFF", "FFBFF", "FFFFF", "FFFFF"],
      ["WWWWW", "WWWWW", "WWMWW", "WWWWW", "WWWWW"],
      ["     ", "     ", " LAL ", "     ", "     "],
      ["     ", "     ", " AAA ", "     ", "     "],
      ["     ", "     ", "  P  ", "     ", "     "],
      ["     ", " NNN ", " NNN ", " NNN ", "     "],
      ["     ", "     ", "  CS ", "     ", "     "],
      ["     ", "     ", "  K  ", "     ", "     "],
    ],
    lootContainers: [{ offset: { x: 2, y: 0, z: 2 }, minRolls: 3, maxRolls: 6 }],
  },
  {
    id: "lucky_block:deepslate_crypt",
    size: { x: 7, y: 6, z: 7 },
    legend: {
      D: "minecraft:coarse_dirt",
      B: "minecraft:deepslate_bricks",
      R: "minecraft:deepslate_brick_stairs",
      L: "minecraft:deepslate_brick_slab",
      S: "minecraft:soul_lantern",
      K: "minecraft:skeleton_skull",
      I: "minecraft:iron_bars",
      T: "minecraft:spruce_trapdoor",
      P: "minecraft:pointed_dripstone",
      X: "minecraft:deadbush",
      H: "minecraft:chest",
      "?": "minecraft:gold_block",
      ".": "minecraft:air",
    },
    layers: [
      [
        "  DDD  ",
        " DBBBD ",
        "DBBBBBD",
        "DBBBBBD",
        "DBBBBBD",
        " DDBDD ",
        "  DDD  ",
      ],
      [
        "       ",
        " BBBBB ",
        " B?H.B ",
        "IB...B ",
        "IB...B ",
        " BS.SB ",
        " P X P ",
      ],
      [
        "       ",
        " BBBBB ",
        " B...B ",
        "IB...B ",
        "IB...B ",
        " BK.KB ",
        "       ",
      ],
      [
        "       ",
        " BBBBB ",
        " BBBBB ",
        "TBBBBB ",
        "TBBBBB ",
        " BBBBB ",
        "       ",
      ],
      [
        "       ",
        "  RRR  ",
        "  BBB  ",
        "  BBB  ",
        "  BBB  ",
        "  RRR  ",
        "       ",
      ],
      [
        "       ",
        "   L   ",
        "   L   ",
        "   L   ",
        "   L   ",
        "   L   ",
        "       ",
      ],
    ],
    randomBlockSymbol: "?",
    lootContainers: [{ offset: { x: 3, y: 1, z: 2 }, minRolls: 4, maxRolls: 8 }],
  },
];
