let isCh = tmp === null ? false : (tmp == 'zh');
let tmp = params.get('lang');

document.querySelectorAll('.nav-container').forEach(item => {
	item.innerHTML = `
		<a href="/" class="base-a">
			<img src="/assets/smoa-logo-nobackground.svg" alt="SMOA Logo (No Background)">
		</a>
		<b>SMOA</b>
		<nav>
			<a href="/" class="base-a"><b>`;
	item.innerHTML += isCh ? '主页' : 'Home';
	item.innerHTML += `</b></a>
		</nav>
	`;
});
