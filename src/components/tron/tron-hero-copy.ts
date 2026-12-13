// Câu dẫn đầu trang theo ngành, viết từ các phần và mục menu thật của ngành đó trong tron-features.json.
// Thiếu câu cho một ngành thì ném lỗi ngay lúc dựng trang, không để trang hiện câu của ngành khác.
const HERO_LEADS: Record<string, string> = {
	'noi-that': 'Khách hỏi giá, hẹn khảo sát, lên báo giá, giao lệnh cho xưởng rồi theo công trình đến lúc thu tiền.',
	'ban-le': 'Mở ca, bán tại quầy, kiểm kho, tích điểm cho khách quen và chốt ca cuối ngày.',
	'phan-phoi': 'Báo giá cho đại lý, xuất kho, xếp chuyến giao hàng và theo dõi công nợ từng khách.',
	'san-xuat': 'Báo giá, nhận đơn, ra lệnh sản xuất theo định mức nguyên vật liệu, xuất kho và theo dõi hao hụt.',
	'dien-may': 'Bán thiết bị có số serial, hẹn khảo sát, lắp đặt tận nơi và bảo hành theo từng serial.',
	'dich-vu': 'Từ cơ hội đến báo giá, hợp đồng, dự án có phiếu chấm giờ, rồi hóa đơn và gói tháng.',
	spa: 'Đặt lịch hẹn, tính tiền dịch vụ và sản phẩm bán kèm tại quầy, rồi đối soát cuối ca.',
	'dao-tao': 'Từ khách hỏi khóa học, kiểm tra đầu vào, ghi danh, xếp lớp đến thu học phí theo đợt.',
};

export function heroLeadFor(code: string): string {
	const lead = HERO_LEADS[code];
	if (!lead) throw new Error(`Thiếu câu dẫn đầu trang cho ngành ${code} (tron-hero-copy.ts)`);
	return lead;
}
