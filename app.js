'use strict';
const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>
/* ===== TAMPILAN KACA ===== */
:root{--s1:#2a78d6;--s2:#eb6834;--s3:#1baf7a;--s4:#eda100;--s5:#4a3aa7}
body{background:radial-gradient(circle at 10% 15%,#bfdbfe 0,transparent 45%),radial-gradient(circle at 95% 45%,#c7d2fe 0,transparent 40%),radial-gradient(circle at 20% 85%,#bae6fd 0,transparent 45%),#eef4ff;background-attachment:fixed;min-height:100vh}
.card{background:rgba(255,255,255,.66);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);border:1px solid rgba(255,255,255,.85);box-shadow:0 8px 28px rgba(30,64,175,.1)}
nav{left:10px;right:10px;bottom:calc(8px + env(safe-area-inset-bottom));padding:9px 4px;border:1px solid rgba(255,255,255,.9);border-radius:24px;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 8px 28px rgba(30,64,175,.16);max-width:540px;margin:0 auto}
.hero .big{font-size:34px;margin:2px 0 6px}
.chip{display:inline-block;font-size:11px;font-weight:700;border-radius:20px;padding:3px 8px;margin-top:5px}
.chip.up{background:#d1fae5;color:#065f46}.chip.down{background:#fee2e2;color:#991b1b}
.chart svg{width:100%;display:block;overflow:visible}
.chart text{font-size:9px;fill:var(--abu)}.chart text.on{fill:var(--teks);font-weight:700}.chart .g{stroke:#cbd5e1;stroke-width:.6}
.chart .hit{fill:transparent;cursor:pointer}.chart .hit2{cursor:pointer}
.tip{font-size:12px;font-weight:600;color:var(--biru);margin:-4px 0 10px;min-height:1.4em}
.leg{display:flex;gap:14px;font-size:12px;margin-bottom:8px}.leg i,.dl i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
.donut{display:flex;gap:14px;align-items:center}.donut svg{width:130px;flex:none}.donut>div{flex:1;min-width:0}
.donut .tot{font-size:13px;font-weight:700;fill:var(--teks)}
.dl{display:flex;align-items:center;font-size:12px;padding:4px 0}.dl span{flex:1}
.meter{height:14px;background:#dbeafe;border-radius:10px;overflow:hidden;margin-bottom:6px}.meter i{display:block;height:100%;background:var(--s1);border-radius:10px}
details summary{display:flex;justify-content:space-between;align-items:center;gap:10px;cursor:pointer;list-style:none;min-height:32px}
details summary::-webkit-details-marker{display:none}details summary h2{margin:0}details summary b{white-space:nowrap}details summary b::after{content:" ▾";color:var(--biru)}details[open] summary b::after{content:" ▴"}details[open] summary{margin-bottom:12px}
.mini{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.mini b{display:block;font-size:13px;margin-top:2px}
.b_k{display:flex;align-items:center;gap:8px;margin:8px 0 0;font-size:13px}.brg .b_k input{width:22px;height:22px;min-height:0;flex:none;margin:0;padding:0}
.hero details summary{display:block;min-height:0}.hero details summary b{white-space:normal}.hero details summary b::after,.alok summary::after{content:none}
.hero .tap{font-size:12px;color:var(--biru);margin-top:2px}.hero .kec{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 0 12px;font-size:13px}
.alok summary b::after{content:none!important}.alr{display:grid;grid-template-columns:.8fr 1fr 1fr 1fr;gap:4px;align-items:end}.alr b{display:block;font-size:12.5px;margin-top:2px;white-space:nowrap;letter-spacing:-.2px}.alr .sub{font-size:11px;white-space:nowrap}.alok .mini b{font-size:14px}.alok details summary{display:block}
#bulanLabel{position:relative}#bulanLabel input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px}
.rr summary{padding:11px 0;border-bottom:1px solid var(--garis);min-height:0}.rr summary>span:last-child{font-weight:700}.rr summary>span:last-child::after{content:' ▾';color:var(--biru);font-weight:400}.rr[open] summary{margin-bottom:4px}.rr[open] summary>span:last-child::after{content:' ▴'}.rr .item{padding-left:10px}
.grid>*:last-child:nth-child(odd){grid-column:1/-1}
.hero summary{position:relative}.hero .beras{position:absolute;top:0;right:0;font-size:11px;font-weight:700;color:var(--biru);background:rgba(37,99,235,.1);padding:3px 8px;border-radius:99px}.hero .akt{font-size:12px;color:var(--abu,#64748b);margin-top:2px;cursor:pointer}.hero .akt b{color:inherit;letter-spacing:1px}
</style>`);
const KEY='bukuwarung.v1';
// Nilai awal. Semua bisa diubah di menu Atur.
const DEF={sisihan:750000,pUntung:2,pOps:5,dasar:'omzet',grosir:300000,saldoGrosir:0,sewa:25000000,sewaBulan:5,opsMulai:'2026-06-01',gaji:3000000,wifi:200000,listrik:700000,pBonus:2,thrKaryawan:1000000,thrPelanggan:500000,saldoTabungan:0,saldoOps:0,omzetAwal:0,bebas500:true,emas:0,stok:0,kas:0,piutang:0,utang:0};
let db={records:{},set:{...DEF},setAt:0,setDirty:false,url:'',token:'',pin:'',lastSync:0};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)db={...db,...s,set:{...DEF,...s.set}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast('Gagal menyimpan, memori penuh')}};

// Aturan baru: 2% dan 5% dihitung dari total penjualan (sejak November 2026)
if(!db.v2){
  db.v2=1;db.set.dasar='omzet';
  if(db.setAt){db.setAt=Date.now();db.setDirty=true}
  for(const r of Object.values(db.records))if(r.type==='harian'&&r.base==='sisihan'&&r.date>='2026-11-01'){r.base='omzet';r.updatedAt=Date.now();r.dirty=true}
  save();
}

const rp=n=>(n<0?'-':'')+'Rp'+Math.abs(Math.round(n)).toLocaleString('id-ID');
const num=v=>Number(String(v).replace(/\D/g,''))||0;
const ribu=n=>n?Number(n).toLocaleString('id-ID'):'';
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const tgl=s=>new Date(s+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short'});
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const CAT={ops:'Biaya operasional',rumah:'Kebutuhan rumah (barang warung)',modal:'Belanja pakai tabungan modal',beli:'Belanja barang tambahan',grosir:'Bayar setoran ke grosir',masuk:'Pemasukan lain'};

let hariLihat=(()=>{const d=new Date(today()+'T12:00');d.setDate(d.getDate()-1);return d.toISOString().slice(0,10)})();
let month=hariLihat.slice(0,7),page='home',mode='harian',editing=null,formDate=today();

const all=()=>Object.values(db.records).filter(r=>!r.deleted);

/* ===== RUMUS ===== */
function bagi(r){
  const dasar=r.base==='omzet'?r.sales:r.setaside;
  const untung=Math.round(dasar*r.pProfit/100), ops=Math.round(dasar*r.pOps/100);
  return {untung,ops,tabung:r.setaside-untung-ops};
}
function rekap(list){
  const t={omzet:0,lain:0,belanja:0,opsPakai:0,modalPakai:0,rumah:0,grosir:0,grosirBayar:0,sisih:0,untung:0,opsJatah:0,tabung:0};
  for(const r of list){
    if(r.type==='harian'){const b=bagi(r);t.omzet+=r.sales;t.belanja+=r.purchase;t.rumah+=r.home;t.grosir+=r.grosir||0;t.sisih+=r.setaside;t.untung+=b.untung;t.opsJatah+=b.ops;t.tabung+=b.tabung}
    else if(r.cat==='ops')t.opsPakai+=r.amount;
    else if(r.cat==='rumah')t.rumah+=r.amount;
    else if(r.cat==='modal')t.modalPakai+=r.amount;
    else if(r.cat==='beli')t.belanja+=r.amount;
    else if(r.cat==='masuk')t.lain+=r.amount;
    else if(r.cat==='grosir')t.grosirBayar+=r.amount;
  }
  t.masuk=t.omzet+t.lain;
  t.keluar=t.belanja+t.opsPakai+t.modalPakai+t.grosirBayar;
  t.bersih=t.untung-t.rumah;
  return t;
}
function pajakTahun(y){
  let kum=db.set.omzetAwal&&y===today().slice(0,4)?db.set.omzetAwal:0;
  const bebas=db.set.bebas500?500e6:0, rows=[];
  for(let m=1;m<=12;m++){
    const key=y+'-'+String(m).padStart(2,'0');
    const o=rekap(all().filter(r=>r.date.startsWith(key))).omzet;
    const kena=Math.max(0,kum+o-bebas)-Math.max(0,kum-bebas);
    kum+=o;rows.push({m,o,kum,pajak:Math.round(kena*.005)});
  }
  return rows;
}

/* ===== DAFTAR BELANJA ===== */
const qty=v=>Math.max(0,parseFloat(String(v).replace(',','.'))||0);
const isiItem=r=>{try{return JSON.parse(r.items)}catch(e){return[]}};
// kas laci: saldo dana dikurangi belanja yang dibayar pakai kas kemarin
const isMeta=i=>i.dana!==undefined||i.beras!==undefined||i.bp!==undefined;
const bpDari=r=>{const m=r?isiItem(r).find(i=>i.bp!==undefined):null;return m?m.bp:[]};
const berasRow=i=>`<div class="brs" style="display:flex;gap:8px;margin:6px 0"><input class="s_n" style="flex:2" placeholder="Keterangan (mis. beli beras 50 kg)" value="${esc(i.n)}"><input class="s_h rp" style="flex:1" inputmode="numeric" placeholder="Jumlah" value="${ribu(i.h)}"><button type="button" class="b_x" aria-label="Hapus">✕</button></div>`;
const berasDari=r=>{const m=r?isiItem(r).find(i=>i.beras!==undefined):null;return m?m.beras:0};
let aktBuka=false;
const kas=r=>{const a=r?isiItem(r):[],d=a.find(i=>i.dana!==undefined);if(!d)return null;const k=jumlah(a.filter(i=>i.k));const lebih=Math.max(0,k-d.dana);return{dana:d.dana,k,lebih,sisa:d.sisa!==undefined?d.sisa:Math.max(0,d.dana-k)}};
const pakaiKas=r=>{const c=kas(r);return c?c.k-c.lebih:jumlah(isiItem(r).filter(i=>i.k))};
let manualSales=false,sisaManual=false,sisaKemarin=null;
const parseItems=r=>{try{const a=JSON.parse(r.items).filter(i=>!isMeta(i));if(a.length)return a}catch(e){}return r&&r.purchase?[{n:'',q:1,h:r.purchase}]:[{n:'',q:1,h:0}]};
const itemRow=i=>`<div class="brg"><input class="b_n" placeholder="Nama barang" aria-label="Nama barang" value="${esc(i.n)}">
<div class="b_bawah"><input class="b_q" inputmode="decimal" aria-label="Jumlah" value="${String(i.q).replace('.',',')}"><span>×</span><input class="b_h rp" inputmode="numeric" placeholder="Harga satuan" aria-label="Harga satuan" value="${ribu(i.h)}"><button type="button" class="b_x" aria-label="Hapus barang">✕</button></div>
<div class="b_sub"></div><label class="b_k"><input type="checkbox" class="b_kas" ${i.k?'checked':''}> Dibayar pakai kas kemarin</label></div>`;
const readItems=()=>[...document.querySelectorAll('.brg')].map(e=>({n:e.querySelector('.b_n').value.trim(),q:qty(e.querySelector('.b_q').value),h:num(e.querySelector('.b_h').value),...(e.querySelector('.b_kas').checked?{k:1}:{})}));
const jumlah=a=>a.reduce((s,i)=>s+Math.round(i.q*i.h),0);

/* ===== RENCANA BIAYA TETAP ===== */
function rencana(m){
  const s=db.set, bonus=Math.round(Math.max(0,m.opsJatah-m.opsPakai)*s.pBonus/100);
  const baris=[['Gaji karyawan',s.gaji],['Listrik',s.listrik],['WiFi & teknisi',s.wifi],['Sewa toko (1/12)',Math.round(s.sewa/12)],['THR karyawan (1/12)',Math.round(s.thrKaryawan/12)],['THR pelanggan (1/12)',Math.round(s.thrPelanggan/12)],[`Bonus ${s.pBonus}% dari sisa`,bonus]];
  return {baris,total:baris.reduce((a,b)=>a+b[1],0)};
}
// Saldo operasional dihitung sejak tanggal opsMulai (tabungan sebelumnya sudah habis)
function saldoOps(sebelum){
  const t=rekap(all().filter(r=>r.date>=db.set.opsMulai&&(!sebelum||r.date<sebelum)));
  return db.set.saldoOps+t.opsJatah-t.opsPakai;
}
function sewaPerBulan(){
  // bulan tersisa dihitung dari bulan ini sampai sebulan sebelum jatuh tempo
  const s=db.set, sisa=((s.sewaBulan-Number(today().slice(5,7))+12)%12)||1;
  // terkumpul = sisa operasional sampai akhir bulan lalu
  const ada=Math.max(0,saldoOps(today().slice(0,7)+'-01'));
  return {sisa,ada,per:Math.ceil(Math.max(0,s.sewa-ada)/sisa)};
}

/* ===== GRAFIK ===== */
const kartu=(judul,ket,isi)=>`<div class="card chart"><h2>${judul} <span class="sub">${ket}</span></h2><div class="tip" aria-live="polite">Ketuk grafik untuk melihat angka</div>${isi}</div>`;
const legenda=a=>`<div class="leg">${a.map(([c,n])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`;
const jt=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?0:1).replace('.',',')+' jt':Math.round(n/1e3)+' rb';
const rangka=(max,isi)=>`<svg viewBox="0 0 320 150">${[1,.5,0].map(f=>`<line x1="38" x2="318" y1="${128-f*116}" y2="${128-f*116}" class="g"/><text x="34" y="${131-f*116}" text-anchor="end">${f?jt(max*f):0}</text>`).join('')}${isi}</svg>`;
function batang(d,warna){
  const max=Math.max(...d.flatMap(x=>x.v))*1.05;if(!(max>0))return '<div class="sub">Belum ada data.</div>';
  const lw=280/d.length,n=warna.length,bw=(lw-6-(n-1)*2)/n;
  return rangka(max,d.map((x,i)=>{const x0=38+i*lw+3;return x.v.map((v,k)=>{const h=v/max*116,x1=x0+k*(bw+2),r=Math.min(4,h,bw/2);
    return h>0?`<path fill="${warna[k]}" opacity="${n===1&&!x.on?.45:1}" d="M${x1} 128v${-(h-r)}q0 ${-r} ${r} ${-r}h${bw-2*r}q${r} 0 ${r} ${r}v${h-r}z"/>`:''}).join('')+
    `<text x="${38+i*lw+lw/2}" y="143" text-anchor="middle" ${x.on?'class="on"':''}>${x.x}</text><rect class="hit" data-tip="${x.tip}" x="${38+i*lw}" y="0" width="${lw}" height="150"/>`}).join(''));
}
function garis(d){
  if(!d.length)return '<div class="sub">Belum ada data.</div>';
  const max=Math.max(...d.map(x=>x.v))*1.05||1,X=i=>d.length>1?42+i*270/(d.length-1):177,Y=v=>128-v/max*116,pts=d.map((x,i)=>X(i)+','+Y(x.v)).join(' ');
  return rangka(max,`<polygon points="${X(0)},128 ${pts} ${X(d.length-1)},128" fill="var(--s1)" opacity=".12"/><polyline points="${pts}" fill="none" stroke="var(--s1)" stroke-width="2" stroke-linejoin="round"/>`+
    d.map((x,i)=>`${d.length<2||i===d.length-1?`<circle cx="${X(i)}" cy="${Y(x.v)}" r="4" fill="var(--s1)" stroke="#fff" stroke-width="2"/>`:''}${i%5===0?`<text x="${X(i)}" y="143" text-anchor="middle">${x.x}</text>`:''}<rect class="hit" data-tip="${x.tip}" x="${X(i)-135/d.length}" y="0" width="${270/d.length}" height="150"/>`).join(''));
}
function donat(data){
  const total=data.reduce((a,x)=>a+x[1],0);if(!total)return '<div class="sub">Belum ada biaya tercatat.</div>';
  const C=2*Math.PI*48;let at=0;
  const seg=data.map(([n,v],i)=>{if(!v)return '';const len=v/total*C,o=`<circle class="hit2" data-tip="${n}: ${rp(v)} (${Math.round(v/total*100)}%)" cx="60" cy="60" r="48" fill="none" stroke="var(--s${i+1})" stroke-width="18" stroke-dasharray="${Math.max(len-2,.5)} ${C}" stroke-dashoffset="${-at}" transform="rotate(-90 60 60)"/>`;at+=len;return o}).join('');
  return `<div class="donut"><svg viewBox="0 0 120 120">${seg}<text x="60" y="57" text-anchor="middle">Total</text><text x="60" y="72" text-anchor="middle" class="tot">${jt(total)}</text></svg>
  <div>${data.map(([n,v],i)=>v?`<div class="dl"><i style="background:var(--s${i+1})"></i><span>${n}</span><b>${jt(v)}</b></div>`:'').join('')}</div></div>`;
}
document.addEventListener('click',e=>{const ak=e.target.closest('[data-akt]');if(ak){e.preventDefault();aktBuka=!aktBuka;render();return}const tr=e.target.closest('[data-bln]');if(tr){month=tr.dataset.bln;render();scrollTo(0,0);return}const t=e.target.closest('[data-tip]');if(t)t.closest('.card').querySelector('.tip').textContent=t.dataset.tip});
// buka di bulan terakhir yang ada datanya
function bulanTerakhir(){
  if(!all().some(r=>r.date.startsWith(month))){const d=all().map(r=>r.date).filter(x=>x<=today()).sort().pop();if(d)month=d.slice(0,7)}
}

/* ===== KEMARIN, BULAN LALU, KARTU LIPAT ===== */
const terbuka=new Set();let asal='rekap';
document.addEventListener('toggle',e=>{const k=e.target.dataset?.d;if(k)e.target.open?terbuka.add(k):terbuka.delete(k)},true);
const lipat=(k,judul,total,isi)=>`<details class="card chart" data-d="${k}" ${terbuka.has(k)?'open':''}><summary><h2>${judul}</h2><b>${total}</b></summary>${isi}</details>`;
const aksi=(r,hapus)=>`<button data-edit="${r.id}">Ubah</button>${hapus?`<button class="x" data-del="${r.id}">Hapus</button>`:''}`;
const geser=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
const namaHari=k=>new Date(k+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'short',year:'numeric'});
const sebut=k=>k===today()?'hari ini':k===geser(today(),1)?'kemarin':'';
const hariMundur=n=>{const d=new Date(today()+'T12:00');d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
const hariRec=k=>all().find(r=>r.type==='harian'&&r.date===k&&!r.deleted);
const rb=v=>Math.round(v/1000)*1000;
const bagiRb=r=>{const q=bagi(r),untung=rb(q.untung),ops=rb(q.ops);return{untung,ops,tabung:r.setaside-untung-ops}};
function kartuAlokasi(){
  const k=hariLihat,h=hariRec(k),b=h?bagiRb(h):null;
  const sel=(l,v)=>`<div><div class="sub">${l}</div><b>${h?rp(v):'-'}</b></div>`;
  const baris=[1,2,3,4,5].map(n=>{const x=geser(hariLihat,n),r=hariRec(x),q=r&&bagiRb(r);return `<div class="alr" style="padding:10px 0;border-top:1px solid var(--garis)"><b>${tgl(x)}</b>${r?`<b>${rp(q.untung)}</b><b>${rp(q.ops)}</b><b>${rp(q.tabung)}</b>`:'<span class="sub" style="grid-column:2/5">belum dicatat</span>'}</div>`}).join('');
  return `<div class="card alok"><details data-d="alok" ${terbuka.has('alok')?'open':''}><summary><div class="alr"><div><div class="sub">Alokasi ${sebut(k)}</div><b>${tgl(k)}</b></div>${sel('Untung '+(h?h.pProfit:2)+'%',b&&b.untung)}${sel('Ops '+(h?h.pOps:5)+'%',b&&b.ops)}${sel('Tab. modal',b&&b.tabung)}</div><div class="sub" style="margin-top:8px;color:var(--biru)">Ketuk untuk 5 hari sebelumnya</div></summary>${baris}</details></div>`;
}
function kartuHari(){
  const k=hariLihat,h=hariRec(k),c=kas(h),
    lalu=all().filter(x=>x.type==='harian'&&x.date<k&&kas(x)).sort((a,b)=>b.date.localeCompare(a.date))[0],
    lain=all().filter(r=>r.date===k&&r.type==='lain'&&r.cat!=='masuk');
  const item=(n,v,ket)=>`<div class="item"><div class="j">${esc(n)}${ket?`<div class="sub">${ket}</div>`:''}</div><b style="font-size:14px">${rp(v)}</b></div>`;
  let isi='';
  if(h){
    const items=isiItem(h).filter(i=>!isMeta(i));
    if(!items.length&&h.purchase)items.push({n:'Belanja barang',q:1,h:h.purchase});
    let list=items.map(i=>item(i.n||'Belanja barang',Math.round(i.q*i.h),[i.q!==1?`${String(i.q).replace('.',',')} × ${rp(i.h)}`:'',i.k?'pakai kas kemarin':''].filter(Boolean).join(' · '))).join('');
    if(h.home)list+=item('Kebutuhan rumah',h.home,'');
    list+=lain.map(r=>`<div class="item"><div class="j">${esc(r.note)||CAT[r.cat]}<div class="sub">${rp(r.amount)}</div></div>${aksi(r,true)}</div>`).join('');
    isi=row('Total omset',`<b>${rp(h.sales)}</b>`)+row('Sisa saldo sebelumnya',lalu?rp(kas(lalu).sisa):'-')
      +`<details data-d="pgl" ${terbuka.has('pgl')?'open':''}><summary><span>Pengeluaran</span><b>${rp(h.purchase)}</b></summary>${list||'<div class="sub">Tidak ada rincian.</div>'}</details>`
      +row('Saldo dana',c?rp(c.dana):'-')+row('<b>Sisa saldo hari ini</b>',c?`<b>${rp(c.sisa)}</b>`:'-','plus')
      +`<button class="btn alt" data-edit="${h.id}">Ubah catatan hari ini</button>`.replace('hari ini',sebut(k)||'hari itu');
  }else isi=`<div class="sub">Belum dicatat.</div>`+(lain.length?lain.map(r=>`<div class="item"><div class="j">${esc(r.note)||CAT[r.cat]}<div class="sub">${rp(r.amount)}</div></div>${aksi(r,true)}</div>`).join(''):'')+`<button class="btn alt" data-add="${k}">+ Catat hari ini</button>`.replace('hari ini',sebut(k)||'hari itu');
  let kb='';
  if(h){
    const bp=bpDari(h),tb=bp.reduce((a,x)=>a+x.h,0),ob=berasDari(h),sb=ob-tb;
    const lb=bp.map(x=>item(x.n||'Pengeluaran beras',x.h,'')).join('')||'<div class="sub">Belum ada.</div>';
    kb=`<div class="card"><h2>Rincian beras <span class="sub">${tgl(k)}</span></h2>${row('Pemasukan beras',`<b>${rp(ob)}</b>`)}<details data-d="pbr" ${terbuka.has('pbr')?'open':''}><summary><span>Pengeluaran beras</span><b>${rp(tb)}</b></summary>${lb}</details>${row('<b>Selisih beras</b>',`<b>${rp(sb)}</b>`,sb<0?'minus':'plus')}<div class="sub" style="margin-top:6px">Tidak masuk hitungan lain, hanya ke total omset aktual.</div></div>`;
  }
  return `<div class="card"><h2>Rincian warung <span class="sub">${namaHari(k)}</span></h2>${isi}</div>${kb}`;
}
function kartuBulanLalu(){
  const [y,m]=today().split('-').map(Number), key=m>1?y+'-'+String(m-1).padStart(2,'0'):(y-1)+'-12';
  const t=rekap(all().filter(r=>r.date.startsWith(key)));
  const sel=(l,v)=>`<div><div class="sub">${l}</div><b>${jt(v)}</b></div>`;
  return `<div class="card"><h2>Rekap ${BULAN[Number(key.slice(5))-1]} <span class="sub">bulan lalu</span></h2><div class="mini">${sel('Penjualan',t.omzet)}${sel('Pengeluaran',t.keluar)}${sel('Untung bersih',t.bersih)}</div></div>`;
}

/* ===== TAMPILAN ===== */
const row=(a,b,c='')=>`<div class="row"><span>${a}</span><span class="${c}">${b}</span></div>`;
const money=(id,label,val)=>`<label for="${id}">${label}</label><input id="${id}" class="rp" inputmode="numeric" placeholder="0" value="${ribu(val)}">`;

const views={
home(){
  const bln=k=>all().filter(r=>r.date.startsWith(k)), y=month.slice(0,4), mm=Number(month.slice(5));
  const m=rekap(bln(month)), lalu=rekap(bln(mm>1?y+'-'+String(mm-1).padStart(2,'0'):(y-1)+'-12'));
  const th=BULAN.map((n,i)=>({n:n.slice(0,3),i:i+1,...rekap(bln(y+'-'+String(i+1).padStart(2,'0')))}));
  const hari=all().find(r=>r.type==='harian'&&r.date===today()), w=sewaPerBulan(), p=rencana(m), selisih=m.opsJatah-p.total;
  const naik=(a,b)=>b?`<span class="chip ${a>=b?'up':'down'}">${a>=b?'▲':'▼'} ${Math.abs((a-b)/b*100).toFixed(1).replace('.',',')}%</span>`:'';
  const tile=(label,val,extra='')=>`<div class="card"><div class="sub">${label}</div><b>${val}</b>${extra}</div>`;
  const harian=bln(month).filter(r=>r.type==='harian').sort((a,b)=>a.date.localeCompare(b.date));
  const kat={'Gaji & bonus':0,'Listrik':0,'WiFi':0,'Sewa':0,'Lainnya':0};
  for(const r of all())if(r.type==='lain'&&r.cat==='ops'&&r.date.startsWith(y))
    kat[/gaji|bonus|thr/i.test(r.note)?'Gaji & bonus':/token|listrik/i.test(r.note)?'Listrik':/wifi/i.test(r.note)?'WiFi':/sewa/i.test(r.note)?'Sewa':'Lainnya']+=r.amount;
  const persen=db.set.sewa?Math.min(100,Math.round(w.ada/db.set.sewa*100)):0;
  const kmr=hariLihat,hk=hariRec(kmr);
  const lima=[1,2,3,4,5].map(n=>{const x=geser(hariLihat,n),r=hariRec(x);return row(tgl(x),r?rp(r.sales):'<span class="sub">belum dicatat</span>')}).join('');
  return `<div class="card hero"><details data-d="kmrn" ${terbuka.has('kmrn')?'open':''}><summary><div class="sub">Penjualan ${sebut(kmr)} · ${tgl(kmr)}</div>${hk&&berasDari(hk)?`<div class="beras">Beras ${rp(berasDari(hk))}</div>`:''}<div class="big">${hk?rp(hk.sales):'Belum dicatat'}</div>${hk?`<div class="akt" data-akt="1">Total omset aktual <b>${aktBuka?rp(hk.sales+berasDari(hk)):'●●●●●●'}</b></div>`:''}<div class="tap">Ketuk untuk 5 hari sebelumnya</div></summary>${lima}</details>
   <div class="kec"><span class="sub">Penjualan ${BULAN[mm-1]}</span><span><b>${rp(m.omzet)}</b> ${naik(m.omzet,lalu.omzet)}</span></div>
   <button class="btn" data-go="catat">${hari?'Ubah catatan hari ini':'+ Catat hari ini'}</button></div>
  ${kartuAlokasi()}
  ${kartuHari()}
  ${kartuBulanLalu()}
  <div class="grid">
   ${tile('Keuntungan bersih',rp(m.bersih),naik(m.bersih,lalu.bersih))}
   ${tile('Pengeluaran',rp(m.keluar))}
   ${tile('Tabungan modal',rp(db.set.saldoTabungan+rekap(all()).tabung-rekap(all()).modalPakai))}
   ${tile('Dana operasional',rp(saldoOps()))}
   ${tile('Rata-rata per hari',rp(harian.length?m.omzet/harian.length:0))}
  </div>
  ${kartu('Penjualan per bulan',y,batang(th.map(t=>({x:t.n,v:[t.omzet],tip:`${BULAN[t.i-1]}: ${rp(t.omzet)}`,on:t.i===mm})),['var(--s1)']))}
  ${kartu('Penjualan harian',BULAN[mm-1],garis(harian.map(r=>({x:Number(r.date.slice(8)),v:r.sales,tip:`${tgl(r.date)}: ${rp(r.sales)}`}))))}
  <div class="card"><h2>Target sewa toko</h2><div class="meter" role="img" aria-label="Terkumpul ${persen} persen"><i style="width:${persen}%"></i></div>
   <div class="row"><span>Terkumpul (${persen}%)</span><span>${rp(w.ada)}</span></div><div class="row"><span>Sisihkan per bulan, ${w.sisa} bulan lagi</span><span>${rp(w.per)}</span></div>
   <div class="sub">Target ${rp(db.set.sewa)}, jatuh tempo ${BULAN[db.set.sewaBulan-1]}.</div></div>
  ${kartu('Operasional: jatah dan terpakai',y,legenda([['var(--s1)','Jatah'],['var(--s2)','Terpakai']])+batang(th.map(t=>({x:t.n,v:[t.opsJatah,t.opsPakai],tip:`${BULAN[t.i-1]}: jatah ${rp(t.opsJatah)}, terpakai ${rp(t.opsPakai)}`,on:t.i===mm})),['var(--s1)','var(--s2)']))}
  ${lipat('ops','Biaya operasional '+y,rp(Object.values(kat).reduce((a,b)=>a+b,0)),'<div class="tip" aria-live="polite">Ketuk donat untuk melihat angka</div>'+donat(Object.entries(kat)))}
  ${lipat('rencana','Rencana biaya per bulan',rp(p.total),p.baris.map(b=>row(b[0],rp(b[1]))).join('')+row('Jatah operasional',rp(m.opsJatah))+row(selisih<0?'Kurang':'Lebih',rp(Math.abs(selisih)),selisih<0?'minus':'plus'))}
  <div class="card"><h2>Hari ini</h2>${hari?row('Total penjualan',rp(hari.sales))+row('Belanja',rp(hari.purchase))+(kas(hari)?row('Saldo dana',rp(kas(hari).dana))+row('Sisa kas laci',rp(kas(hari).sisa)):''):'<div class="sub">Belum dicatat.</div>'}</div>`;
},
catat(){
  const seg=`<div class="seg"><button data-mode="harian" class="${mode==='harian'?'on':''}">Catatan harian</button><button data-mode="lain" class="${mode==='lain'?'on':''}">Transaksi lain</button></div>`;
  if(mode==='harian'){
    const ex=db.records['H-'+formDate], r=ex&&!ex.deleted?ex:null;
    const lalu=all().filter(x=>x.type==='harian'&&x.date<formDate&&kas(x)).sort((a,b)=>b.date.localeCompare(a.date))[0], hariIni=kas(r);manualSales=!!r;sisaManual=!!hariIni;sisaKemarin=lalu?kas(lalu).sisa:null;
    return `<div class="card">${seg}<label for="date">Tanggal</label><input id="date" type="date" value="${formDate}">
    ${lalu?row('Sisa kas laci kemarin <span class="sub">'+tgl(lalu.date)+'</span>',rp(kas(lalu).sisa)):''}
    <label for="dana">Saldo dana</label><input id="dana" class="rp" inputmode="numeric" placeholder="boleh kosong" value="${hariIni?(hariIni.dana?ribu(hariIni.dana):'0'):''}">
    <label for="sisa">Sisa kas laci hari ini</label><input id="sisa" class="rp" inputmode="numeric" placeholder="otomatis: D dikurangi K" value="${hariIni?ribu(hariIni.sisa):''}">
    ${money('sales','Total penjualan hari ini (omzet)',r?.sales)}
    ${money('beras','Omset beras (pemasukan, boleh kosong)',r?berasDari(r):0)}
    <label>Pengeluaran beras <span class="sub">(tidak masuk hitungan lain)</span></label><div id="dafBeras">${bpDari(r).map(berasRow).join('')}</div><button type="button" class="btn alt" id="addBeras">+ Tambah pengeluaran beras</button>
    <label>Belanja barang hari ini (jumlah × harga)</label><div id="daftar">${parseItems(r).map(itemRow).join('')}</div>
    <button type="button" class="btn alt" id="addItem">+ Tambah barang</button>
    <div class="row"><span>Total belanja</span><span id="totalBelanja"></span></div>
    ${money('setaside','Uang yang disisihkan',r?r.setaside:db.set.sisihan)}
    ${money('home','Kebutuhan rumah yang diambil dari warung',r?.home)}
    <label for="note">Catatan</label><input id="note" value="${esc(r?.note)}" placeholder="boleh kosong">
    <div id="preview" style="margin-top:12px"></div>
    <button class="btn" id="saveDay">${r?'Simpan perubahan':'Simpan'}</button></div>`;
  }
  const r=editing?db.records[editing]:null;
  return `<div class="card">${seg}<label for="date">Tanggal</label><input id="date" type="date" value="${r?.date||today()}">
  <label for="cat">Jenis</label><select id="cat">${Object.entries(CAT).filter(([k])=>k!=='grosir'||r?.cat==='grosir').map(([k,v])=>`<option value="${k}" ${r?.cat===k?'selected':''}>${v}</option>`).join('')}</select>
  ${money('amount','Jumlah',r?.amount)}
  <label for="note">Keterangan</label><input id="note" value="${esc(r?.note)}" placeholder="mis. token listrik">
  <button class="btn" id="saveOther">${r?'Simpan perubahan':'Simpan'}</button></div>`;
},
rekap(){
  const list=all().filter(r=>r.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date)), m=rekap(list), y=month.slice(0,4);
  const asc=[...list].reverse(), hr=asc.filter(r=>r.type==='harian'), ln=c=>asc.filter(r=>r.type==='lain'&&r.cat===c);
  const baris=a=>a.filter(x=>x[1]).map(([t,v,sub])=>`<div class="item"><div class="j">${t}${sub?`<div class="sub">${sub}</div>`:''}</div><b style="font-size:14px">${rp(v)}</b></div>`).join('')||'<div class="sub">Belum ada.</div>';
  const dh=(fn,sub)=>hr.map(r=>[tgl(r.date),fn(r),sub?sub(r):'']);
  const dl=c=>ln(c).map(r=>[tgl(r.date),r.amount,esc(r.note)||CAT[r.cat]]);
  const rr=(k,label,val,isi,cls='')=>`<details class="rr" data-d="rk${k}" ${terbuka.has('rk'+k)?'open':''}><summary><span>${label}</span><span class="${cls}">${rp(val)}</span></summary>${baris(isi)}</details>`;
  const kas0=m.masuk-m.keluar;
  return `<div class="card"><h2>Pemasukan &amp; pengeluaran</h2><div class="sub" style="margin-bottom:6px">Ketuk angka untuk melihat asalnya.</div>
  ${rr(1,'Total penjualan',m.omzet,dh(r=>r.sales))}${rr(2,'Pemasukan lain',m.lain,dl('masuk'))}${rr(3,'Belanja barang',m.belanja,[...dh(r=>r.purchase),...dl('beli')])}${rr(4,'Belanja pakai tabungan',m.modalPakai,dl('modal'))}${rr(5,'Biaya operasional',m.opsPakai,dl('ops'))}
  ${rr(7,'Selisih kas',kas0,[['Total pemasukan',m.masuk,'penjualan + pemasukan lain'],['Total pengeluaran',-m.keluar,'belanja + operasional + tabungan terpakai']],kas0<0?'minus':'plus')}</div>
  <div class="card"><h2>Pembagian sisihan</h2>
  ${rr(8,'Total disisihkan',m.sisih,dh(r=>r.setaside))}${rr(9,'Jatah keuntungan',m.untung,dh(r=>bagi(r).untung,r=>r.pProfit+'% dari '+(r.base==='omzet'?'penjualan':'sisihan')))}${rr(10,'Kebutuhan rumah',m.rumah,[...dh(r=>r.home),...dl('rumah')],'minus')}${rr(11,'Keuntungan bersih',m.bersih,[['Jatah keuntungan',m.untung,''],['Kebutuhan rumah',-m.rumah,'']])}${rr(12,'Jatah operasional',m.opsJatah,dh(r=>bagi(r).ops,r=>r.pOps+'%'))}${rr(13,'Operasional terpakai',m.opsPakai,dl('ops'))}${rr(14,'Masuk tabungan modal',m.tabung,dh(r=>bagi(r).tabung,()=>'sisihan − untung − operasional'))}${rr(15,'Tabungan terpakai',m.modalPakai,dl('modal'))}</div>
  <div class="card"><h2>Rekap tahun ${y}</h2><div class="scroll"><table><tr><th>Bulan</th><th>Penjualan</th><th>Bersih</th><th>Tabungan</th></tr>
  ${BULAN.map((n,i)=>{const t=rekap(all().filter(r=>r.date.startsWith(y+'-'+String(i+1).padStart(2,'0'))));return t.masuk||t.keluar||t.sisih||t.rumah?`<tr data-bln="${y}-${String(i+1).padStart(2,'0')}" style="cursor:pointer"><td>${n.slice(0,3)}</td><td>${rp(t.omzet)}</td><td>${rp(t.bersih)}</td><td>${rp(t.tabung-t.modalPakai)}</td></tr>`:''}).join('')}</table></div></div>
  <div class="card"><h2>Riwayat bulan ini</h2>${list.length?list.map(r=>`<div class="item"><div class="j">${r.type==='harian'?`<b>${tgl(r.date)}</b> · Harian<div class="sub">Jual ${rp(r.sales)} · Belanja ${rp(r.purchase)}</div>`:`<b>${tgl(r.date)}</b> · ${rp(r.amount)}<div class="sub">${CAT[r.cat]}${r.note?' · '+esc(r.note):''}</div>`}</div><button data-edit="${r.id}">Ubah</button><button class="x" data-del="${r.id}">Hapus</button></div>`).join(''):'<div class="sub">Belum ada catatan.</div>'}</div>`;
},
pajak(){
  const y=month.slice(0,4), rows=pajakTahun(y), m=rows[Number(month.slice(5))-1], total=rows.reduce((s,r)=>s+r.pajak,0);
  const s=db.set, harta=s.kas+s.stok+s.piutang-s.utang, nisab=85*s.emas, wajib=nisab>0&&harta>=nisab;
  return `<div class="card"><h2>Pajak UMKM (PPh Final 0,5%)</h2><div class="sub">Perkiraan bulan ${BULAN[m.m-1]}</div><div class="big">${rp(m.pajak)}</div>
  ${row('Omzet bulan ini',rp(m.o))}${row('Omzet Jan s.d. bulan ini',rp(m.kum))}${row('Total pajak dari catatan '+y,rp(total))}
  <div class="sub" style="margin-top:8px">${s.bebas500?'Untuk usaha perorangan, omzet sampai Rp500 juta per tahun tidak kena pajak.':'Fasilitas bebas Rp500 juta dimatikan.'} Ini perkiraan, cek ke kantor pajak sebelum setor. SPT Tahunan tetap perlu dilaporkan jika punya NPWP.</div></div>
  <div class="card"><h2>Zakat perdagangan</h2><div class="sub">Isi sesuai kondisi saat genap 1 tahun hijriah.</div>
  ${money('z_emas','Harga emas murni per gram (acuan nisab)',s.emas)}${money('z_kas','Uang kas + tabungan usaha',s.kas)}${money('z_stok','Nilai stok barang dagangan',s.stok)}${money('z_piutang','Piutang yang bisa ditagih',s.piutang)}${money('z_utang','Utang yang jatuh tempo',s.utang)}
  <button class="btn" id="saveZakat">Hitung</button>
  <div style="margin-top:10px">${row('Harta usaha bersih',rp(harta))}${row('Nisab (85 g emas)',nisab?rp(nisab):'isi harga emas')}${row('Zakat 2,5%',nisab?(wajib?rp(harta*.025):'Belum mencapai nisab'):'-')}</div>
  <div class="sub">Untuk kepastian, tanyakan ke BAZNAS atau ustaz setempat.</div></div>`;
},
atur(){
  const s=db.set;
  return `<div class="card"><h2>Pembagian harian</h2>
  ${money('s_sisihan','Sisihan harian standar',s.sisihan)}
  <label for="s_pu">Keuntungan bersih (%)</label><input id="s_pu" inputmode="decimal" value="${s.pUntung}">
  <label for="s_po">Operasional (%)</label><input id="s_po" inputmode="decimal" value="${s.pOps}">
  <label for="s_dasar">Persen dihitung dari</label><select id="s_dasar"><option value="sisihan" ${s.dasar==='sisihan'?'selected':''}>Uang sisihan</option><option value="omzet" ${s.dasar==='omzet'?'selected':''}>Total penjualan</option></select>
  ${money('s_tab','Saldo tabungan modal sebelum pakai aplikasi',s.saldoTabungan)}
  <label for="s_opsMulai">Saldo operasional dihitung mulai tanggal</label><input id="s_opsMulai" type="date" value="${s.opsMulai}">
  ${money('s_ops','Saldo operasional sebelum tanggal itu',s.saldoOps)}
  ${money('s_omzet','Omzet tahun ini sebelum pakai aplikasi',s.omzetAwal)}
  <label for="s_bebas">Bebas pajak Rp500 juta (usaha perorangan)</label><select id="s_bebas"><option value="1" ${s.bebas500?'selected':''}>Ya</option><option value="0" ${s.bebas500?'':'selected'}>Tidak</option></select>
  <div class="sub" style="margin-top:8px">Perubahan persen hanya berlaku untuk catatan baru.</div>
  <button class="btn" id="saveSet">Simpan pengaturan</button></div>
  <div class="card"><h2>Biaya tetap</h2>
  ${money('b_gaji','Gaji semua karyawan per bulan',s.gaji)}${money('b_listrik','Listrik per bulan',s.listrik)}${money('b_wifi','WiFi & teknisi per bulan',s.wifi)}
  ${money('b_sewa','Sewa toko per tahun',s.sewa)}<label for="b_sewaBulan">Bulan jatuh tempo sewa</label><select id="b_sewaBulan">${BULAN.map((n,i)=>`<option value="${i+1}" ${s.sewaBulan===i+1?'selected':''}>${n}</option>`).join('')}</select>
  ${money('b_thrKaryawan','THR semua karyawan',s.thrKaryawan)}${money('b_thrPelanggan','THR semua pelanggan setia',s.thrPelanggan)}
  <label for="b_pBonus">Bonus karyawan (% dari sisa operasional)</label><input id="b_pBonus" inputmode="decimal" value="${s.pBonus}">
  <button class="btn" id="saveBiaya">Simpan biaya tetap</button></div>
  <div class="card"><h2>Google Sheet</h2>
  <label for="url">URL Web App (akhiran /exec)</label><input id="url" type="url" autocapitalize="off" value="${esc(db.url)}">
  <label for="token">Kata sandi sinkron</label><input id="token" type="password" autocomplete="off" value="${esc(db.token)}">
  <button class="btn" id="saveSync">Simpan &amp; sinkronkan</button></div>
  <div class="card"><h2>Keamanan &amp; cadangan</h2>
  <button class="btn alt" id="chPin">Ganti PIN</button>
  <button class="btn alt" id="backup">Unduh cadangan</button>
  <label for="restore">Pulihkan dari cadangan</label><input id="restore" type="file" accept=".json"></div>`;
}};

const ICON={home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',catat:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',rekap:'<path d="M5 21V10M12 21V3M19 21v-7"/>',pajak:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',atur:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="#fff"/><circle cx="15" cy="17" r="2.5" fill="#fff"/>'};
const NAV={home:'Beranda',rekap:'Rekap',catat:'Catat',pajak:'Pajak·Zakat',atur:'Atur'};

function render(){
  $('#nav').innerHTML=Object.entries(NAV).map(([k,v])=>`<button data-go="${k}" class="${page===k?'on':''}"><svg viewBox="0 0 24 24">${ICON[k]}</svg>${v}</button>`).join('');
  const hm=page==='home';
  $('#bulanLabel').innerHTML=hm?`<span>${new Date(hariLihat+'T12:00').toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</span><input type="date" id="pilihHari" value="${hariLihat}" max="${today()}" aria-label="Pilih tanggal">`:BULAN[Number(month.slice(5))-1]+' '+month.slice(0,4);
  $('#prev').setAttribute('aria-label',hm?'Hari sebelumnya':'Bulan sebelumnya');$('#next').setAttribute('aria-label',hm?'Hari berikutnya':'Bulan berikutnya');
  $('#next').style.opacity=hm&&hariLihat>=today()?.35:1;
  $('#view').innerHTML=views[page]();
  if(page==='catat'&&mode==='harian')preview();
  badge();
}
function preview(){
  const old=db.records['H-'+formDate], s=db.set, keep=old&&!old.deleted;
  const L0=readItems(),B0=jumlah(L0),K0=jumlah(L0.filter(i=>i.k)),danaAda=$('#dana').value!=='',D0=num($('#dana').value);
  if(danaAda&&!sisaManual)$('#sisa').value=ribu(Math.max(0,D0-K0));
  const auto=danaAda&&sisaKemarin!==null?Math.max(0,num($('#sisa').value)+D0+B0-sisaKemarin):null;
  if(auto!==null&&!manualSales)$('#sales').value=ribu(auto);
  const r={sales:num($('#sales').value),setaside:num($('#setaside').value),pProfit:keep?old.pProfit:s.pUntung,pOps:keep?old.pOps:s.pOps,base:keep?old.base:s.dasar};
  const list=readItems(), belanja=jumlah(list);
  document.querySelectorAll('.b_sub').forEach((e,k)=>e.textContent=list[k].h?rp(Math.round(list[k].q*list[k].h)):'');
  $('#totalBelanja').textContent=rp(belanja);
  const b=bagi(r), kasK=jumlah(list.filter(i=>i.k)), dana=$('#dana').value;
  $('#preview').innerHTML=(kasK?row('Dibayar pakai kas kemarin',rp(kasK)):'')+(auto!==null?row('<b>Omzet otomatis</b>',rp(auto))+(manualSales&&auto!==r.sales?'<button type="button" class="btn alt" data-auto="1">Pakai omzet otomatis</button>':''):(danaAda?'<div class="sub">Omzet otomatis butuh sisa kas laci kemarin.</div>':''))+row(`Keuntungan ${r.pProfit}%`,rp(b.untung))+row(`Operasional ${r.pOps}%`,rp(b.ops))+row('Ke tabungan modal',rp(b.tabung),b.tabung<0?'minus':'plus')+(num($('#beras').value)?row('Total omset aktual (+ beras)',rp(r.sales+num($('#beras').value))):'');
}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2200)}

/* ===== SIMPAN & SINKRON ===== */
function put(r){r.updatedAt=Date.now();r.dirty=true;db.records[r.id]=r;save();sync()}
function badge(){
  const n=Object.values(db.records).filter(r=>r.dirty).length+(db.setDirty?1:0);
  $('#status').textContent=!db.url?'Tersimpan di HP':!navigator.onLine?`Offline · ${n} antre`:busy?'Menyinkron…':n?`${n} belum terkirim ↻`:'Tersinkron ✓';
}
let busy=false,again=false;
async function sync(manual){
  if(!db.url||!navigator.onLine){badge();if(manual)toast(db.url?'Sedang offline':'Isi URL Google Sheet di menu Atur');return}
  if(busy){again=true;return}
  busy=true;badge();
  try{
    const out=Object.values(db.records).filter(r=>r.dirty).map(({dirty,...r})=>r);
    if(db.setDirty)out.push({id:'SETTING',type:'setting',date:'',note:JSON.stringify(db.set),updatedAt:db.setAt});
    const res=await fetch(db.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:db.token,records:out})});
    const j=await res.json();
    if(!j.ok)throw new Error(j.error);
    for(const o of out){
      if(o.id==='SETTING'){if(db.setAt===o.updatedAt)db.setDirty=false}
      else if(db.records[o.id]?.updatedAt===o.updatedAt)delete db.records[o.id].dirty;
    }
    for(const r of j.records){
      if(r.id==='SETTING'){if(r.updatedAt>db.setAt){db.set={...DEF,...JSON.parse(r.note)};db.setAt=r.updatedAt;db.setDirty=false}}
      else if(!db.records[r.id]||r.updatedAt>db.records[r.id].updatedAt)db.records[r.id]=r;
    }
    db.lastSync=Date.now();save();if(manual)toast('Tersinkron ke Google Sheet');
    // jangan hapus isian yang sedang diketik
    busy=false;if(page==='home'||page==='rekap'||(manual&&page==='atur'))render();
  }catch(e){if(manual)toast('Gagal: '+(e.message==='token'?'kata sandi salah':'cek URL / sinyal'))}
  busy=false;badge();
  if(again){again=false;sync()}
}

/* ===== TOMBOL ===== */
document.addEventListener('input',e=>{
  if(e.target.id==='sales')manualSales=true;if(e.target.id==='sisa')sisaManual=true;
  if(e.target.classList.contains('rp'))e.target.value=ribu(num(e.target.value));
  if(page==='catat'&&mode==='harian'&&$('#preview'))preview();
});
document.addEventListener('change',e=>{
  if(e.target.id==='pilihHari'&&e.target.value&&e.target.value<=today()){hariLihat=e.target.value;month=hariLihat.slice(0,7);aktBuka=false;render();return}
  if(e.target.id==='date'&&mode==='harian'&&page==='catat'&&e.target.value){formDate=e.target.value;render()}
  if(e.target.id==='restore'&&e.target.files[0])e.target.files[0].text().then(t=>{
    const d=JSON.parse(t);if(!d.records)throw 0;
    for(const r of Object.values(d.records))if(!db.records[r.id]||r.updatedAt>db.records[r.id].updatedAt)db.records[r.id]={...r,dirty:true};
    if(d.set){db.set={...DEF,...d.set};db.setAt=Date.now();db.setDirty=true}
    save();bulanTerakhir();render();toast('Cadangan dipulihkan');sync();
  }).catch(()=>toast('File tidak dikenali'));
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.go){page=b.dataset.go;editing=null;mode='harian';formDate=today();render();scrollTo(0,0)}
  else if(b.dataset.auto){manualSales=false;preview()}
  else if(b.dataset.mode){mode=b.dataset.mode;editing=null;render()}
  else if(b.dataset.add){page='catat';mode='harian';formDate=b.dataset.add;render();scrollTo(0,0)}
  else if(b.dataset.edit){asal=page;const r=db.records[b.dataset.edit];page='catat';mode=r.type;if(r.type==='harian')formDate=r.date;else editing=r.id;render();scrollTo(0,0)}
  else if(b.dataset.del){if(confirm('Hapus catatan ini?')){put({...db.records[b.dataset.del],deleted:true});render()}}
  else if((b.id==='prev'||b.id==='next')&&page==='home'){const n=geser(hariLihat,b.id==='next'?-1:1);if(n<=today()){hariLihat=n;month=n.slice(0,7);aktBuka=false;render()}}
  else if(b.id==='prev'||b.id==='next'){const [y,m]=month.split('-').map(Number),d=new Date(y,m-1+(b.id==='next'?1:-1),1);month=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');render()}
  else if(b.id==='saveDay'){
    const id='H-'+formDate,old=db.records[id],keep=old&&!old.deleted,s=db.set;
    const r={id,type:'harian',date:formDate,sales:num($('#sales').value),purchase:0,setaside:num($('#setaside').value),home:num($('#home').value),grosir:0,note:$('#note').value.trim(),pProfit:keep?old.pProfit:s.pUntung,pOps:keep?old.pOps:s.pOps,base:keep?old.base:s.dasar};
    const isi=readItems().filter(i=>i.n||i.h);
    if(isi.some(i=>!i.h||!i.q))return toast('Lengkapi jumlah dan harga barang');
    r.purchase=jumlah(isi);const dana=$('#dana').value,beras=num($('#beras').value),meta={n:'',q:0,h:0};if(dana)Object.assign(meta,{dana:num(dana),sisa:num($('#sisa').value)});if(beras)meta.beras=beras;const bp=[...document.querySelectorAll('.brs')].map(e=>({n:e.querySelector('.s_n').value.trim(),h:num(e.querySelector('.s_h').value)})).filter(x=>x.h);if(bp.length)meta.bp=bp;r.items=JSON.stringify(dana||beras||bp.length?[...isi,meta]:isi);
    if(!r.sales&&!r.purchase&&!dana&&!beras&&!bp.length)return toast('Isi penjualan atau belanja dulu');
    if(bagi(r).tabung<0)return toast('Sisihan kurang dari jatah persen');
    month=formDate.slice(0,7);if(formDate<=today())hariLihat=formDate;page='home';put(r);render();toast('Tersimpan');
  }
  else if(b.id==='addItem'){$('#daftar').insertAdjacentHTML('beforeend',itemRow({n:'',q:1,h:0}));$('#daftar').lastElementChild.querySelector('.b_n').focus();preview()}
  else if(b.id==='addBeras'){$('#dafBeras').insertAdjacentHTML('beforeend',berasRow({n:'',h:0}));$('#dafBeras').lastElementChild.querySelector('.s_n').focus()}
  else if(b.classList.contains('b_x')&&b.closest('.brs'))b.closest('.brs').remove();
  else if(b.classList.contains('b_x')){b.closest('.brg').remove();if(!$('.brg'))$('#daftar').innerHTML=itemRow({n:'',q:1,h:0});preview()}
  else if(b.id==='saveOther'){
    const amount=num($('#amount').value),date=$('#date').value;
    if(!amount||!date)return toast('Isi tanggal dan jumlah');
    const r={id:editing||'T-'+Date.now()+Math.random().toString(36).slice(2,6),type:'lain',date,cat:$('#cat').value,amount,note:$('#note').value.trim()};
    month=date.slice(0,7);page=editing&&asal==='home'?'home':'rekap';editing=null;put(r);render();toast('Tersimpan');
  }
  else if(b.id==='saveSet'||b.id==='saveZakat'||b.id==='saveBiaya'){
    if(b.id==='saveBiaya'){
      for(const k of ['gaji','listrik','wifi','sewa','thrKaryawan','thrPelanggan'])db.set[k]=num($('#b_'+k).value);
      db.set.sewaBulan=Number($('#b_sewaBulan').value);db.set.pBonus=qty($('#b_pBonus').value);
    }else
    if(b.id==='saveSet'){
      const pu=parseFloat($('#s_pu').value.replace(',','.')),po=parseFloat($('#s_po').value.replace(',','.'));
      if(!(pu>=0&&po>=0&&pu+po<=100))return toast('Persen tidak valid');
      Object.assign(db.set,{sisihan:num($('#s_sisihan').value),pUntung:pu,pOps:po,dasar:$('#s_dasar').value,saldoTabungan:num($('#s_tab').value),saldoOps:num($('#s_ops').value),opsMulai:$('#s_opsMulai').value||db.set.opsMulai,omzetAwal:num($('#s_omzet').value),bebas500:$('#s_bebas').value==='1'});
    }else for(const k of ['emas','kas','stok','piutang','utang'])db.set[k]=num($('#z_'+k).value);
    db.setAt=Date.now();db.setDirty=true;save();render();toast('Tersimpan');sync();
  }
  else if(b.id==='saveSync'){
    const u=$('#url').value.trim();
    if(u&&!/^https:\/\/script\.google\.com\/.+\/exec$/.test(u))return toast('URL harus dari Apps Script, akhiran /exec');
    // Sheet baru: kirim ulang semua catatan, bukan hanya yang belum terkirim
    if(u!==db.url){for(const r of Object.values(db.records))r.dirty=true;if(db.setAt)db.setDirty=true}
    db.url=u;db.token=$('#token').value;save();sync(true);
  }
  else if(b.id==='status')sync(true);
  else if(b.id==='chPin'){db.pin='';save();lock()}
  else if(b.id==='backup'){
    const blob=new Blob([JSON.stringify({records:db.records,set:db.set})],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cadangan-warung-'+today()+'.json';a.click();
  }
});

/* ===== PIN ===== */
const hash=s=>{let h=2166136261;for(const c of 'warung:'+s)h=Math.imul(h^c.charCodeAt(0),16777619);return String(h>>>0)};
function lock(){
  $('#lock').classList.remove('hide');$('#pin').value='';
  $('#lockTitle').textContent=db.pin?'Masukkan PIN':'Buat PIN baru';
  $('#lockSub').textContent=db.pin?'':'4–6 angka, jangan sampai lupa';
}
$('#pinBtn').onclick=()=>{
  const p=$('#pin').value;
  if(!/^\d{4,6}$/.test(p))return toast('PIN 4–6 angka');
  if(!db.pin){db.pin=hash(p);save()}else if(db.pin!==hash(p)){$('#pin').value='';return toast('PIN salah')}
  $('#pin').blur();$('#lock').classList.add('hide');sync();
};
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)hiddenAt=Date.now();
  else{if(hiddenAt&&Date.now()-hiddenAt>120000)lock();else sync()}
});
addEventListener('online',()=>sync());addEventListener('offline',badge);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
navigator.storage?.persist?.();
bulanTerakhir();render();lock();
