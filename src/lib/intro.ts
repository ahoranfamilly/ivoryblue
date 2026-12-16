/**
 * Coordination entre l'introduction de l'accueil et le hero.
 *
 * L'introduction se joue une fois par chargement de page. Le hero attend
 * `whenIntroDone()` avant de lancer sa propre animation d'ouverture : si
 * l'introduction ne se joue pas (animations réduites, WebGL absent, retour sur
 * l'accueil sans recharger), la promesse est déjà résolue.
 */

let played = false;
let resolve: () => void = () => {};
const done = new Promise<void>((r) => {
  resolve = r;
});

export function introAlreadyPlayed() {
  return played;
}

export function finishIntro() {
  played = true;
  resolve();
}

/** Résolue à la fin de l'introduction, ou au plus tard après `timeoutMs`. */
export function whenIntroDone(timeoutMs = 12000) {
  return Promise.race([done, new Promise<void>((r) => setTimeout(r, timeoutMs))]);
}
