// @ts-check

/**
 * Fiche d'un artefact.
 *
 * @typedef {object} Artifact
 * @property {number} id - Identifiant de l'artefact.
 * @property {string} name - Nom de l'artefact.
 * @property {number} power - Puissance de l'artefact.
 */

/**
 * Crée une fiche d'artefact.
 *
 * @param {number} id - Identifiant de l'artefact.
 * @param {string} name - Nom de l'artefact.
 * @param {number} power - Puissance de l'artefact.
 * @returns {Artifact} La fiche de l'artefact.
 */
export function createArtifact(id, name, power) {
  return {
    id: id,
    name: name,
    power: power,
  };
}

/**
 * Construit le libellé d'un artefact.
 *
 * @param {Artifact} artifact - Artefact dont on veut le libellé.
 * @returns {string} Le libellé au format "<name> (<power>)".
 */
export function artifactLabel(artifact) {
  const { name, power } = artifact;
  return name + " (" + power + ")";
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 *
 * @param {Artifact} artifact - Artefact d'origine (non modifié).
 * @param {number} bonus - Puissance à ajouter.
 * @returns {Artifact} Une nouvelle copie de l'artefact avec power + bonus.
 */
export function upgradeArtifact(artifact, bonus) {
  const copy = { ...artifact, power: artifact.power + bonus };
  return copy;
}

/**
 * Crée une copie archivée d'un artefact.
 *
 * @param {Artifact} artifact - Artefact d'origine (non modifié).
 * @returns {Artifact & { archived: boolean }} Une nouvelle copie de l'artefact avec la propriété archived.
 */
export function archiveArtifact(artifact) {
  const copy = { archived: true, ...artifact };
  return copy;
}

/**
 * Convertit un artefact en chaîne JSON.
 *
 * @param {Artifact} artifact - Artefact à convertir.
 * @returns {string} La représentation JSON de l'artefact.
 */
export function toJson(artifact) {
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 *
 * @param {string} text - Chaîne JSON représentant un artefact.
 * @returns {Artifact} L'artefact recréé.
 */
export function fromJson(text) {
  return JSON.parse(text);
}
