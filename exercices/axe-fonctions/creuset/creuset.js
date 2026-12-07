// @ts-check

// TODO : importer sumFragments et averageFragments depuis ../fragments-energie/fragments.js
import { sumFragments } from "../fragments-energie/fragments";
import { averageFragments } from "../fragments-energie/fragments";

/**
 * Formule composée d'un nom, d'ingrédients et de leur énergie totale.
 *
 * @typedef {object} Formula
 * @property {string} name - Nom de la formule.
 * @property {number[]} ingredients - Valeurs énergétiques des ingrédients.
 * @property {number} energy - Somme des ingrédients.
 */

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 *
 * @param {string} name - Nom de la formule.
 * @param {...number} ingredients - Valeurs énergétiques des ingrédients (nombre variable).
 * @returns {Formula} La nouvelle formule, avec son énergie totale calculée.
 */
export function createFormula(name, ...ingredients) {
  let formula = {

    name: name,
    ingredients: ingredients,
    energy: sumFragments(...ingredients),
  };

  return formula;
}

/**
 * Répartit une énergie en parts égales.
 *
 * @param {number} energy - Énergie totale à répartir.
 * @param {number} parts - Nombre de parts.
 * @returns {{ share: number, remainder: number }} La valeur entière de chaque part et l'énergie restante.
 */
export function splitEnergy(energy, parts) {
  let result = Math.floor(energy / parts)
  let split = {
    share: result,
    remainder: (energy - (result * parts)),
  };
  return split;
}

/**
 * Analyse une formule sans la modifier.
 *
 * @param {Formula} formula - Formule créée par createFormula.
 * @returns {{ name: string, count: number, min: number | null, max: number | null, average: number | null }}
 * Un nouvel objet avec le nom, le nombre d'ingrédients, le minimum, le maximum et la moyenne
 * (min, max et average valent null si la formule n'a aucun ingrédient).
 */
export function analyzeFormula(formula) {
  const ingredients = formula.ingredients;

  // Cas de la formule vide
  if (ingredients.length === 0) {
    return { name: formula.name, count: 0, min: null, max: null, average: null };
  }

  // Min et max avec for...of
  let min = ingredients[0];
  let max = ingredients[0];
  for (const value of ingredients) {
    if (value < min) {
      min = value;
    }
    if (value > max) {
      max = value;
    }
  }

  return {
    name: formula.name,
    count: ingredients.length,
    min: min,
    max: max,
    average: averageFragments(...ingredients),
  };
}



/**
 * Compare l'énergie de deux formules.
 *
 * @param {Formula} first - Première formule.
 * @param {Formula} second - Deuxième formule.
 * @returns {{ strongest: string | null, gap: number }} Le nom de la formule la plus énergétique
 * (null en cas d'égalité) et l'écart d'énergie entre les deux.
 */
export function compareFormulas(first, second) {

  let gap;
  let strongest;

  if (first.energy == second.energy) {
    gap = 0;
    strongest = null;
  } else {
    gap = Math.abs(first.energy - second.energy);
    if (first.energy > second.energy) {
      strongest = first.name;
    } else strongest = second.name;

  }
  return {
    strongest: strongest,
    gap: gap,
  }

}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 *
 * @param {string} name - Nom de la nouvelle formule.
 * @param {Formula} first - Première formule.
 * @param {Formula} second - Deuxième formule.
 * @returns {Formula} Une nouvelle formule avec les ingrédients de first puis ceux de second.
 */
export function fuseFormulas(name, first, second) {
  return createFormula(name, ...first.ingredients, ...second.ingredients);
  
}