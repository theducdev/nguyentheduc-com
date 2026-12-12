// Chọn ảnh cho từng ngành theo hợp đồng dữ liệu và kiểm luật lúc build.
// Thiếu một điều kiện bắt buộc là build lỗi ngay, không render trang thiếu ảnh.
import { statSync } from 'node:fs';
import { join } from 'node:path';
import type {
	TronFeatures, TronFlowItem, TronImage, TronIndustry, TronIndustryView, TronRoleItem, TronScreen, TronScreens, TronShot,
} from './tron-types';

const MAX_FEATURED_PER_INDUSTRY = 4;
const INDUSTRY_COUNT = 8;
const PRINT_COUNT = 7;
const REQUIRED_PRINTS = ['bao-gia', 'hoa-don-ban-le-80mm'];
/** Mã ngành đi vào CSS, địa chỉ #nganh= và id ảnh nên chỉ nhận chữ thường và dấu gạch. */
const INDUSTRY_CODE = /^[a-z-]+$/;
/** Ảnh đầu trang là chứng từ chính của ngành: báo giá, hoặc chi tiết hóa đơn nếu ngành không có báo giá. */
const HERO_DOC_ID = /(bao-gia|chi-tiet)/;

/** File tĩnh phải khai báo bằng đường dẫn bắt đầu bằng "/" và là file thật trong public/. */
function fileExists(file: string): boolean {
	if (!file.startsWith('/') || file.includes('..')) return false;
	try {
		return statSync(join(process.cwd(), 'public', file)).isFile();
	} catch {
		return false;
	}
}

/** Ảnh og dùng bản .jpg cùng tên với bản .webp trong dữ liệu. */
export const ogImageFile = (og: TronImage) => og.file.replace(/\.webp$/, '.jpg');

/** Kiểm tính hợp lệ của một ảnh dùng trên trang. */
function checkScreen(s: TronScreen, errors: string[]) {
	const at = `ảnh ${s.id}`;
	if (!fileExists(s.file)) errors.push(`${at}: thiếu file ${s.file}`);
	if (!(s.width > 0 && s.height > 0)) errors.push(`${at}: thiếu width/height`);
	if (!s.alt?.trim()) errors.push(`${at}: thiếu alt`);
	if (!s.caption?.trim()) errors.push(`${at}: thiếu caption`);
	if (s.cropped !== true) errors.push(`${at}: chưa cắt vùng nội dung (cropped)`);
}

