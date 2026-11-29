document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.nav-container').forEach(item => {
		item.innerHTML = `
			<a href="/" class="base-a">
				<img src="/assets/smoa-logo-nobackground.svg" alt="SMOA Logo (No Background)">
			</a>
			<b>SMOA</b>
			<nav>
				<a href="/" class="base-a"><b>Home</b></a>
			</nav>
		`;
	});
});
