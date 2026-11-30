// @ts-check


import { calculateEnergy } from "./energie";

import { multiplyEnergy } from "./energie";


import { formatResult } from "./messages";
/**
 *
 * @param {string} name nom de l energie
 * @param {number} base combien d energie il a de base
 * @param {number} bonus combien d energie il a en bonus
 * @returns {string} retourne combien l energie a d energie
 */
export function createSynthesis(name, base, bonus = 0) {
  let total = 0;
  total = calculateEnergy(base, bonus);
  return formatResult(name, total);
}


/**
 *
 * @param {string} name nom de l energie
 * @param {number} base combien d energie il a de base
 * @param {number} factor quelle est le factor de multiplication
 * @returns {string} retourne combien l energie a d energie
 */
export function createBoostedSynthesis(name, base, factor = 2) {
  let total = 0;
  total = multiplyEnergy(base, factor);
  return formatResult(name, total);
}