/** Dựng dữ liệu một ngành; thiếu ảnh đầu trang thì ghi lỗi và bỏ qua các kiểm tra sau của ngành đó. */
function viewForIndustry(ind: TronIndustry, screens: TronScreen[], errors: string[]): TronIndustryView | null {
	const mine = screens.filter((s) => s.industry === ind.code);
	const desktop = mine.filter((s) => s.device === 'desktop');
	const used = new Set<string>();

	const featuredCount = desktop.filter((s) => s.featured === true).length;
	if (featuredCount > MAX_FEATURED_PER_INDUSTRY)
		errors.push(`${ind.code}: ${featuredCount} ảnh featured, tối đa ${MAX_FEATURED_PER_INDUSTRY}`);

	const mobileFor = (d: TronScreen) => mine.find((s) => s.device === 'mobile' && s.mobileOf === d.id);
	const take = (d: TronScreen): TronShot => {
		used.add(d.id);
		const mobile = mobileFor(d);
		if (mobile) checkScreen(mobile, errors);
		return { desktop: d, mobile };
	};

	// 0. Đầu trang: chứng từ chính của ngành trong các ảnh featured (không lấy trang đầu). Có bản điện thoại thì dùng.
	const heroDoc = desktop.find((s) => s.featured === true && HERO_DOC_ID.test(s.id));
	if (!heroDoc) {
		errors.push(`${ind.code}: không có ảnh featured là báo giá hoặc chi tiết hóa đơn cho đầu trang`);
		return null;
	}
	checkScreen(heroDoc, errors);
	const hero = take(heroDoc);
	// Chi tiết hóa đơn chưa có bản điện thoại riêng (chữ không đọc được khi thu nhỏ): mượn bản điện thoại của màn danh sách hóa đơn cùng tên (id bỏ hậu tố -chi-tiet).
	if (!hero.mobile && /-chi-tiet$/.test(heroDoc.id)) {
		const list = desktop.find((s) => s.id === heroDoc.id.replace(/-chi-tiet$/, ''));
		const phone = list && mobileFor(list);
		if (phone) { checkScreen(phone, errors); hero.mobile = phone; }
		else errors.push(`${ind.code}: ảnh ${heroDoc.id} không có bản điện thoại để dùng ở đầu trang`);
	}

	// 1. Quy trình: mỗi bước đúng một ảnh desktop đã cắt và một ảnh điện thoại. Ngoại lệ duy nhất cho luật "mỗi ảnh một lần":
	// ảnh đầu trang cũng được dùng làm ảnh của bước quy trình tương ứng (dải vẫn đủ bước).
	const flow: TronFlowItem[] = [];
	for (const f of ind.flow) {
		const all = desktop.filter((s) => s.flowStep === f.step);
		if (all.some((s) => s.id === heroDoc.id)) {
			if (!hero.mobile) errors.push(`${ind.code}: bước "${f.step}" thiếu ảnh điện thoại (mobileOf=${heroDoc.id})`);
			flow.push({ step: f.step, moduleId: f.moduleId, shot: hero });
			continue;
		}
		const candidates = all.filter((s) => !used.has(s.id));
		const pick = candidates.find((s) => s.featured) ?? candidates[0];
		if (!pick) {
			errors.push(`${ind.code}: bước "${f.step}" không có ảnh desktop`);
			continue;
		}
		checkScreen(pick, errors);
		const shot = take(pick);
		if (!shot.mobile) errors.push(`${ind.code}: bước "${f.step}" thiếu ảnh điện thoại (mobileOf=${pick.id})`);
		flow.push({ step: f.step, moduleId: f.moduleId, shot });
	}
	if (flow.length === 0) errors.push(`${ind.code}: quy trình không có bước nào`);

	// 2. Vai trò: chỉ vai nào có ảnh riêng (ảnh không featured) mới có nút xem.
	const roles: TronRoleItem[] = ind.roles.map((r) => {
		const pick = desktop.find((s) => s.role === r.label && !s.featured && !used.has(s.id) && s.cropped === true);
		if (!pick) return { label: r.label, summary: r.summary };
		checkScreen(pick, errors);
		return { label: r.label, summary: r.summary, shot: take(pick) };
	});

	// 3. Ảnh featured còn lại (trang đầu của ngành).
	const extras = desktop
		.filter((s) => s.featured === true && !used.has(s.id))
		.map((s) => {
			checkScreen(s, errors);
			return take(s);
		});

	return { industry: ind, hero, flow, roles, extras };
}

