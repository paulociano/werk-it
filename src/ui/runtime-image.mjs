// PNG remains the source and fallback for generated runtime art.
export function loadRuntimeImage(image, png, {onload, onfailure} = {}) {
 const webp = png.replace(/\.png$/, '.webp');
 image.onload = onload ?? null;
 image.onerror = () => {
  image.onerror = onfailure ?? null;
  image.src = png;
 };
 image.src = webp;
}
