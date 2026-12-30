// A tiny message bus, so anything can show a toast without passing props around.
const listeners = new Set()

export const toast = (text) => listeners.forEach((listener) => listener(text))

export function onToast(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
