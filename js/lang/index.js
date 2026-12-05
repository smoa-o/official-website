params = new URLSearchParams(location.search);

let tmp = params.get('lang');
let isCh = tmp === null ? false : (tmp == 'zh');

if (isCh) {
	document.title = "SMOA：一个新兴的开源组织";
}
