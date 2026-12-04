// Path to a photo in public/images
export const img = (name) => `/images/${name}`

// Photos that also have a cut-out version (model only, transparent background)
// in public/images/cutouts. w3 is a close-up with no full model, so it has none.
const CUTOUTS = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'w1', 'w2']

// '/images/k2.jpg' -> '/images/cutouts/k2.webp', or null when there is no cut-out
export const cutoutOf = (image) => {
  const name = image.split('/').pop().replace(/\.\w+$/, '')
  return CUTOUTS.includes(name) ? `/images/cutouts/${name}.webp` : null
}
