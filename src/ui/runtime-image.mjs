// PNG remains the source and fallback for generated runtime art.
export function loadRuntimeImage(image, png, {onload, onfailure} = {}) {
 const webp = png.replace(/\.png$/, '.webp');
 image.onload = onload ?? null;
 if (webp===png) {
  image.onerror=onfailure??null;
  image.src=webp;
  return;
 }
 image.onerror = () => {
  image.onerror = onfailure ?? null;
  image.src = png;
 };
 image.src = webp;
}
