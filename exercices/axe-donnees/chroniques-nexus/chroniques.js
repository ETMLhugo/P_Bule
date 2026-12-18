// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   *
   * @param {string} name - Nom de la découverte.
   * @param {Date} date - Date de la découverte.
   * @param {number} importance - Niveau d'importance (4 ou plus = importante).
   */
  constructor(name, date, importance) {
    this.name = name;
    this.date = date;
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   *
   * @returns {boolean} true si l'importance est supérieure ou égale à 4, sinon false.
   */
  isImportant() {
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   *
   * @returns {number} L'année de la date de la découverte (ex. 2024).
   */
  year() {
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 *
 * @param {Date} date1 - Date de départ.
 * @param {Date} date2 - Date d'arrivée.
 * @returns {number} Le nombre de jours arrondi entre les deux dates (négatif si date2 est avant date1).
 */
export function daysBetween(date1, date2) {
  const ONE_DAY = 1000 * 60 * 60 * 24;
  const diff = date2.getTime() - date1.getTime();
  return Math.round(diff / ONE_DAY);
}

/**
 * Recherche une découverte par son nom.
 *
 * @param {Discovery[]} discoveries - Liste des découvertes.
 * @param {string} name - Nom de la découverte recherchée.
 * @returns {Discovery | undefined} La première découverte qui porte ce nom, ou undefined si aucune ne correspond.
 */
export function findDiscovery(discoveries, name) {
  return discoveries.find((discovery) => discovery.name === name);
}

/**
 * Construit un résumé d'une découverte.
 *
 * @param {Discovery} discovery - Découverte à résumer.
 * @returns {string} Le résumé au format "<nom> - <année>".
 */
export function discoverySummary(discovery) {
  return discovery.name + " - " + discovery.date.getFullYear();
}
