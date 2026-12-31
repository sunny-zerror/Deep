/** Resolves when an element's CSS animation is over — at once when it has none, or is hidden */
export const animationEnd = (el) => Promise.resolve(el?.getAnimations()[0]?.finished).catch(() => {}); // cancelled: the element is gone

/**
 * Resolves when the page can be seen: once the loader's sheet has made way (components/layout/Loader.jsx),
 * or at once when there is no loader. Entrances on the first screen wait for this.
 */
export const pageUncovered = () => animationEnd(document.querySelector("[data-loader=sheet]"));
