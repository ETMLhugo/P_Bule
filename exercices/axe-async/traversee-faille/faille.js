// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 *
 * @param {() => Promise<any>} loader - Fonction asynchrone qui permet de charger le fragment.
 * @returns {Promise<any>} Le fragment chargé.
 */
export async function loadFragment(loader) {
  const result = await loader();
  return result;
}

/**
 * Charge un fragment et construit son message de statut.
 *
 * @param {() => Promise<any>} loader - Fonction asynchrone qui permet de charger le fragment.
 * @returns {Promise<string>} Le message indiquant que le fragment a été reçu.
 */
export async function fragmentStatus(loader) {
  const result = await loadFragment(loader);
  return `Fragment reçu : ${result}`;
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 *
 * @param {() => Promise<any>} loader - Fonction asynchrone qui permet de charger le fragment.
 * @returns {Promise<any|string>} Le fragment chargé ou un message d'erreur si le chargement échoue.
 */
export async function safeLoad(loader) {
  try {
    const result = await loadFragment(loader);
    return result;
  } catch (error) {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 *
 * @param {() => Promise<any>} firstLoader - Fonction asynchrone qui charge le premier fragment.
 * @param {() => Promise<any>} secondLoader - Fonction asynchrone qui charge le deuxième fragment.
 * @returns {Promise<any[]>} Un tableau contenant les deux fragments chargés.
 */
export async function loadSequence(firstLoader, secondLoader) {
  return Promise.all([loadFragment(firstLoader), loadFragment(secondLoader)]);
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 *
 * @param {() => Promise<boolean>} loader - Fonction asynchrone qui vérifie si le portail est ouvert.
 * @returns {Promise<string>} Un message indiquant si le portail est ouvert, fermé ou inaccessible.
 */
export async function openPortal(loader) {
  try {
    const result = await loadFragment(loader);
    if (result == true) {
      return "Portail ouvert";
    } else {
      return "Portail fermé";
    }
  } catch (error) {
    return "Erreur temporelle";
  }
}
