import icons from '@iconify-json/mdi/icons.json'

// astro-icon 0.8 non legge i pacchetti @iconify-json: cerca solo un resolver
// locale in src/icons/<pack>.ts, altrimenti usa l'API remota (api.astroicon.dev).
export default async function (name: string) {
  const icon = (icons.icons as Record<string, { body: string }>)[name]
  if (!icon) {
    throw new Error(`[mdi] Icon "${name}" not found in @iconify-json/mdi`)
  }
  const size = icons.width ?? 24
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${icons.height ?? size}">${icon.body}</svg>`
}
