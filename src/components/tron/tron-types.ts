// Kiểu dữ liệu theo hợp đồng src/data/tron-features.json và tron-screens.json
// (xem plans/261212-1400-add-tron-erp-product-page/data-contract.md).
export interface TronModule { id: string; name: string; summary: string; icon: string }
export interface TronPlatformFeature { id: string; name: string; summary: string }
export interface TronMenuGroup { group: string | null; moduleId: string; items: string[] }
export interface TronIndustryModule { moduleId: string; features: string[] }
export interface TronRole { label: string; summary: string }
export interface TronFlowStep { step: string; moduleId: string }
export interface TronIndustry {
	code: string;
	label: string;
	description: string;
	menu: TronMenuGroup[];
	modules: TronIndustryModule[];
	roles: TronRole[];
	flow: TronFlowStep[];
}
export interface TronFeatures {
	generatedAt: string;
	modules: TronModule[];
	platform: TronPlatformFeature[];
	industries: TronIndustry[];
}

export interface TronImage { file: string; width: number; height: number }
export interface TronAltImage extends TronImage { alt: string }
export interface TronScreen extends TronAltImage {
	id: string;
	device: 'desktop' | 'mobile';
	industry: string | null;
	moduleId: string | null;
	role: string | null;
	flowStep: string | null;
	caption: string;
	rows: number;
	/** Một trong tối đa 4 ảnh desktop được phép hiện của ngành. */
	featured: boolean;
	/** Ảnh đã cắt vùng nội dung, chữ đọc được ở khổ 390px. */
	cropped: boolean;
	/** Chỉ ảnh mobile: id ảnh desktop mà ảnh này thay thế trên điện thoại. */
	mobileOf?: string;
}
export interface TronPrint extends TronImage { id: string; name: string }
export interface TronScreens {
	generatedAt: string;
	hero: TronAltImage;
	thumbnail: TronAltImage;
	og: TronImage;
	screens: TronScreen[];
	prints: TronPrint[];
}

/** Một ảnh trên trang: bản desktop, kèm bản điện thoại nếu có. */
export interface TronShot { desktop: TronScreen; mobile?: TronScreen }
export interface TronFlowItem { step: string; moduleId: string; shot: TronShot }
export interface TronRoleItem { label: string; summary: string; shot?: TronShot }
/** Dữ liệu đã chọn ảnh cho một ngành: mỗi ảnh chỉ xuất hiện một lần. */
export interface TronIndustryView {
	industry: TronIndustry;
	/** Ảnh đầu trang của ngành: trang chủ ngành đã cắt, kèm bản điện thoại. */
	hero: TronShot;
	flow: TronFlowItem[];
	roles: TronRoleItem[];
	/** Ảnh featured còn lại sau khi đã gán cho đầu trang, bước quy trình và vai trò (chứng từ chính). */
	extras: TronShot[];
}
