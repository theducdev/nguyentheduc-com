// Thanh Zalo ghim: hiện sau khi qua nút ở đầu trang, ẩn từ phần Đức trở xuống.
const bar = document.querySelector<HTMLElement>('[data-sticky-zalo]');
const heroCta = document.querySelector<HTMLElement>('[data-hero-cta]');
const founder = document.getElementById('duc');
if (bar && heroCta && founder && 'IntersectionObserver' in window) {
	let pastHero = false;
	let atFounder = false;
	const update = () => bar.classList.toggle('is-visible', pastHero && !atFounder);
	new IntersectionObserver(([e]) => {
		pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
		update();
	}).observe(heroCta);
	new IntersectionObserver(([e]) => {
		atFounder = e.isIntersecting || e.boundingClientRect.top < 0;
		update();
	}).observe(founder);
}
