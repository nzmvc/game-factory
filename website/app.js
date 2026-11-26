const layerContent={
  human:{title:'İnsan katmanı',text:'Nazım ve analist; yeşil ışık, para, game feel, test bütçesi, nihai infaz ve yayın kararlarının sahibidir. İnsan onayı gereken yerde hat durur.',chips:['Nazım / Producer','Analist / Veri & Pazar','tek karar sahibi','game feel devredilemez']},
  agent:{title:'Ajan katmanı',text:'A1–A9, üretim işlerinin uzman otomasyon kabuklarıdır. Rapor, taslak, analiz ve dosya üretirler; karar vermez, eşik değiştirmez, yetki alanı dışına çıkmaz.',chips:['A1 Producer','A2 Radar','A3 GDD','A4 Görsel','A5 Kod','A6 Test','A7 İnfaz','A8 ASO','A9 Doküman']},
  machine:{title:'Makine hattı',text:'M0–M8 fiziksel üretim adımlarıdır. Makine numarası değişmez; ajanlar bu adımların nasıl işletileceğini taşır. Her makinenin girdisi, çıktısı ve kapısı tanımlıdır.',chips:['M0 Şasi','M1 Radar','M2 Seçim','M3 GDD','M4 Görsel','M5 Kod','M6 Pazarlanabilirlik','M7 Veri & İnfaz','M8 ASO & Yayın']},
  contract:{title:'Veri sözleşmeleri',text:'Ajanlar mesajlaşmaz. Git mesaj kuyruğu, dosya mesaj, şema protokoldür. Aday kartı, GameBrief, event schema ve eşik tablosu böylece hattın ortak dili olur.',chips:['aday-karti.v1','GameBrief v1','event schema','ops/esikler.md','tek doğruluk kaynağı']}
};
const layerPanel=document.querySelector('#layer-panel');
function renderLayer(key){const item=layerContent[key];layerPanel.innerHTML=`<span class="section-index">LAYER / ${key.toUpperCase()}</span><h3>${item.title}</h3><p>${item.text}</p><div class="panel-meta">${item.chips.map(chip=>`<span class="chip">${chip}</span>`).join('')}</div>`}
renderLayer('human');
document.querySelectorAll('.layer-tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.layer-tab').forEach(item=>{item.classList.remove('active');item.setAttribute('aria-selected','false')});tab.classList.add('active');tab.setAttribute('aria-selected','true');renderLayer(tab.dataset.layer)}));

const machines=[
  ['M0','Şasi','Unity LTS + SDK gereksinimleri','Yeniden kullanılabilir Unity template','A5','Mimari onay'],
  ['M1','Pazar Radarı','Top charts, ad library, AppMagic','Kanıtlı aday kartları','A2','—'],
  ['M2','Seçim Kapısı','Aday kartları','70’lik cetvel + 1–2 aday','A1','Yeşil ışık'],
  ['M3','GDD','Yeşil ışıklı GameBrief','Tasarım dokümanı','A3','GDD onayı'],
  ['M4','Görsel','GDD','Stil rehberi + asset listesi','A4','Stil onayı'],
  ['M5','Kod','GDD + şasi','48s Web prototip / Unity build','A5','Bizzat oynama'],
  ['M6','Pazarlanabilirlik','Prototip + gameplay video','CPI / CTR verisi','A6','Bütçe onayı'],
  ['M7','Veri & İnfaz','Test verileri','ÖLDÜR / DÜZELT / BÜYÜT raporu','A7','Nihai karar'],
  ['M8','ASO & Yayın','BÜYÜT kararı','Store paketi','A8','Yayın onayı']
];
const nodes=document.querySelector('#pipeline-nodes');const detail=document.querySelector('#machine-detail');
function renderMachine(index){const m=machines[index];document.querySelectorAll('.machine-node').forEach((node,i)=>node.classList.toggle('active',i===index));detail.innerHTML=`<div><span class="section-index">${m[0]} / MACHINE</span><h3>${m[1]}</h3><p>Hattın ${index+1}. adımı. Bir sonraki makineye yalnız doğrulanmış çıktı geçer.</p></div><div class="detail-item"><span>GİRDİ</span><b>${m[2]}</b></div><div class="detail-item"><span>ÇIKTI</span><b>${m[3]}</b></div><div class="detail-item"><span>AJAN / KAPI</span><b>${m[4]} · ${m[5]}</b></div>`}
machines.forEach((m,i)=>{const button=document.createElement('button');button.className='machine-node';button.innerHTML=`<span class="node-dot"></span><span class="machine-code">${m[0]}</span><strong>${m[1]}</strong><small>${m[4]}</small>`;button.addEventListener('click',()=>renderMachine(i));nodes.appendChild(button)});renderMachine(0);

const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
