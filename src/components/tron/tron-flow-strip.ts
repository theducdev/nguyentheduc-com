// Dải bước: bộ đếm "2/8" theo vị trí cuộn và nút Trước/Sau (chỉ dải đang hiện mới có kích thước).
document.querySelectorAll<HTMLElement>('[data-flow]').forEach((wrap) => {
	const strip = wrap.querySelector<HTMLElement>('.tron-flow')!;
	const steps = Array.from(strip.children) as HTMLElement[];
	const current = wrap.querySelector<HTMLElement>('[data-flow-current]')!;
	const prev = wrap.querySelector<HTMLButtonElement>('[data-flow-prev]')!;
	const next = wrap.querySelector<HTMLButtonElement>('[data-flow-next]')!;
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
	const stepLeft = (i: number) => steps[i].offsetLeft - steps[0].offsetLeft;
	const index = () => {
		if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2) return steps.length - 1;
		let best = 0;
		steps.forEach((_, i) => { if (Math.abs(stepLeft(i) - strip.scrollLeft) < Math.abs(stepLeft(best) - strip.scrollLeft)) best = i; });
		return best;
	};
	// Chỉ ghi vào DOM khi giá trị đổi, để cuộn không kéo theo ghi liên tục.
	let shown = -1;
	const sync = () => {
		if (strip.clientWidth === 0) return; // dải của ngành khác đang ẩn
		const i = index();
		if (i === shown) return;
		shown = i;
		current.textContent = String(i + 1);
		prev.disabled = i === 0;
		next.disabled = i === steps.length - 1;
	};
	const go = (delta: number) => strip.scrollTo({ left: stepLeft(Math.min(steps.length - 1, Math.max(0, index() + delta))), behavior: reduce.matches ? 'auto' : 'smooth' });
	prev.addEventListener('click', () => go(-1));
	next.addEventListener('click', () => go(1));
	let frame = 0;
	strip.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(sync); }, { passive: true });
	new ResizeObserver(sync).observe(strip); // chạy khi dải hiện ra (đổi ngành) hoặc đổi cỡ màn hình
});
