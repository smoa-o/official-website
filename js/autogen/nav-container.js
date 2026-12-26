document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.nav-container').forEach(item => {
		item.innerHTML = `
			<a href="/" class="base-a">
				<img src="/assets/smoa-logo-nobackground.svg" alt="SMOA Logo (无背景)">
			</a>
			<b>SMOA</b>
			<nav>
				<a href="/members/" class="base-a"><b>成员列表</b></a>
				<a href="/" class="base-a"><b>主页</b></a>
			</nav>
		`;
	});
});
