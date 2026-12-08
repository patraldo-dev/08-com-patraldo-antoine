// IWSDK is browser-only (WebXR + WebGL), but it is imported dynamically inside
// onMount, so it never runs in the Worker and this route can be server-rendered:
// without SSR the page reached search engines with no <title> at all.
export const prerender = false;
