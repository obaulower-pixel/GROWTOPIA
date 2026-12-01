(function(G){
const e=G.esc,rg=()=>G.db.products.filter(p=>p.g==='rgt'&&p.on);
const row=p=>{const L=G.lim(p.code),u=G.unit(p);return `<div class="rg2">${G.art(p.code,44)}<b>1 ${e(u)}</b><span class="pr">${p.nb?'No Buy':G.rp(p.price)}</span><small>${p.nb?'Tidak dijual.':L.min>1?`Minimal beli ${L.min} ${e(u)} (${G.rp(L.min*p.price)}).`:'Tanpa minimal pembelian.'}</small></div>`};
G.pages.rgt=()=>{const l=rg();
return `<section class="panel rgh"><div class="artrow">${G.art('RBGL',72)}${G.art('RDL',72)}</div><div><h1>GROWTOPIA ASLI (RGT)</h1><p class="mu">Harga Diamond Lock dan Blue Gem Lock Growtopia asli. Bayar lewat QRIS, admin mengirim ke GrowID dan world kamu.</p></div></section><section class="panel"><h2>Daftar Harga</h2><div class="rate">${l.map(row).join('')||'<p class="mu">Belum ada harga.</p>'}</div><p class="mu note">100 DL = 1 BGL. Harga per 1 lock, diatur admin di Admin &gt; Products &amp; Stock (section RGT).</p></section><h2 class="sec">Beli</h2><div class="grid">${l.map(G.card).join('')||'<div class="panel empty">Belum ada produk RGT.</div>'}</div>`};
})(GB);
