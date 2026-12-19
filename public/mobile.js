/**
 * Progressive enhancement for narrow screens:
 * - annotates Markdown tables with column labels so CSS can turn them into
 *   labelled cards on phones;
 * - tracks horizontally scrollable code blocks so CSS can show a right-edge
 *   fade only while there is more code to scroll to.
 */
(() => {
	const enhanceTables = () => {
		document.querySelectorAll('.sl-markdown-content table').forEach((table) => {
			if (table.hasAttribute('data-stacked')) return;
			const headerRow = table.querySelector('tr');
			if (!headerRow) return;
			const headers = Array.from(headerRow.children).filter(
				(cell) => cell.tagName === 'TH',
			);
			if (!headers.length) return;
			const labels = headers.map((cell) =>
				(cell.textContent || '').replace(/\s+/g, ' ').trim(),
			);
			table.querySelectorAll('tbody tr').forEach((row) => {
				Array.from(row.children).forEach((cell, index) => {
					if (cell.tagName === 'TD' && labels[index]) {
						cell.setAttribute('data-label', labels[index]);
					}
				});
			});
			table.setAttribute('data-stacked', '');
		});
	};

	const enhanceCode = () => {
		document.querySelectorAll('.sl-markdown-content pre').forEach((pre) => {
			const frame = pre.closest('.expressive-code') || pre.parentElement;
			if (!frame) return;
			const update = () => {
				const overflowing = pre.scrollWidth > pre.clientWidth + 2;
				const atEnd = pre.scrollLeft + pre.clientWidth >= pre.scrollWidth - 2;
				frame.classList.toggle('is-scrollable', overflowing);
				frame.classList.toggle('is-scroll-end', overflowing && atEnd);
			};
			if (pre.dataset.scrollBound !== '1') {
				pre.dataset.scrollBound = '1';
				pre.addEventListener('scroll', update, { passive: true });
			}
			update();
		});
	};

	const enhance = () => {
		enhanceTables();
		enhanceCode();
	};
	const schedule = () => requestAnimationFrame(enhance);
	document.addEventListener('DOMContentLoaded', schedule);
	window.addEventListener('load', schedule);
	window.addEventListener('resize', schedule);
	document.addEventListener('astro:page-load', schedule);
})();
