// To add a project, add one line: [name, category, description, live URL]
[['A & J General Construction','Construction','Website for my own construction company.','https://ajgeneralconstruction.pages.dev/'],
['Leon Masonry','Masonry and remodeling','Website presenting construction and remodeling services.','https://gregorio-masonry.pages.dev/'],
['Osaka Hibachi & Sushi (demo)','Restaurant demo','A demo site showing a restaurant design, not client work.','https://osaka-hibachi-and-sushi.pages.dev/'],
['Andy Solis portfolio','Personal portfolio','My other technology work.','https://duckyandy.pages.dev/']].forEach(([n,c,d,u])=>document.getElementById('projects').insertAdjacentHTML('beforeend',`<article class="info"><div class="shot"><iframe src="${u}" title="Preview of ${n}" loading="lazy" tabindex="-1"></iframe></div><h3>${n}</h3><p><b>${c}.</b> ${d}</p><a class="btn" href="${u}" target="_blank" rel="noopener">Visit ${n}</a></article>`));
