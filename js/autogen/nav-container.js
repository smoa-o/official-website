fetch('/tpl/nav-container.htm')
	.then(res => res.text())
	.then(html => {
		const template = document.createElement('template');
		template.innerHTML = html;

		function render() {
			document.querySelectorAll('.nav-container').forEach(item => {
				item.appendChild(template.content.cloneNode(true));
			});
		}

		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', render);
		} else {
			render();
		}
	});
