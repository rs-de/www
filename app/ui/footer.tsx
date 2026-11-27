import type { Handle } from "remix/component"

export function Footer(_handle: Handle) {
	// Rendered per request, so the year is never frozen at build time.
	return () => (
		<footer class="app-footer">
			<div class="app-footer__copyright">
				&copy;{new Date().getFullYear()} Dipl.-Math. (FH) Jochen Probst
			</div>
			<nav class="app-footer__links" aria-label="Footer">
				<a href="/blog">Blog</a>
				<a href="/imprint">Imprint</a>
				<a href="/privacy">Privacy</a>
				<a href="mailto:contact@rushsoft.de">Contact</a>
			</nav>
		</footer>
	)
}
