// Hộp phóng to: <dialog> có sẵn Esc và khoá focus; trả focus về nút mở.
// Phóng to/Thu nhỏ là nút bật tắt (aria-pressed) nên dùng được bằng bàn phím; chạm vào ảnh cũng đổi như vậy.
const box = document.getElementById('tron-lightbox') as HTMLDialogElement | null;
if (box) {
	const cap = box.querySelector<HTMLElement>('[data-lightbox-caption]')!;
	const stage = box.querySelector<HTMLElement>('[data-lightbox-stage]')!;
	const zoomBtn = box.querySelector<HTMLButtonElement>('[data-lightbox-zoom]')!;
	const small = window.matchMedia('(max-width: 639px)');

	const setZoom = (on: boolean) => {
		stage.classList.toggle('is-zoomed', on);
		zoomBtn.setAttribute('aria-pressed', String(on));
	};
	zoomBtn.addEventListener('click', () => setZoom(zoomBtn.getAttribute('aria-pressed') !== 'true'));

	document.querySelectorAll<HTMLElement>('[data-lightbox]').forEach((btn) => {
		btn.addEventListener('click', () => {
			const d = btn.dataset;
			const useMobile = small.matches && d.srcM;
			// Tạo <img> lúc mở để trang lúc tải không có ảnh rỗng.
			const img = new Image();
			img.alt = (useMobile ? d.altM : d.alt) || '';
			img.width = Number(useMobile ? d.wM : d.w) || 0;
			img.height = Number(useMobile ? d.hM : d.h) || 0;
			img.addEventListener('click', () => zoomBtn.click());
			img.src = (useMobile ? d.srcM : d.src) || '';
			stage.replaceChildren(img);
			cap.textContent = d.caption || '';
			setZoom(false);
			box.showModal();
			stage.scrollTo(0, 0); // khung cuộn giữ vị trí của ảnh trước nên đặt lại sau khi mở
		});
	});
	box.querySelector('[data-lightbox-close]')?.addEventListener('click', () => box.close());

	// Chỉ đóng khi cả lúc nhấn xuống lẫn lúc thả đều ở nền: kéo chọn chữ hay kéo ảnh rồi thả ra ngoài không làm đóng hộp.
	let downOnBackdrop = false;
	box.addEventListener('pointerdown', (e) => { downOnBackdrop = e.target === box; });
	box.addEventListener('click', (e) => {
		if (e.target === box && downOnBackdrop) box.close();
		downOnBackdrop = false;
	});
}
