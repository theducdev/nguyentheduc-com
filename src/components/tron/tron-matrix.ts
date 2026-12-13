// Bảng so sánh: bấm hoặc focus một dấu tích để xem các việc của phần đó; cả lưới chỉ một điểm dừng Tab (roving), mũi tên để di chuyển.
// Mở bảng hoặc đổi ngành thì cuộn ngang để cột ngành đang chọn hiện ra cạnh cột đầu ghim.
import { activeIndustry } from './tron-industry';

const details = document.querySelector<HTMLDetailsElement>('.tron-compare details');
const scroller = document.querySelector<HTMLElement>('[data-matrix-scroll]');
const detail = document.querySelector<HTMLElement>('[data-matrix-detail]');
const rows = Array.from(document.querySelectorAll<HTMLTableRowElement>('.tron-matrix tbody tr'));
const cellsOf = (row: HTMLTableRowElement) => Array.from(row.querySelectorAll<HTMLElement>('[data-cell-features]'));
const colOf = (cell: HTMLElement) => cell.closest('td')?.dataset.col;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function showActiveColumn(smooth: boolean) {
	if (!details?.open || !scroller || scroller.clientWidth === 0) return;
	const th = scroller.querySelector<HTMLElement>(`thead th[data-col="${activeIndustry()}"]`);
	const pinned = scroller.querySelector<HTMLElement>('thead th:first-child');
	if (!th || !pinned) return;
	scroller.scrollTo({ left: Math.max(0, th.offsetLeft - pinned.offsetWidth), behavior: smooth && !reduce.matches ? 'smooth' : 'auto' });
}
details?.addEventListener('toggle', () => showActiveColumn(false));
document.addEventListener('tron:industry', () => showActiveColumn(true));

// Điểm dừng Tab duy nhất của cả lưới; cập nhật khi ô được focus hoặc bấm.
let stop = document.querySelector<HTMLElement>('[data-cell-features][tabindex="0"]');
let selected: HTMLElement | null = null;
const select = (cell: HTMLElement) => {
	if (stop && stop !== cell) stop.tabIndex = -1;
	cell.tabIndex = 0;
	stop = cell;
	selected?.classList.remove('is-selected');
	cell.classList.add('is-selected');
	selected = cell;
	if (detail) detail.textContent = `${cell.dataset.cellLabel}: ${cell.dataset.cellFeatures}`;
};

rows.forEach((row, r) => cellsOf(row).forEach((cell, i, all) => {
	const moveTo = (target?: HTMLElement) => {
		if (!target) return;
		select(target);
		target.focus();
	};
	cell.addEventListener('click', () => select(cell));
	cell.addEventListener('focus', () => select(cell));
	cell.addEventListener('keydown', (e) => {
		if (e.key === 'ArrowRight') moveTo(all[i + 1]);
		else if (e.key === 'ArrowLeft') moveTo(all[i - 1]);
		else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			const step = e.key === 'ArrowDown' ? 1 : -1;
			for (let n = r + step; n >= 0 && n < rows.length; n += step) {
				const target = cellsOf(rows[n]).find((c) => colOf(c) === colOf(cell));
				if (target) { e.preventDefault(); return moveTo(target); }
			}
			return;
		} else return;
		e.preventDefault();
	});
}));
