// Ngành đang chọn: một nhóm radio ở đầu trang giữ trạng thái duy nhất (html[data-nganh] + địa chỉ #nganh=).
// Mọi phần theo ngành hiện/ẩn bằng CSS theo html[data-nganh]; module khác nghe sự kiện "tron:industry" để cập nhật phần riêng của mình.
const root = document.documentElement;
const radios = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="nganh"]'));
const codes = radios.map((r) => r.value);
const defaultCode = (radios.find((r) => r.defaultChecked) ?? radios[0])?.value;
const HASH = /^#nganh=([a-z-]+)$/;
const row = document.querySelector<HTMLElement>('[data-picker-row]');
const live = document.querySelector<HTMLElement>('[data-industry-live]');

const labelOf = (code: string) => radios.find((r) => r.value === code)?.nextElementSibling?.textContent?.trim() ?? code;

/** Ngành đang hiện: ngành đã chọn, hoặc ngành mặc định khi chưa ai chọn. */
export const activeIndustry = () => root.dataset.nganh ?? defaultCode;

/** Đưa chip đang chọn vào giữa hàng cuộn ngang (chỉ cuộn hàng, không cuộn trang). */
function revealChip() {
	const chip = radios.find((r) => r.checked)?.parentElement;
	if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
	row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2 });
}

/** Đổi ngành: cập nhật <html>, ô chọn, vùng đọc cho trình đọc màn hình, và (nếu người dùng chọn) địa chỉ #nganh=. */
function setIndustry(code: string, byUser: boolean) {
	if (!codes.includes(code)) return;
	const changed = activeIndustry() !== code || root.dataset.nganh === undefined;
	root.dataset.nganh = code;
	radios.forEach((r) => { r.checked = r.value === code; });
	if (byUser) history.replaceState(null, '', `#nganh=${code}`);
	if (changed && live) live.textContent = `Đang xem: ${labelOf(code)}`;
	revealChip();
	document.dispatchEvent(new CustomEvent('tron:industry', { detail: { code } }));
}

// Chọn bằng chuột, chạm hoặc phím mũi tên; "click" còn bắt cả lần bấm lại ô đang chọn (ngành mặc định cũng thành "đã chọn").
radios.forEach((r) => {
	const pick = () => r.checked && setIndustry(r.value, true);
	r.addEventListener('change', pick);
	r.addEventListener('click', pick);
});

// Mở link có sẵn mã, và theo dõi khi người dùng sửa địa chỉ hoặc bấm quay lại.
const fromHash = () => {
	const m = HASH.exec(location.hash);
	if (m) setIndustry(m[1], false);
};
// Trình duyệt có thể khôi phục ô radio cũ khi tải lại: đồng bộ lại theo html[data-nganh].
radios.forEach((r) => { r.checked = r.value === activeIndustry(); });
revealChip();
fromHash();
window.addEventListener('hashchange', fromHash);

// "Đổi ngành": cuộn về ô chọn ở đầu trang và đưa focus vào ô đang chọn, giữ nguyên #nganh=.
document.querySelectorAll<HTMLElement>('[data-change-industry]').forEach((a) => {
	a.addEventListener('click', (e) => {
		e.preventDefault();
		document.getElementById('chon-nganh')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		(radios.find((r) => r.checked) ?? radios[0])?.focus({ preventScroll: true });
	});
});
