export function emit(type, detail) {
  window.dispatchEvent(new CustomEvent(type, { detail }))
}
