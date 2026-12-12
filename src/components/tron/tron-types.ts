// Kiểu dữ liệu theo hợp đồng src/data/tron-features.json và tron-screens.json.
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

const MODULE_EMOJI: Record<string, string> = {
	handshake: '🤝', 'calendar-check': '📅', store: '🏪', tags: '🏷️', 'shopping-cart': '🛒',
	package: '📦', truck: '🚚', factory: '🏭', 'hard-hat': '🏗️', wrench: '🔧', users: '👥',
	'graduation-cap': '🎓', wallet: '💰', 'user-round': '🧑‍💼', 'chart-column': '📊',
};
/** Icon lucide → emoji trang trí; tên lạ dùng biểu tượng chung. */
export const moduleEmoji = (icon: string): string => MODULE_EMOJI[icon] ?? '🧩';

/** Màn hình đại diện để cuộn tới cho một module (ưu tiên ảnh máy tính). */
export function screenForModule(screens: TronScreen[], moduleId: string): TronScreen | undefined {
	const list = screens.filter((s) => s.moduleId === moduleId && s.industry);
	return list.find((s) => s.device === 'desktop') ?? list[0];
}
