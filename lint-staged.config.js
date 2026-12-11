export default {
  "*.{ts,tsx}": ["oxlint --fix", "prettier --write"],
  "*.{js,json,jsonc,css,html,md,yml,yaml}": "prettier --write",
}
