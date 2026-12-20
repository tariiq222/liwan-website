// Site-wide motion: scroll entrances ([data-reveal], .mark-anim) and the pointer spotlight
// ([data-spotlight]). The `js` class on <html> is set inline in the layout head, so content
// stays visible when scripts do not run.

const reveal = new IntersectionObserver(
	(entries) => {
		for (const entry of entries) {
			if (!entry.isIntersecting) continue;
			entry.target.classList.add('is-in');
			reveal.unobserve(entry.target);
		}
	},
	{ rootMargin: '0px 0px -4% 0px', threshold: 0.01 },
);

function revealInView(root: ParentNode = document): void {
	const vh = window.innerHeight || 800;
	root.querySelectorAll<HTMLElement>('[data-reveal], .mark-anim').forEach((el) => {
		const rect = el.getBoundingClientRect();
		if (rect.top < vh && rect.bottom > 0) {
			el.classList.add('is-in');
			reveal.unobserve(el);
		}
	});
}

export function observeReveal(root: ParentNode = document): void {
	root.querySelectorAll('[data-reveal], .mark-anim').forEach((el) => reveal.observe(el));
	revealInView(root);
}

function trackSpotlight(event: PointerEvent): void {
	const card = (event.target as Element | null)?.closest<HTMLElement>('[data-spotlight]');
	if (!card) return;
	const box = card.getBoundingClientRect();
	card.style.setProperty('--mx', `${event.clientX - box.left}px`);
	card.style.setProperty('--my', `${event.clientY - box.top}px`);
}

observeReveal();
window.addEventListener('hashchange', () => requestAnimationFrame(() => revealInView()));
window.addEventListener('load', () => revealInView(), { once: true });
document.addEventListener('pointermove', trackSpotlight, { passive: true });
