// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 *
 * @param {string[]} inventory - Inventaire à modifier (modifié directement).
 * @param {string} artifact - Artefact à ajouter à la fin.
 * @returns {string[]} L'inventaire, avec l'artefact ajouté à la fin.
 */
export function addArtifact(inventory, artifact) {
   inventory.push(artifact);
   return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 *
 * @param {string[]} inventory - Inventaire à modifier (modifié directement).
 * @returns {string | undefined} L'artefact retiré, ou undefined si l'inventaire était vide.
 */
export function removeLastArtifact(inventory) {
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 *
 * @param {string[]} inventory - Inventaire à modifier (modifié directement).
 * @param {number} index - Position de l'artefact à remplacer.
 * @param {string} artifact - Nouvel artefact.
 * @returns {string[]} L'inventaire modifié.
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory.splice(index, index, artifact);
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 *
 * @param {string[]} inventory - Liste des artefacts.
 * @param {string} name - Nom de l'artefact recherché.
 * @returns {string | undefined} Le premier artefact strictement égal à name, ou undefined s'il n'est pas trouvé.
 */
export function findArtifact(inventory, name) {
  return inventory.find((item) => item === name );
}

/**
 * Normalise le nom d'un artefact.
 *
 * @param {string} name - Nom à normaliser.
 * @returns {string} Le nom sans espaces au début et à la fin, en minuscules.
 */
export function normalizeArtifactName(name) {
   return name.trim().toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 *
 * @param {string} code - Code à vérifier.
 * @returns {boolean} true si le code commence par "ARC-", sinon false.
 */
export function isArchiveCode(code) {
  return code.startsWith("ARC-");
}