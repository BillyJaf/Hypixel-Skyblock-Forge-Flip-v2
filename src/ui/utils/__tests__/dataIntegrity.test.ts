import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { forgeableItems } from '../forgeableItems';
import * as allIngredients from '../ingredients';
import type { IngredientItem } from '../../types/forge';

const PUBLIC_ITEMS_DIR = path.resolve(process.cwd(), 'public/items');

describe('Forge catalog data integrity', () => {
  it('has a non-empty catalog of forgeable items', () => {
    expect(forgeableItems.length).toBeGreaterThan(0);
  });

  it('has no duplicate displayName or apiName values', () => {
    const displayNames = new Set<string>();
    const apiNames = new Set<string>();

    for (const item of forgeableItems) {
      expect(
        displayNames.has(item.displayName),
        `Duplicate displayName: ${item.displayName}`
      ).toBe(false);
      displayNames.add(item.displayName);

      expect(
        apiNames.has(item.apiName),
        `Duplicate apiName: ${item.apiName}`
      ).toBe(false);
      apiNames.add(item.apiName);
    }
  });

  it('has valid secondsToForge > 0 and non-empty ingredients with quantity > 0', () => {
    for (const item of forgeableItems) {
      expect(
        item.secondsToForge,
        `${item.displayName} secondsToForge`
      ).toBeGreaterThan(0);
      expect(
        item.ingredients.length,
        `${item.displayName} ingredients`
      ).toBeGreaterThan(0);

      for (const ingredient of item.ingredients) {
        expect(
          ingredient.quantity,
          `${item.displayName} ingredient ${ingredient.item.apiName}`
        ).toBeGreaterThan(0);
      }
    }
  });

  it('has an exact case-matching .webp file in public/items/ for every ForgeItem', () => {
    const filesOnDisk = fs.readdirSync(PUBLIC_ITEMS_DIR);
    const exactFileSet = new Set(filesOnDisk);

    for (const item of forgeableItems) {
      const expectedFile = `${item.imageName}.webp`;
      expect(
        exactFileSet.has(expectedFile),
        `Missing exact case-matching image public/items/${expectedFile} for ${item.displayName}`
      ).toBe(true);
    }
  });

  it('has no orphan/unused images in public/items/', () => {
    const filesOnDisk = fs.readdirSync(PUBLIC_ITEMS_DIR);
    const referencedImages = new Set(
      forgeableItems.map((item) => `${item.imageName}.webp`)
    );

    const unusedFiles = filesOnDisk.filter(
      (file) => !referencedImages.has(file)
    );
    expect(unusedFiles).toEqual([]);
  });

  it('has no orphan/unused exported ingredients in ingredients.ts', () => {
    const usedIngredients = new Set<IngredientItem>(
      forgeableItems.flatMap((item) =>
        item.ingredients.map((ingredient) => ingredient.item)
      )
    );

    const unusedExports = Object.entries(allIngredients)
      .filter(([, value]) => !usedIngredients.has(value))
      .map(([exportName]) => exportName);

    expect(unusedExports).toEqual([]);
  });
});
