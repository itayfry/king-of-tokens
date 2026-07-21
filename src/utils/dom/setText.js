export function setText(node, text) {
  if (node) node.textContent = text == null ? '' : String(text)
}
