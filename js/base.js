const params = new URLSearchParams(location.search);

if (navigator.language.startsWith('zh')
	&& params.get('lang') != 'zh'
	&& params.get('lang') === null)
{
	const separator = window.location.href.include('?') ? '&' : '?';
	window.location.href += `${separator}lang=zh`;
}
