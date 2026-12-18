// @ts-check

import { calculateOutput } from "../catalyseur/catalyseur.js";

/**
 * Un réservoir d'énergie.
 * @typedef {Object} Reservoir
 * @property {string} name Nom du réservoir.
 * @property {number} capacity Quantité maximale d'énergie qu'il peut contenir.
 * @property {number} level Quantité d'énergie qu'il contient actuellement (entre 0 et `capacity`).
 * @property {number[]} history Mouvements d'énergie, du plus ancien au plus récent :
 *   positif pour un ajout, négatif pour un retrait.
 */

/**
 * Crée un réservoir vide.
 * @param {string} name Nom du réservoir.
 * @param {number} capacity Capacité maximale du réservoir.
 * @returns {Reservoir} Un nouveau réservoir, avec un niveau à 0 et un historique vide.
 */
export function createReservoir(name, capacity) {
  return {
    name: name,
    capacity: capacity,
    level: 0,
    history: [],
<<<<<<< Updated upstream
  }
=======
  };
>>>>>>> Stashed changes
}

/**
 * Remplit un réservoir sans dépasser sa capacité.
 * Le réservoir reçu est modifié : son niveau augmente et l'ajout est noté dans
 * l'historique (rien n'est noté si rien n'a pu être ajouté).
 * @param {Reservoir} reservoir Réservoir à remplir.
 * @param {number} amount Quantité à ajouter (doit être strictement positive).
 * @returns {number} Quantité réellement ajoutée (0 si le réservoir était déjà plein).
 * @throws {Error} Si `amount` est inférieur ou égal à 0.
 */
export function fillReservoir(reservoir, amount) {
<<<<<<< Updated upstream
  if (amount <= 0) {
    throw new Error("Quantité invalide");
  } else {
    if (reservoir.capacity >= (reservoir.level + amount)) {
      reservoir.level += amount;
      reservoir.history.push(amount);
      return amount;
    } else if (reservoir.capacity < (reservoir.level + amount)) {
      let added = reservoir.capacity - reservoir.level;
      reservoir.level += added;
      if (added > 0) {
        reservoir.history.push(added);
      }
      return added;
    }
  }
=======
  const alpha = createReservoir("Alpha", 100);

  if (amount <= 0) {
    return throw new Error("Quantité invalide");
  }

  alpha.level = amount + (alpha.capacity - amount);
>>>>>>> Stashed changes
}

/**
 * Vide un réservoir sans descendre sous zéro.
 * Le réservoir reçu est modifié : son niveau baisse et le retrait est noté dans
 * l'historique en négatif (rien n'est noté si rien n'a pu être retiré).
 * @param {Reservoir} reservoir Réservoir à vider.
 * @param {number} amount Quantité à retirer (doit être strictement positive).
 * @returns {number} Quantité réellement retirée (0 si le réservoir était déjà vide).
 * @throws {Error} Si `amount` est inférieur ou égal à 0.
 */
export function drainReservoir(reservoir, amount) {
  if (amount <= 0) {
    throw new Error("Quantité invalide");
  } else {
    if ((reservoir.level - amount) >= 0) {
      reservoir.level -= amount;
      reservoir.history.push(-amount);
      return amount;
    } else if ((reservoir.level - amount) < 0) {
      let removed = reservoir.level;
      reservoir.level -= removed;
      if (removed > 0) {
        reservoir.history.push(-removed);
      }
      return removed;
    }
  }
}

/**
 * Applique une fuite à plusieurs réservoirs.
 * Pour chaque réservoir, le nouveau niveau est calculé avec `calculateOutput(level, loss)`
 * et ne descend jamais sous 0. La quantité perdue est notée dans l'historique en négatif.
 * Les réservoirs reçus sont modifiés.
 * @param {Reservoir[]} reservoirs Réservoirs touchés par la fuite.
 * @param {number} loss Perte appliquée à chaque réservoir, passée à `calculateOutput`.
 * @returns {void}
 */
export function applyLeak(reservoirs, loss) {
  for (let x of reservoirs) {
    let newLevel = calculateOutput(x.level, loss);
    if (newLevel < 0) {
      newLevel = 0;
    }
    let lost = x.level - newLevel;
    x.level = newLevel;
    if (lost > 0) {
      x.history.push(-lost);
    }
  }
}

/**
 * Transfère de l'énergie d'un réservoir à un autre, avec `drainReservoir` et `fillReservoir`.
 * La quantité transférée est limitée par ce que contient `source` et par la place libre
 * dans `target`. Si rien ne peut être transféré, aucun réservoir n'est modifié.
 * Les deux réservoirs sont modifiés.
 * @param {Reservoir} source Réservoir d'où part l'énergie.
 * @param {Reservoir} target Réservoir qui reçoit l'énergie.
 * @param {number} amount Quantité qu'on veut transférer.
 * @returns {number} Quantité réellement transférée (0 si rien n'a pu l'être).
 */
export function transferEnergy(source, target, amount) {
  const free = target.capacity - target.level;
  const transfer = Math.min(amount, source.level, free);
  if (!(transfer > 0)) {
    return 0;
  }
  drainReservoir(source, transfer);
  fillReservoir(target, transfer);
  return transfer;
}

/**
 * Remet un réservoir à zéro : niveau à 0 et historique vidé (le même tableau, vidé sur place).
 * @param {Reservoir} reservoir Réservoir à remettre à zéro.
 * @returns {Reservoir} Le réservoir reçu (le même objet, pas une copie).
 */
export function resetReservoir(reservoir) {
  reservoir.level = 0;
  reservoir.history.length = 0;
  return reservoir;
}
