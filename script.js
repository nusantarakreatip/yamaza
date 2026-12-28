const institutions=[
 {id:1,name:'Madin Tarbiyatul Muballighin',level:'Madrasah diniyah',icon:'۞',desc:'Pendidikan diniyah dan pembinaan keagamaan.'},
 {id:2,name:'Madin Tarbiyatun Nasyi’in',level:'Madrasah diniyah',icon:'✦',desc:'Ruang belajar agama untuk generasi muda.'},
 {id:3,name:'SD Islam Sukorejo',level:'Sekolah dasar',icon:'▤',desc:'Pendidikan dasar Islam di Sukorejo, Kota Blitar.',npsn:'20535106'},
 {id:4,name:'TK Al Hidayah Sukorejo',level:'Taman kanak-kanak',icon:'❀',desc:'Pendidikan anak usia dini melalui taman kanak-kanak.',npsn:'20555867'},
 {id:5,name:'PAUD Al Hidayah Sukorejo',level:'Pendidikan anak usia dini',icon:'☼',desc:'Mendampingi tumbuh kembang anak sejak usia dini.'}
];
const cards=document.getElementById('institution-cards');
cards.innerHTML=institutions.map(x=>`<article class="inst-card"><span class="inst-no">0${x.id} / LEMBAGA PENDIDIKAN</span><span class="inst-icon">${x.icon}</span><h3>${x.name}</h3><p>${x.level}</p><a href="#kontak" data-unit="${x.name}">Kenali lembaga <span>→</span></a></article>`).join('');
const unitFilter=document.getElementById('unit-filter'), contactUnit=document.getElementById('contact-unit');
institutions.forEach(x=>{unitFilter.add(new Option(x.name,x.id));contactUnit.add(new Option(x.name,x.name));});
document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('[data-unit]').forEach(a=>a.addEventListener('click',()=>{contactUnit.value=a.dataset.unit}));
document.getElementById('show-report').addEventListener('click',()=>{const unit=unitFilter.options[unitFilter.selectedIndex].text,month=document.getElementById('month-filter').value;document.getElementById('report-result').innerHTML=`<b>Belum ada laporan terbit.</b><p>Belum tersedia laporan publik untuk ${unit}${month?' pada '+month:''}. Silakan hubungi pengelola yayasan untuk informasi lebih lanjut.</p>`});
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const subject=encodeURIComponent('Pesan website Yayasan Ma’roef Zainuddin - '+f.get('unit'));const body=encodeURIComponent(`Nama: ${f.get('name')}\nEmail: ${f.get('email')}\nLembaga: ${f.get('unit')}\n\nPesan:\n${f.get('message')}`);window.location.href=`mailto:yamaza.yayasanku@gmail.com?subject=${subject}&body=${body}`});
