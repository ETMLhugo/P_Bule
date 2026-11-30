// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 *
 * @param {string} message - Message avec lequel la promesse est résolue.
 * @returns {Promise<string>} Une promesse déjà résolue avec le message.
 */
export function createSignal(message) {
  return Promise.resolve(message);
}

/**
 * Retourne une valeur après un délai.
 *
 * @param {number} delay - Délai en millisecondes avant la résolution.
 * @returns {Promise<string>} Une promesse résolue avec la valeur une fois le délai écoulé.
 */
export function delayValue(value, delay) {
  return new Promise((resolve) => setTimeout(resolve, delay, value))
}
/**
 * Vérifie un code temporel.
 *
 * @param {string} code - Code temporel à vérifier.
 * @returns {Promise<string>} Une promesse résolue avec "Code accepté" si le code vaut "NYX",
 * sinon rejetée avec une Error "Code refusé".
 */
export function checkTemporalCode(code) {
  return new Promise((resolve, reject) => {
    if (code == "NYX") {
      resolve("Code accepté");
    } else {
      reject(new Error("Code refusé"));
    }
  });
  

}


/**
 * Prépare un message à partir d'un signal asynchrone.
 *
 * @param {string} message - Message à transmettre.
 * @returns {Promise<string>} Une promesse résolue avec "Signal : <message>".
 */
export function prepareMessage(message) {
  return createSignal(message).then((value) => {
    return "Signal : " + value;
  })
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 *
 * @param {string} code - Code temporel à vérifier.
 * @returns {Promise<string>} Une promesse toujours résolue (jamais rejetée) :
 * "Code accepté" si le code vaut "NYX", sinon "Code refusé".
 */
export function safeTemporalCode(code) {
return checkTemporalCode(code).catch((value) => {
 if (value.resolve)
  {return value;

  }else return "Code refusé";

})
}
