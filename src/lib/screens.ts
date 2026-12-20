// System screenshots are served as WebP in two widths: «name.webp» (2560 px, for 2x screens and
// the full-size preview) and «name-1280.webp». Give an <img> the full file as `src` and this
// `srcset`, with a `sizes` that matches where it sits.
export function screenSrcset(src: string): string {
	return `${src.replace(/\.webp$/, '-1280.webp')} 1280w, ${src} 2560w`;
}

// English pages show screenshots of the Arabic interface until English ones exist; say so in
// the alt text and the caption.
export const ARABIC_UI_NOTE = 'The interface shown is the Arabic one.';
export function enScreenAlt(alt: string): string {
	return `${alt}. ${ARABIC_UI_NOTE}`;
}
