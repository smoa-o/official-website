document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.nav-container').forEach(item => {
		item.innerHTML = `
			<a href="/">
				<img src="/assets/smoa-logo-nobackground.svg" alt="SMOA Logo (No Background)">
				<b>SMOA</b>
			</a>
			<nav>
				<a href="/">Home</a>
			</nav>
		`;
	});
});
