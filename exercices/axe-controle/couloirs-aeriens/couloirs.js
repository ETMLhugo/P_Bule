// @ts-check

/**
 * Nombre maximum de drones autorisés dans un même couloir.
 *
 * @type {number}
 */
export const MAX_DRONES_PER_CORRIDOR = 5;

/**
 * Valide une altitude autorisée.
 *
 * @param {number} altitude - Altitude à valider, en mètres.
 * @returns {number} L'altitude, si elle vaut 50, 100 ou 150.
 * @throws {Error} Si l'altitude n'est pas autorisée ("Altitude interdite : <altitude> m").
 */
export function validateAltitude(altitude) {
  switch (altitude) {
    case 50:
      return altitude;
    case 100:
      return altitude;
    case 150:
      return altitude;
    default:
      throw new Error(`Altitude interdite : ${altitude} m`);
  }
}

/**
 * Compte les drones présents à une altitude.
 *
 * @param {number[]} altitudes - Altitudes des drones, en mètres.
 * @param {number} altitude - Altitude à compter.
 * @returns {number} Le nombre de drones à cette altitude.
 */
export function countAtAltitude(altitudes, altitude) {
  let count = 0;
  for (const value of altitudes) {
    if (value === altitude) {
      count++;
    }
  }
  return count;
}

/**
 * Vérifie qu'un couloir ne dépasse pas sa capacité.
 *
 * @param {number[]} altitudes - Altitudes des drones, en mètres.
 * @param {number} altitude - Altitude du couloir à vérifier.
 * @returns {number} Le nombre de drones dans le couloir, s'il ne dépasse pas MAX_DRONES_PER_CORRIDOR.
 * @throws {Error} Si le couloir contient plus de MAX_DRONES_PER_CORRIDOR drones ("Collision à <altitude> m").
 */
export function checkCorridor(altitudes, altitude) {
  let count = countAtAltitude(altitudes, altitude);
  if (count > MAX_DRONES_PER_CORRIDOR) {
    throw new Error(`Collision à ${altitude} m`);
  }
  return count;
}

/**
 * Vérifie les altitudes et la capacité de tous les couloirs.
 *
 * @param {number[]} altitudes - Altitudes des drones, en mètres.
 * @returns {string} "Espace aérien sûr" si toutes les vérifications passent.
 * @throws {Error} Si une altitude est interdite (validateAltitude) ou si un couloir est saturé (checkCorridor).
 */
export function checkAirspace(altitudes) {
  const ALTCORR = [50, 100, 150];
  for (const value of altitudes) {
    validateAltitude(value);
  }
  for (const corridor of ALTCORR) {
    checkCorridor(altitudes, corridor);
  }
  return "Espace aérien sûr";
}

/**
 * Produit un rapport sans propager les erreurs de validation.
 *
 * @param {number[]} altitudes - Altitudes des drones, en mètres.
 * @returns {string} "Espace aérien sûr" si tout va bien, sinon "Alerte : <message de l'erreur>".
 */
export function airspaceReport(altitudes) {
  try {
    return checkAirspace(altitudes);
  } catch (error) {
    return "Alerte : " + error.message;
  }
}
