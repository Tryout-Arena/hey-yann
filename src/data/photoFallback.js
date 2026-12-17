// Safari can fail to load one responsive candidate on mobile. Reattempt with
// an independent, smaller asset once; don't loop if the network is offline.
export function handlePhotoFallback(event, photo) {
  const image = event.currentTarget
  if (image.dataset.fallbackTried) return
  image.dataset.fallbackTried = 'true'
  image.removeAttribute('srcset')
  image.removeAttribute('sizes')
  image.src = photo.fallback
}
