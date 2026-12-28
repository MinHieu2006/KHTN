import { describe, expect, it } from 'vitest';
import {
  analyzeAtom,
  calculateDilutedPh,
  calculateSolutionMetrics,
  checkEquationBalance,
  computeBohrShells,
  evaluateMetalReaction,
  type ChemicalTerm,
} from './chemistryEngine';

describe('chemistryEngine', () => {
  it('computes Bohr electron shells accurately for Z = 1..20', () => {
    expect(computeBohrShells(1)).toEqual([1]);
    expect(computeBohrShells(6)).toEqual([2, 4]);
    expect(computeBohrShells(11)).toEqual([2, 8, 1]);
    expect(computeBohrShells(20)).toEqual([2, 8, 8, 2]);
  });

  it('identifies Carbon atom and Sodium cation correctly', () => {
    const carbon = analyzeAtom(6, 6, 6);
    expect(carbon.valid).toBe(true);
    expect(carbon.symbol).toBe('C');
    expect(carbon.name).toBe('Carbon');
    expect(carbon.massNumber).toBe(12);
    expect(carbon.charge).toBe(0);
    expect(carbon.stability).toBe('Bền');

    const naPlus = analyzeAtom(11, 12, 10);
    expect(naPlus.symbol).toBe('Na');
    expect(naPlus.charge).toBe(1);
    expect(naPlus.chargeLabel).toContain('+1');
    expect(naPlus.shells).toEqual([2, 8]);
  });

  it('detects saturation and calculates molarity & C% correctly', () => {
    const unsaturated = calculateSolutionMetrics(0.5, 1.0, 58.5, 5.4);
    expect(unsaturated.isSaturated).toBe(false);
    expect(unsaturated.molarity).toBeCloseTo(0.5, 3);
    expect(unsaturated.precipitateMoles).toBe(0);

    const saturated = calculateSolutionMetrics(3.0, 0.5, 160, 1.4);
    expect(saturated.isSaturated).toBe(true);
    expect(saturated.molarity).toBeCloseTo(1.4, 3);
    expect(saturated.precipitateMoles).toBeCloseTo(2.3, 3);
  });

  it('keeps diluted acids <= pH 7 and diluted bases >= pH 7', () => {
    expect(calculateDilutedPh(1.0, 100, 900)).toBeCloseTo(2.0, 2);
    expect(calculateDilutedPh(3.0, 1, 1_000_000)).toBeLessThanOrEqual(7.0);
    expect(calculateDilutedPh(13.0, 100, 900)).toBeCloseTo(12.0, 2);
    expect(calculateDilutedPh(11.0, 1, 1_000_000)).toBeGreaterThanOrEqual(7.0);
    expect(calculateDilutedPh(7.0, 500, 500)).toBe(7.0);
  });

  it('validates balanced and minimal chemical equation coefficients', () => {
    const reactants: ChemicalTerm[] = [
      { formula: 'H2', atoms: { H: 2 } },
      { formula: 'O2', atoms: { O: 2 } },
    ];
    const products: ChemicalTerm[] = [{ formula: 'H2O', atoms: { H: 2, O: 1 } }];

    const wrong = checkEquationBalance(reactants, products, [1, 1, 1]);
    expect(wrong.isBalanced).toBe(false);

    const nonMinimal = checkEquationBalance(reactants, products, [4, 2, 4]);
    expect(nonMinimal.isBalanced).toBe(true);
    expect(nonMinimal.isMinimal).toBe(false);

    const minimal = checkEquationBalance(reactants, products, [2, 1, 2]);
    expect(minimal.isBalanced).toBe(true);
    expect(minimal.isMinimal).toBe(true);
  });

  it('evaluates metal reactivity series reactions accurately', () => {
    expect(evaluateMetalReaction('Cu', 'HCl').reacts).toBe(false);
    expect(evaluateMetalReaction('Zn', 'HCl').reacts).toBe(true);
    expect(evaluateMetalReaction('Fe', 'CuSO4').reacts).toBe(true);
    expect(evaluateMetalReaction('Ag', 'CuSO4').reacts).toBe(false);
    expect(evaluateMetalReaction('Cu', 'AgNO3').reacts).toBe(true);
    expect(evaluateMetalReaction('Na', 'H2O').gasProduced).toBe(true);
  });
});