/** Dựng dữ liệu hiển thị cho 8 ngành; ném lỗi gom đủ mọi vi phạm. */
export function buildIndustryViews(features: TronFeatures, data: TronScreens): TronIndustryView[] {
	const errors: string[] = [];
	if (features.industries.length !== INDUSTRY_COUNT) errors.push(`tron-features.json cần đủ ${INDUSTRY_COUNT} ngành, hiện có ${features.industries.length}`);
	const codeSeen = new Set<string>();
	for (const { code } of features.industries) {
		if (!INDUSTRY_CODE.test(code)) errors.push(`mã ngành "${code}" không hợp lệ (chỉ a-z và dấu gạch)`);
		if (codeSeen.has(code)) errors.push(`mã ngành "${code}" bị trùng`);
		codeSeen.add(code);
	}
	if (features.modules.length === 0) errors.push('tron-features.json thiếu modules');
	if (data.prints.length !== PRINT_COUNT) errors.push(`tron-screens.json cần đủ ${PRINT_COUNT} mẫu in, hiện có ${data.prints.length}`);
	for (const id of REQUIRED_PRINTS) if (!data.prints.some((p) => p.id === id)) errors.push(`thiếu mẫu in ${id}`);
	for (const p of data.prints) if (!fileExists(p.file)) errors.push(`mẫu in ${p.id}: thiếu file ${p.file}`);
	for (const [name, img] of [['hero', data.hero], ['thumbnail', data.thumbnail], ['og', data.og]] as const)
		if (!fileExists(img.file)) errors.push(`${name}: thiếu file ${img.file}`);
	if (!fileExists(ogImageFile(data.og))) errors.push(`og: thiếu file ${ogImageFile(data.og)} (ảnh chia sẻ dùng bản .jpg)`);

	const views = features.industries
		.map((ind) => viewForIndustry(ind, data.screens, errors))
		.filter((v): v is TronIndustryView => v !== null);

	// Mỗi ảnh chỉ xuất hiện một lần trên toàn trang. Ngoại lệ duy nhất: ảnh đầu trang (kể cả bản điện thoại mượn của màn hóa đơn)
	// được lặp lại ở bước quy trình của chính ngành đó; ở vai trò hay ảnh phụ thì vẫn là lỗi.
	const idsOf = (s: TronShot) => [s.desktop.id, ...(s.mobile ? [s.mobile.id] : [])];
	const seen = new Set<string>();
	for (const v of views) {
		const heroIds = new Set(idsOf(v.hero));
		const ids = [
			...idsOf(v.hero),
			...v.flow.flatMap((f) => idsOf(f.shot)).filter((id) => !heroIds.has(id)),
			...v.roles.flatMap((r) => (r.shot ? idsOf(r.shot) : [])),
			...v.extras.flatMap(idsOf),
		];
		for (const id of ids) {
			if (seen.has(id)) errors.push(`ảnh ${id} xuất hiện hơn một lần`);
			seen.add(id);
		}
	}

	if (errors.length > 0) throw new Error(`Dữ liệu trang Trọn chưa đạt hợp đồng:\n- ${errors.join('\n- ')}`);
	return views;
}

/** Phần có ở cả 8 ngành, ghi thành một dòng chung thay vì lặp ở từng ngành. */
const UNIVERSAL_MODULE_IDS = ['thu-chi', 'nhan-su', 'bao-cao'];

export function commonModuleIds(features: TronFeatures): Set<string> {
	for (const id of UNIVERSAL_MODULE_IDS) {
		const missing = features.industries.filter((i) => !i.modules.some((m) => m.moduleId === id));
		if (missing.length > 0) throw new Error(`Phần "${id}" không có ở ngành: ${missing.map((i) => i.code).join(', ')}`);
	}
	return new Set(UNIVERSAL_MODULE_IDS);
}

/** Thuộc tính data-* để nút mở hộp phóng to (Lightbox.astro đọc); ưu tiên ảnh điện thoại trên màn nhỏ. */
export function lightboxAttrs(shot: TronShot): Record<string, string | number> {
	const { desktop: d, mobile: m } = shot;
	return {
		'data-lightbox': '',
		'data-src': d.file, 'data-w': d.width, 'data-h': d.height, 'data-alt': d.alt, 'data-caption': d.caption,
		...(m ? { 'data-src-m': m.file, 'data-w-m': m.width, 'data-h-m': m.height, 'data-alt-m': m.alt } : {}),
	};
}

/**
 * Tên phần theo ngành, suy ra từ các mục menu thật của ngành đó để không lộ tên chung của phần.
 * Phần chỉ có một mục thì lấy chính mục đó ("Lịch hẹn", "Thẻ thành viên"); phần bảng giá chỉ giữ vế có mục tương ứng
 * ("Bảng giá và khuyến mãi"); các phần khác giữ tên chung.
 */
export function moduleLabel(features: TronFeatures, industry: TronIndustry, moduleId: string): string {
	const name = features.modules.find((m) => m.id === moduleId)?.name ?? moduleId;
	const list = industry.modules.find((m) => m.moduleId === moduleId)?.features ?? [];
	if (list.length === 1) return list[0];
	if (moduleId === 'bang-gia' && list.length > 1) {
		const text = list.join(' ').toLowerCase();
		const parts = name.split(/,\s*| và /).filter((p) => text.includes(p.toLowerCase()));
		if (parts.length > 0) {
			const joined = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} và ${parts[parts.length - 1]}` : parts[0];
			return joined.charAt(0).toUpperCase() + joined.slice(1);
		}
	}
	return name;
}
