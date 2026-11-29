document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.nav-container').forEach(item => {
		item.innerHTML = `
			<a href="/" class="base-a">
				<img src="/assets/smoa-logo-nobackground.svg" alt="SMOA Logo (No Background)">
				&nbsp;
				<b>SMOA</b>
			</a>
			<nav>
				<a href="/" class="base-a">Home</a>
			</nav>
		`;
	});
});
