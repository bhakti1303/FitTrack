import { describe, it, expect } from 'vitest';
import { calculateBMR, calculateTDEE, getTargetCalories, getWeeklyWorkoutPlan } from './planLogic';

describe('planLogic', () => {
  it('calculates BMR for a male', () => {
    // 10*70 + 6.25*175 - 5*25 + 5 = 1673.75
    expect(calculateBMR({ gender: 'male', weight: 70, height: 175, age: 25 })).toBeCloseTo(1673.75);
  });

  it('calculates BMR for a female', () => {
    // 10*60 + 6.25*165 - 5*25 - 161 = 1345.25
    expect(calculateBMR({ gender: 'female', weight: 60, height: 165, age: 25 })).toBeCloseTo(1345.25);
  });

  it('applies the activity factor to get TDEE', () => {
    expect(calculateTDEE(2000, 'moderate')).toBeCloseTo(3100);
  });

  it('falls back to the sedentary factor for an unknown activity level', () => {
    expect(calculateTDEE(2000, 'unknown')).toBeCloseTo(2400);
  });

  it('adjusts target calories by goal', () => {
    expect(getTargetCalories(2000, 'weight-loss')).toBe(1600);
    expect(getTargetCalories(2000, 'weight-gain')).toBe(2400);
    expect(getTargetCalories(2000, 'maintain')).toBe(2000);
  });

  it('returns a 7-day workout plan for each goal', () => {
    expect(getWeeklyWorkoutPlan('weight-loss')).toHaveLength(7);
    expect(getWeeklyWorkoutPlan('weight-gain')).toHaveLength(7);
  });
});