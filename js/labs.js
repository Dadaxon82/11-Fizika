/* Ichki ko'rinish (mikroskopik sxema) uchun chizish yordamchilari */
window.MIC={bg(x,w,h,c='#0b1626'){x.fillStyle=c;x.fillRect(0,0,w,h)},
 ion(x,X,Y,r,c,t){const g=x.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);g.addColorStop(0,'#fff');g.addColorStop(.3,c);g.addColorStop(1,'#1a1209');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();if(t){x.fillStyle='#10131a';x.font=`700 ${r*.62}px Inter,Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y+1)}},
 dot(x,X,Y,r,c,t){x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill();if(t){x.fillStyle='#04121d';x.font=`800 ${r*1.9}px Inter,Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)}},
 arr(x,a,b,c,d,col,lw=4,t){const l=Math.hypot(c-a,d-b);if(l<2)return;const u=(c-a)/l,v=(d-b)/l,s=lw*3.2;x.strokeStyle=x.fillStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(a,b);x.lineTo(c-u*s,d-v*s);x.stroke();x.beginPath();x.moveTo(c,d);x.lineTo(c-u*s-v*s*.55,d-v*s+u*s*.55);x.lineTo(c-u*s+v*s*.55,d-v*s-u*s*.55);x.fill();if(t)this.tx(x,t,c+u*20,d+v*20,col,20)},
 line(x,P,c,lw=3,ds=[]){x.strokeStyle=c;x.lineWidth=lw;x.setLineDash(ds);x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([])},
 tx(x,t,X,Y,c='#e8f1ff',s=20,a='center',b='600'){if(typeof window!=='undefined'&&window.TRC)t=TRC(t);x.fillStyle=c;x.font=`${b} ${s}px Inter,Arial`;x.textAlign=a;x.textBaseline='middle';x.fillText(t,X,Y)},
 cap(x,w,h,t){if(typeof window!=='undefined'&&window.TRC)t=TRC(t);x.fillStyle='#050c17e6';x.fillRect(0,h-46,w,46);let s=21;x.font=`600 ${s}px Inter,Arial`;const m=x.measureText(t).width;if(m>w-24)s*=(w-24)/m;this.tx(x,t,w/2,h-22,'#e8f1ff',s)}};
window.NF=(v,d=2)=>(+v).toFixed(d).replace('.',',').replace('-','−');
(()=>{// 1-bob laboratoriyalari. f(p,t): sof fizik hisob (chizishga bog'liq emas)
const LABS=(typeof window!=='undefined'?(window.LABS=window.LABS||{}):global.LABS);
const L3=(a,b,c)=>window.TIL==='ru'?b:window.TIL==='en'?c:a;
const NF=(v,d=2)=>(+v).toFixed(d).replace('.',',').replace('-','−');
LABS['1-1']={t:'Metall va elektrolit qizdirilsa',maq:'Bir xil haroratda mis sim va mis sulfat eritmasining qarshiligini solishtiramiz: qizdirish ularga bir xil ta’sir qiladimi?',
 sav:'Harorat ortganda mis simning va elektrolitning qarshiligi qanday o‘zgaradi?',
 eq:[['psu','psu',-4.6,-1.1,12],['hot','hotplate',0,-.5],['cell','cell',0,-.55,0,.765],['suv','beaker',0,-.55,0,.765],['coil','coilR',0,-.55,0,.765],['zond','probe',.3,-.95,0,.95],['ter','thermo',2.6,-1.6,-8],['amp','dmm',4.5,-.5,-14],['kal','switch',-2.3,1.9]],
 w:p=>{const n=p.m==='metal'?'coil':'cell';return[['psu.T1','kal.T1','r'],['kal.T2',n+'.T1','r',{air:1,up:.5,z:.6}],[n+'.T2','amp.T1','r',{air:1,up:.35,z:.7}],['amp.T2','psu.T2','b',{f:1.1}],['zond.T1','ter.T1','b',{air:1,up:.3}]]},
 cam:[.6,3.7,9.6,0,1.05,-.1],nm:{psu:'Tok manbai',hot:'Isitkich plita',cell:'Mis sulfat eritmali vanna',ter:'Raqamli termometr',amp:'Ampermetr',kal:'Kalit'},eye:['psu','ter','amp'],place:'amp',
 p:{m:{t:'Namuna',o:[['Mis sim (suvda isitiladi)','metal'],['Mis sulfat eritmasi','elek']],v:'metal'},T:{t:'Harorat',u:'°C',a:20,b:80,s:5,v:20},U:{t:'Kuchlanish',u:'V',a:2,b:8,s:1,v:6}},
 f:p=>{const R=p.m==='metal'?10*(1+.0039*(p.T-20)):10/(1+.02*(p.T-20));return{R,I:p.U/R,T:p.T,U:p.U}},
 rd:{U:['Kuchlanish','V',2],T:['Harorat','°C',1],I:['Tok kuchi','A',3]},nz:{I:.004},rec:['I'],calc:[['Qarshilik','Ω',r=>r.U/r.I,'R']],g:['T','R'],ser:'m',ind:'T',min:6,
 th:(x,p)=>LABS['1-1'].f({...p,T:x}).R,
 v:['harorat T','tok kuchi I, undan R = U/I','kuchlanish, namunaning o‘lchamlari, eritma konsentratsiyasi'],
 up(V,p,r){const m=p.m==='metal';V.o.cell.visible=!m;V.o.coil.visible=V.o.suv.visible=m;V.color('cell','liq',0x0a4fb4,{o:.8});V.color('suv','liq',0xbfe0ea,{o:.35});
  V.lcd('psu',r.on?[['U',NF(p.U),'V'],['I',NF(r.I),'A']]:[['U','0,00','V'],['I','0,00','A']],'b');V.lcd('ter',[['T',NF(p.T,1),'°C']],'g');V.lcd('amp',[['DC',r.on?NF(r.I,3):'0,000','A']],'g');V.lcd('hot',[['',p.T>20?String(p.T):'--','°C']],'r');
  const a=V.part('kal','arm');if(a)a.rotation.z=r.on?0:.7;V.color('hot','ringm',p.T>20?0xff6a2a:0xd98a3a,{e:0xff3a08,i:(p.T-20)/60*1.6})},
 mt:'chapda metall panjarasidagi elektronlar, o‘ngda eritmadagi ionlar',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const el=p.m==='elek',k=(p.T-20)/60;if(!el){const A=3+k*13;for(let i=0;i<8;i++)for(let j=0;j<4;j++)MIC.ion(x,60+i*75+Math.sin(t*17+i*7+j*3)*A,75+j*78+Math.cos(t*19+i*5+j*11)*A,24,'#e58a4e','Cu²⁺');for(let i=0;i<34;i++){const v=r.on?(46-k*12):0,X=((i*97+t*v*(1+.2*Math.sin(i)))%(w+20)),Y=35+(i*61%330)+Math.sin(t*9+i*2)*(9+k*7);MIC.dot(x,X,Y,6,'#59c7ff','−')}MIC.cap(x,w,h,L3('Metall: elektronlar tebranayotgan ionlarga urilib sochiladi','Металл: электроны рассеиваются на колеблющихся ионах','Metal: electrons are scattered by vibrating ions')+`. T = ${p.T} °C`)}
  else{for(let i=0;i<11;i++){const v=r.on?14+k*30:0,d=(i*137+t*v)%(w+60)-30;MIC.ion(x,d,60+(i*83%270)+Math.sin(t*3+i)*(5+k*8),21,'#e58a4e','Cu²⁺');MIC.ion(x,w-((i*151+40+t*v)%(w+60)-30),75+(i*67%270)+Math.cos(t*3+i)*(5+k*8),25,'#e7c93c','SO₄²⁻')}MIC.cap(x,w,h,L3('Elektrolit: ionlar suv orasida suziladi, isiganda tezroq','Электролит: ионы движутся в воде, при нагреве быстрее','Electrolyte: ions drift through water, faster when hot')+`. T = ${p.T} °C`)}},
 demo:[{t:'Bu stendda bitta savolga javob izlaymiz: <b>qizdirish tokka yordam beradimi yoki xalaqit beradimi?</b> Zanjirda tok manbai, kalit, namuna va ampermetr ketma-ket ulangan.',p:{m:'metal',T:20,U:6},on:false},
 {t:'Birinchi namuna ingichka mis simdan o‘ralgan g‘altak. U suvli stakanda turibdi, stakan isitkich plitada. Suv sim haroratini tekis oshirish uchun kerak.',f:['suv','hot']},
 {t:'Kalitni ulaymiz. Manba <b>6,00 V</b> beryapti, ampermetr <b>0,600 A</b> ko‘rsatdi. Demak, R = 6,00 V : 0,600 A = <b>10,0 Ω</b>.',on:true,f:'amp'},
 {t:'Plitani yoqamiz va haroratni 80 °C ga yetkazamiz. Kuchlanish o‘zgarmadi, ammo tok kamaydi: 0,486 A. Simning qarshiligi <b>12,3 Ω</b> gacha ortdi.',p:{T:80},f:['amp','ter']},
 {t:'Ichkariga qaraymiz. Metallda tokni <b>erkin elektronlar</b> tashiydi. Isigan panjara ionlari kuchliroq tebranadi va elektronlar yo‘lini ko‘proq to‘sadi.',mic:1,f:null},
 {t:'Endi mis sulfat eritmasi. 20 °C da uning qarshiligi ham 10,0 Ω qilib tanlangan. Bu yerda tokni <b>musbat va manfiy ionlar</b> tashiydi.',p:{m:'elek',T:20},f:'cell'},
 {t:'Uni ham 80 °C gacha isitamiz. Tok 0,600 A dan <b>1,320 A</b> gacha ortdi, qarshilik 4,5 Ω ga tushdi. Issiq suv suyuqroq bo‘ladi va ionlar unda tezroq suziladi.',p:{T:80},f:'amp'},
 {t:'Xulosani siz chiqarasiz. Ikki namunani har xil haroratda <b>o‘zingiz o‘lchang</b>, jadval tuzing va grafiklarni solishtiring.',mic:0,f:null}],
 ish:'Namunani tanlang, haroratni o‘zgartiring. Har bir namuna uchun kamida uch xil haroratda tokni o‘lchang. Kuchlanishni o‘zgartirmang.',
 hyp:{a:'harorat ortsa',b:'elektrolitning qarshiligi',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'Mis simning 20 °C dagi qarshiligi necha om?',u:'Ω',a:10,e:.03,s:'R = U/I.',h:'20 °C dagi U ni I ga bo‘ling.'},{t:'Elektrolitning 60 °C dagi qarshiligini o‘lchang. U necha om?',u:'Ω',a:10/1.8,e:.03,s:'20 °C dagidan 1,8 marta kichik.',h:'Namunani eritmaga almashtiring, T = 60 °C ni o‘rnating.'},{t:'Misning qarshilik harorat koeffitsiyentini toping: α = (R − R₂₀) / (R₂₀·ΔT). Javobni 10⁻³ 1/K da yozing.',u:'10⁻³ 1/K',a:3.9,e:.12,s:'Jadvaldagi qiymat 3,9 · 10⁻³ 1/K.',h:'80 °C va 20 °C dagi qarshiliklar farqini 10 Ω · 60 K ga bo‘ling.'}],
 xul:'Harorat 20 °C dan 80 °C gacha ortganda mis simning qarshiligi 10,0 Ω dan 12,3 Ω gacha ortdi, eritmaniki 10,0 Ω dan 4,5 Ω gacha kamaydi. Metallda ionlar tebranishi elektronlarga xalaqit beradi, elektrolitda esa ionlar harakatchanroq bo‘ladi.',
 lim:'Metall uchun R = R₂₀(1 + α(T − 20 °C)), α = 0,0039 1/K; eritma uchun o‘tkazuvchanlik har gradusga 2 % ortadi deb olingan. Model 20–80 °C oralig‘ida to‘g‘ri. Tokning namunani qo‘shimcha isitishi va elektrodlardagi o‘zgarishlar hisobga olinmagan.',
 shot:{p:{m:'elek',T:60}},
 test:[[{m:'metal',T:20,U:6},'I',.6],[{m:'metal',T:80,U:6},'I',.48623],[{m:'elek',T:80,U:6},'I',1.32],[{m:'elek',T:45,U:3},'R',6.66667]]};
})();
(()=>{LABS['1-2']={t:'Mis bilan qoplash',maq:'Katodga cho‘kkan mis massasi tokka va vaqtga qanday bog‘liq ekanini tarozida o‘lchaymiz.',
 sav:'Tok kuchi yoki vaqt 2 marta ortsa, katodda ajralgan mis massasi necha marta ortadi?',
 eq:[['psu','psu',-4.3,-1.1,12],['cell','cell',-.6,-.4],['bal','balance',3,-.6,-6],['pl','plast',2.97,-.8,-6,.646],['kal','switch',-2.4,1.9]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','cell.T1','r',{air:1,up:.5,z:.6}],['cell.T2','psu.T2','b',{air:1,up:.5,z:1.6}]],
 cam:[.2,3.9,9.2,-.4,1,-.1],nm:{psu:'Tok manbai',cell:'Mis sulfatli vanna',bal:'Laboratoriya tarozisi',pl:'Katod plastinasi',kal:'Kalit'},eye:['psu','bal'],place:'bal',
 p:{I:{t:'Tok kuchi',u:'A',a:.5,b:3,s:.5,v:2}},clock:{u:'min',rate:75,max:1800,d:1,k:1/60},
 f:(p,t)=>({m:3.294e-4*p.I*t,I:p.I,tm:t/60,q:p.I*t}),rd:{tm:['Vaqt','min',1],m:['Katod massasining ortishi','g',3]},nz:{m:.004},rec:['tm','m'],
 calc:[['Zaryad','C',r=>r.I*r.tm*60,'q'],['k = m/q','mg/C',r=>r.m/(r.I*r.tm*60)*1000,'k']],g:['q','m'],ind:'I',min:5,th:q=>3.294e-4*q,
 v:['tok kuchi va vaqt, ya’ni zaryad q = It','katodda ajralgan mis massasi m','eritma tarkibi, elektrodlar moddasi'],
 up(V,p,r,t){const w=V.pz||!r.on;V.o.pl.visible=w;const c=V.part('cell','el2');if(c){c.visible=!w;c.scale.x=1+r.m*.7}const a=V.part('cell','el1');if(a)a.scale.x=1-r.m*.25;V.color('cell','liq',0x0a4fb4,{o:.8});V.lcd('psu',r.on&&!V.pz?[['I',NF(p.I),'A'],['U',NF(p.I*1.4),'V']]:[['I','0,00','A'],['U','0,00','V']],'b');V.lcd('bal',[['Δm',w?NF(r.m,3):'-----','g']],'g');const k=V.part('kal','arm');if(k)k.rotation.z=r.on&&!V.pz?0:.7},
 mt:'mis ionlari katodga keladi, elektron oladi va atomga aylanadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h,'#0c2a5c');x.fillStyle='#c4703c';x.fillRect(0,0,58,h);x.fillRect(w-70-r.m*18,0,90,h);MIC.tx(x,'anod +',30,24,'#1a0d05',15);MIC.tx(x,'katod −',w-36,24,'#1a0d05',15);const v=r.on?26*p.I:0;for(let i=0;i<9;i++){const X=60+(i*131+t*v)%(w-150);MIC.ion(x,X,60+(i*71%270)+Math.sin(t*2+i)*6,20,'#e58a4e','Cu²⁺');const Y=w-90-(i*117+40+t*v)%(w-160);MIC.ion(x,Y,85+(i*59%250),24,'#e7c93c','SO₄²⁻')}for(let i=0;i<6;i++)MIC.dot(x,w-45,60+((i*60+t*v*2)%300),6,'#59c7ff','−');MIC.cap(x,w,h,'Katodda: Cu²⁺ + 2e⁻ → Cu. Har bir ion uchun 2 ta elektron')},
 demo:[{t:'Vannada mis sulfat eritmasi va ikkita mis plastina bor. Manbaning musbat qutbiga ulangani <b>anod</b>, manfiysiga ulangani <b>katod</b>.',p:{I:2},on:false,f:'cell'},
 {t:'Katodni avval tarozida tortib, ko‘rsatishni nolga keltiramiz. Endi tarozi faqat <b>qo‘shilgan massani</b> ko‘rsatadi.',f:['bal','pl']},
 {t:'Katodni vannaga tushirib, kalitni ulaymiz. Tok <b>2,00 A</b>. Tajriba tezlashtirilgan: bir sekundda bir daqiqadan ko‘proq vaqt o‘tadi.',on:true,time:0,run:1,f:'psu'},
 {t:'Ichkariga qaraymiz. Musbat mis ionlari katodga keladi, ikkitadan elektron olib <b>neytral atomga</b> aylanadi va plastinaga yopishadi.',mic:1,f:null},
 {t:'10 daqiqada tokni to‘xtatib, katodni quritamiz va tortamiz: <b>0,395 g</b>. O‘tgan zaryad q = 2 A · 600 s = <b>1200 C</b>.',mic:0,time:600,pz:true,f:['bal','pl']},
 {t:'20 daqiqada massa <b>0,791 g</b> bo‘ldi: vaqt ikki baravar, massa ham ikki baravar. Demak, massani zaryad belgilaydi.',time:1200,pz:true,f:['bal','pl']},
 {t:'Endi navbat sizga. Tok va vaqtni o‘zgartirib, har safar <b>to‘xtating, torting</b> va m(q) grafigini tuzing.',on:false,f:null}],
 ish:'Tok kuchini tanlang va boshlang. Istagan paytda to‘xtatib, vaqt va massani yozing, so‘ng davom ettiring. Kamida uch xil tok kuchida o‘lchang.',
 hyp:{a:'zaryad 2 marta ortsa',b:'ajralgan mis massasi',o:['o‘zgarmaydi','2 marta ortadi','4 marta ortadi']},
 q:[{t:'2 A tok 15 minut o‘tganda qancha zaryad o‘tadi?',u:'C',a:1800,e:.01,s:'q = It = 2 · 900.',h:'Vaqtni sekundga o‘tkazing.'},{t:'Grafik qiyaligidan misning elektrokimyoviy ekvivalentini toping.',u:'mg/C',a:.3294,e:.04,s:'Jadvaldagi qiymat 0,329 mg/C.',h:'Massani mg ga o‘tkazib, zaryadga bo‘ling.'},{t:'Topilgan k bo‘yicha 1 g mis olish uchun 2,5 A tok necha minut o‘tishi kerak?',u:'min',a:1000/.3294/2.5/60,e:.05,s:'t = m/(kI).',h:'Avval t ni sekundda toping: t = m/(kI).'}],
 xul:'Har xil tok va vaqtda ham o‘lchovlar bitta to‘g‘ri chiziqqa tushdi: 1200 C da 0,395 g, 2400 C da 0,791 g. Demak, m = kq, mis uchun k ≈ 0,33 mg/C. Massa alohida tokka yoki vaqtga emas, ularning ko‘paytmasiga bog‘liq.',
 lim:'m = kIt, k = 0,3294 mg/C. O‘tgan butun zaryad mis ajralishiga sarflanadi deb olingan. Haqiqiy tajribada juda katta tokda qoplama g‘ovak bo‘ladi, bir qismi to‘kilib ketadi, chayish va quritish ham xatolik beradi.',
 spin(V,p,r,dt){},shot:{p:{I:2},t:600},test:[[{I:2},'m',.39528,600],[{I:3},'m',1.7788,1800],[{I:.5},'q',30,60],[{I:1},'m',0,0]]};

const UB=(p,d=.28)=>{const l=Math.log(11.25*p*d/4.615);return l>0?273.8*p*d/l:Infinity};
LABS['1-3']={t:'Siyrak gazda razryad',maq:'Nay ichidagi havoni so‘rib, gaz qaysi kuchlanishda nurlana boshlashini topamiz.',
 sav:'Gaz bosimi kamaysa, razryadni yoqish osonlashadimi yoki qiyinlashadimi?',
 eq:[['hv','hv',-4,-1.1,12],['nay','gastube',.6,-.5,0,0,1.02],['nas','pump',4.6,-.9,-12]],
 w:[['hv.T1','nay.T1','r',{air:1,up:.5,z:.7}],['hv.T2','nay.T2','b',{f:.6}],['nay.gaz','nas.gaz','s',{f:.35}]],
 cam:[.35,3.5,10.6,.3,1,-.2],nm:{hv:'Yuqori kuchlanish manbai',nay:'Gaz razryad nayi',nas:'Vakuum nasosi va manometr'},eye:['hv','nas'],place:'nas',
 p:{P:{t:'Gaz bosimi',u:'Pa',a:2,b:40,s:1,v:20},U:{t:'Kuchlanish',u:'V',a:0,b:1200,s:10,v:0}},
 f:p=>{const b=UB(p.P),y=p.U>=b;return{U:p.U,I:y?(p.U-.7*b)/100:0,Ub:b,yon:y?1:0,P:p.P}},rd:{U:['Yonish kuchlanishi','V',0],I:['Tok kuchi','mA',2]},rec:['U'],calc:[['Maydon E = U/d','V/m',r=>r.U/.28,'E']],g:['P','U'],ind:'P',min:6,th:x=>UB(x),
 v:['gaz bosimi p','razryad boshlanadigan kuchlanish U','elektrodlar orasi (28 cm), gaz turi (havo)'],
 up(V,p,r){const y=r.on&&r.yon;V.lcd('hv',[['U',r.on?NF(p.U,0):'0','V'],['I',r.on?NF(r.I):'0,00','mA']],'r');V.gauge('nas',p.P,{a:0,b:50,n:5,u:'Pa',round:1});const k=y?Math.min(1,.35+r.I/8):0,c=p.P<8?0x8a6cff:0xe0509a;V.color('nay','plazma',c,{e:c,i:k*2.4,o:k*.5});V.lamp('nay',c,k*5,4)},
 mt:'elektron yo‘lida atomni ionlab, yangi elektron chiqaradi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h,'#0b1020');const n=Math.round(6+p.P*.9);for(let i=0;i<n;i++)MIC.ion(x,40+(i*157%(w-80)),40+(i*83%290),11,'#7f93b8');const e=r.on&&p.U>0;const y=r.on&&r.yon;const m=y?34:e?3:2;for(let i=0;i<m;i++){const X=y?(i*71+t*180)%w:(i*200+t*60*(e?1:0))%w,Y=60+(i*47%260)+Math.sin(t*5+i)*8;MIC.dot(x,X,Y,6,'#59c7ff','−');if(y&&i%3===0)MIC.ion(x,w-(i*71+t*40)%w,Y+20,12,'#ff8a5c','+')}MIC.cap(x,w,h,y?'Zarbiy ionlanish: har to‘qnashuv yangi elektron beradi':p.P>25?'Atomlar zich: elektron tezlanib ulgurmaydi':'Elektronlar kam, razryad yo‘q')},
 demo:[{t:'Shisha nay ichida havo bor, ikki uchida elektrod. O‘ngdagi nasos havoni so‘radi, manometr <b>bosimni</b> ko‘rsatadi.',p:{P:40,U:0},on:true,f:['nay','nas']},
 {t:'Bosim 40 Pa. Kuchlanishni 800 V gacha oshiramiz: tok 0,00 mA, nay qorong‘i. Oddiy sharoitda <b>gaz izolyator</b>.',p:{U:800},f:'hv'},
 {t:'Kuchlanish <b>930 V</b> ga yetganda gaz birdan yonib ketdi va tok paydo bo‘ldi. Shu chegara yonish kuchlanishi deyiladi.',p:{U:930},f:'nay'},
 {t:'Ichkariga qaraymiz. Bitta elektron maydonda tezlanib atomga uriladi va yangi elektron chiqaradi. Ular yana urilib, <b>ko‘chki</b> hosil bo‘ladi.',mic:1,f:null},
 {t:'Nasos bosimni 10 Pa ga tushirdi. Endi <b>400 V</b> kuchlanish yetarli: elektron keyingi atomgacha ko‘proq tezlanib oladi.',mic:0,p:{P:10,U:400},f:['nay','nas']},
 {t:'Bosimni 2 Pa gacha kamaytirsak, 400 V yetmay qoldi. Atomlar juda siyrak, elektron <b>hech narsaga urilmay</b> o‘tib ketadi.',p:{P:2},f:'nay'},
 {t:'Demak, qaysidir bosimda yonish eng oson. Shu bosimni <b>o‘zingiz toping</b>.',p:{P:20,U:0},on:false,f:null}],
 ish:'Bosimni tanlang, kuchlanishni noldan sekin oshiring. Gaz yongan ondagi kuchlanishni yozing. Buni kamida olti xil bosimda takrorlang, 2–8 Pa oralig‘ini zichroq tekshiring.',
 hyp:{a:'gaz bosimi 40 Pa dan 10 Pa gacha kamaysa',b:'yonish kuchlanishi',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'Qaysi bosimda (Pa) yonish kuchlanishi eng kichik bo‘ldi?',u:'Pa',a:4,e:.3,s:'Shu nuqtadan chapda atomlar, o‘ngda yo‘l uzunligi yetishmaydi.',h:'2, 3, 4, 5, 6 Pa da alohida o‘lchang.'},{t:'20 Pa da razryad boshlanganda nay ichidagi maydon kuchlanganligini toping (d = 0,28 m).',u:'V/m',a:UB(20)/.28,e:.05,s:'E = U/d.',h:'20 Pa dagi yonish kuchlanishini 0,28 m ga bo‘ling.'},{t:'20 Pa dagi yonish kuchlanishi eng kichik kuchlanishdan necha marta katta?',u:'',a:UB(20)/UB(4),e:.07,s:'Taxminan ikki marta.',h:'Jadvaldagi ikki qiymatni bo‘ling.'}],
 xul:'Bosim 40 Pa dan 4 Pa gacha kamayganda yonish kuchlanishi 930 V dan 310 V gacha tushdi, 2 Pa da esa yana 500 V ga ko‘tarildi. Zich gazda elektron tezlanib ulgurmaydi, juda siyrak gazda uriladigan atom topmaydi. Shuning uchun eng qulay bosim oraliqda yotadi.',
 lim:'Yonish kuchlanishi Pashen qonuni bilan hisoblangan: havo, tekis elektrodlar, d = 28 cm. Haqiqiy nayda yongandan keyin kuchlanish pasayadi, bu yerda tok ballast qarshilik bilan cheklangan deb olingan. Yuqori kuchlanishli tajribani faqat o‘qituvchi o‘tkazadi.',
 rt:.03,shot:{p:{P:10,U:800}},
 test:[[{P:20,U:0},'Ub',586.6],[{P:10,U:400},'yon',1],[{P:2,U:400},'yon',0],[{P:40,U:920},'yon',0],[{P:40,U:930},'yon',1],[{P:4,U:0},'I',0]]};

LABS['1-4']={t:'Termistor va metall datchik',maq:'Yarimo‘tkazgich termistor va platina datchikni birga qizdirib, qarshiliklarini solishtiramiz.',
 sav:'Harorat ortsa, yarimo‘tkazgichning qarshiligi qanday o‘zgaradi va bu metalldan nimasi bilan farq qiladi?',
 eq:[['hot','hotplate',-.8,-.5],['suv','beaker',-.8,-.45,0,.765],['nt','thermistor',-1.02,-.45,20,1.0],['pt','probe',-.55,-.55,0,.95,.9],['ter','thermo',2,-1.4,-8],['om','dmm',4,-.4,-14]],
 w:p=>[...(p.m==='ntc'?[['nt.T1','om.T1','r',{air:1,up:.5,z:.7}],['nt.T2','om.T2','b',{air:1,up:.3,z:.9}]]:[['pt.T1','om.T1','r',{air:1,up:.5,z:.7}],['pt.T1','om.T2','b',{air:1,up:.35,z:.9}]])],
 cam:[1.2,3.3,8.6,.9,1.05,-.1],nm:{hot:'Isitkich plita',suv:'Suvli stakan',nt:'Termistor',pt:'Platina datchik',ter:'Raqamli termometr',om:'Ommetr'},eye:['ter','om'],place:'om',
 p:{m:{t:'Namuna',o:[['Termistor (yarimo‘tkazgich)','ntc'],['Platina sim (metall)','pt']],v:'ntc'},T:{t:'Harorat',u:'°C',a:10,b:90,s:5,v:25}},
 f:p=>({R:p.m==='ntc'?10*Math.exp(3950*(1/(p.T+273.15)-1/298.15)):1+.0039*p.T,T:p.T}),rd:{R:['Qarshilik','kΩ',3]},nz:{R:.004},rec:['R'],calc:[['1000/T','1/K',r=>1000/(r.T+273.15),'x'],['ln R','',r=>Math.log(r.R),'l']],g:['T','R'],ser:'m',ind:'T',min:6,th:(T,p)=>LABS['1-4'].f({...p,T}).R,free:1,
 v:['harorat T','qarshilik R','namunaning o‘zi, yoritilganlik'],go:'Isitkichni yoqish',
 up(V,p,r){const n=p.m==='ntc';V.o.nt.visible=n;V.o.pt.visible=!n;V.lcd('ter',[['T',NF(p.T,1),'°C']],'g');V.lcd('om',[['Ω',NF(r.R,3),'kΩ']],'g');V.lcd('hot',[['',r.on&&p.T>25?String(p.T):'--','°C']],'r');V.color('suv','liq',0xbfe0ea,{o:.35});V.color('hot','ringm',r.on&&p.T>25?0xff6a2a:0xd98a3a,{e:0xff3a08,i:r.on?Math.max(0,(p.T-25)/65*1.6):0})},
 mt:'issiqlik elektronni bog‘dan uzadi: elektron va kovak juftligi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const n=p.m==='ntc';x.strokeStyle='#38506f';x.lineWidth=3;for(let i=0;i<9;i++)for(let j=0;j<5;j++){const X=45+i*70,Y=45+j*70;if(n){x.beginPath();x.moveTo(X,Y);x.lineTo(X+70,Y);x.moveTo(X,Y);x.lineTo(X,Y+70);x.stroke()}MIC.ion(x,X+Math.sin(t*15+i*5+j)*p.T/30,Y+Math.cos(t*14+i+j*3)*p.T/30,17,n?'#7fb0d8':'#c9ced6',n?'Si':'Pt⁺')}const k=n?Math.round(1+(p.T-10)/80*14):26;for(let i=0;i<k;i++){const X=(i*113+t*40)%w,Y=30+(i*79%290);MIC.dot(x,X,Y,7,'#59c7ff','−');if(n){x.strokeStyle='#ff9a5c';x.lineWidth=3;x.beginPath();x.arc(w-(i*97+t*22)%w,60+(i*61%260),8,0,7);x.stroke()}}MIC.cap(x,w,h,n?`Erkin elektron (ko‘k) va kovaklar (halqa): ${p.T} °C da ${p.T<30?'kam':p.T<60?'ko‘proq':'juda ko‘p'}`:'Metall: erkin elektronlar soni o‘zgarmaydi')},
 demo:[{t:'Suvli stakanga ikki datchik tushirish mumkin: yarimo‘tkazgichdan qilingan <b>termistor</b> yoki platina sim. Ommetr qarshilikni bevosita ko‘rsatadi.',p:{m:'ntc',T:25},on:true,f:['suv','nt']},
 {t:'25 °C da termistorning qarshiligi <b>10,00 kΩ</b>. Bu asbob pasportidagi nominal qiymat.',f:'om'},
 {t:'Suvni 50 °C gacha isitdik. Qarshilik 3,59 kΩ ga tushdi: deyarli <b>uch marta</b> kamaydi.',p:{T:50},f:['om','ter']},
 {t:'Ichkariga qaraymiz. Issiqlik kremniy atomlari orasidagi bog‘larni uzadi. Bo‘shagan elektron va uning o‘rnidagi <b>kovak</b> tok tashiydi.',mic:1,f:null},
 {t:'Endi platina sim. 50 °C da qarshiligi <b>1,195 kΩ</b>. Bu yerda elektronlar soni o‘zgarmaydi, faqat harakati qiyinlashadi.',mic:0,p:{m:'pt'},f:'om'},
 {t:'Platinani 90 °C gacha qizdirsak ham, qarshiligi bor-yo‘g‘i 13 % ortdi. Termistor kichik o‘zgarishni <b>ancha yaxshi sezadi</b>.',p:{T:90},f:['om','ter']},
 {t:'Ikkala namunani o‘zingiz tekshiring va R(T) grafiklarini solishtiring.',p:{m:'ntc',T:25},f:null}],
 ish:'Har bir namuna uchun haroratni 10 °C dan 90 °C gacha oshirib, kamida to‘rt nuqtada qarshilikni yozing.',
 hyp:{a:'harorat ortsa',b:'termistorning qarshiligi',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'Termistor qarshiligi 25 °C dan 50 °C gacha isiganda necha marta kamaydi?',u:'marta',a:Math.exp(3950*(1/298.15-1/323.15)),e:.05,s:'10,00 : 3,59.',h:'25 °C dagi R ni 50 °C dagi R ga bo‘ling.'},{t:'Platina uchun α ni toping (R₀ = 1,000 kΩ). Javobni 10⁻³ 1/K da yozing.',u:'10⁻³ 1/K',a:3.9,e:.12,s:'α = (R/R₀ − 1)/T.',h:'90 °C dagi qarshilikdan foydalaning.'},{t:'Termistor uchun B = ln(R₁/R₂)/(1/T₁ − 1/T₂) kattaligini kelvinda toping.',u:'K',a:3950,e:.05,s:'Pasportdagi qiymat 3950 K.',h:'T ni kelvinga o‘tkazing: 25 °C = 298,15 K.'}],
 xul:'10 °C dan 90 °C gacha isiganda termistor qarshiligi 20,2 kΩ dan 0,93 kΩ gacha, ya’ni 20 martadan ko‘p kamaydi. Platina qarshiligi 1,04 kΩ dan 1,35 kΩ gacha ortdi. Yarimo‘tkazgichda issiqlik yangi zaryad tashuvchilar hosil qiladi, metallda esa ularning soni o‘zgarmaydi.',
 lim:'Termistor R = R₂₅·exp(B(1/T − 1/T₂₅)), B = 3950 K; platina R = R₀(1 + αt). O‘lchash toki datchikni isitmaydi deb olingan.',
 shot:{p:{m:'ntc',T:70}},test:[[{m:'ntc',T:25},'R',10],[{m:'ntc',T:50},'R',3.588],[{m:'pt',T:90},'R',1.351],[{m:'ntc',T:90},'R',.9336]]};

LABS['1-5']={t:'Tranzistor tokni boshqaradi',maq:'Bazaga berilgan juda kichik tok kollektordagi katta tokni qanday boshqarishini o‘lchaymiz.',
 sav:'Baza toki 2 marta ortsa, kollektor toki qanday o‘zgaradi? Bu o‘sishning chegarasi bormi?',
 eq:[['psu','psu',-4.4,-1.2,12],['bb','bread',0,.6,0,0,1.9],['tr','transistor',.1,.55,0,.17,1.35],['led','led',1.05,.55,0,.17,1.5],['rz','resistor',-.8,.75,0,.17,1.15],['ma','dmm',-1.4,-1.5,8],['mk','dmm',3.7,-.6,-14]],
 w:[['psu.T1','mk.T1','r',{f:-1.6}],['mk.T2','led.T2','b',{air:1,up:.3,z:.5}],['led.T1','tr.T2','r',{air:1,up:.12}],['tr.T3','psu.T2','b',{f:1.5}],['rz.T2','tr.T1','y',{air:1,up:.1}],['ma.T2','rz.T1','b',{air:1,up:.2,z:.5}],['psu.T1','ma.T1','r',{air:1,up:.3,z:.6}]],
 cam:[.1,3.8,9.6,-.2,.85,-.1],nm:{psu:'Tok manbai',tr:'Tranzistor',rz:'Baza rezistori',led:'Yuklama: LED',ma:'Mikroampermetr (baza)',mk:'Milliampermetr (kollektor)'},eye:['ma','mk','psu'],place:'mk',
 p:{b:{t:'Tranzistor',o:[['A namuna','100'],['B namuna','220']],v:'100'},B:{t:'Baza toki',u:'µA',a:0,b:100,s:10,v:50},U:{t:'Manba kuchlanishi',u:'V',a:3,b:9,s:1,v:9}},
 f:p=>{const m=(p.U-2.2)/.47;return{Ib:p.B,Ic:Math.min(+p.b*p.B/1000,m),U:p.U,m}},rd:{Ib:['Baza toki','µA',0],Ic:['Kollektor toki','mA',2]},nz:{Ic:.005},rec:['Ic'],calc:[['β = Iₖ/Iᵦ','',r=>r.B?r.Ic*1000/r.B:NaN,'beta']],g:['B','Ic'],ser:'b',ind:'B',min:6,th:(B,p)=>LABS['1-5'].f({...p,B}).Ic,
 v:['baza toki Iᵦ','kollektor toki Iₖ','manba kuchlanishi, yuklama, tranzistor turi'],
 up(V,p,r){V.lcd('psu',[['U',r.on?NF(p.U):'0,00','V'],['I',r.on?NF(r.Ic/1000,3):'0,000','A']],'b');V.lcd('ma',[['DC',r.on?NF(p.B,0):'0','µA']],'g');V.lcd('mk',[['DC',r.on?NF(r.Ic):'0,00','mA']],'g');const k=r.on?Math.min(1,r.Ic/14):0;V.color('led','ledc',0xe01b12,{e:0xff2010,i:k*1.3,o:.85});V.lamp('led',0xff3020,k*3,2.2)},
 mt:'bazadagi oz zaryad kollektorga yo‘l ochadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const B=[['#1c4f7a','n · emitter',0,240],['#7a3c1c','p · baza',240,90],['#1c4f7a','n · kollektor',330,310]];for(const b of B){x.fillStyle=b[0];x.fillRect(b[2],0,b[3],h);MIC.tx(x,b[1],b[2]+b[3]/2,24,'#e8f1ff',16)}const k=r.on?r.Ic:0,n=Math.round(4+k*2.2);for(let i=0;i<n;i++){const X=k>0?(i*89+t*150)%w:(i*53%220);MIC.dot(x,X,60+(i*67%260),6,'#59c7ff','−')}for(let i=0;i<(r.on?p.B/20:0);i++)MIC.dot(x,285,h-50-((i*60+t*50)%120),6,'#ff9a5c','+');MIC.cap(x,w,h,k>0?`Baza ${p.B} µA, kollektor ${NF(r.Ic,1)} mA`:'Baza toki nol: kollektorga yo‘l yopiq')},
 demo:[{t:'Tranzistorda uch chiqish bor: <b>emitter, baza va kollektor</b>. Kollektor zanjiriga LED ulangan, uning toki asosiy tok.',p:{b:'100',B:0,U:9},on:true,f:['tr','led']},
 {t:'Baza toki nol. Manba 9 V berib turibdi, ammo LED yonmaydi: tranzistor <b>yopiq</b>.',f:'mk'},
 {t:'Bazaga atigi 20 µA berdik. Kollektorda <b>2,00 mA</b> tok paydo bo‘ldi: 100 marta katta.',p:{B:20},f:['ma']},
 {t:'Ichkarida elektronlar emitterdan yupqa baza orqali kollektorga o‘tadi. Bazadagi oz tok shu <b>yo‘lni ochib turadi</b>.',mic:1,f:null},
 {t:'Baza tokini 100 µA qilamiz. Kollektor toki 10,00 mA, LED ravshan yonadi. Nisbat o‘zgarmadi: <b>β = 100</b>.',mic:0,p:{B:100},f:['mk','led']},
 {t:'B namunaning β si 220. Lekin tok 22 mA emas, <b>14,47 mA</b> da to‘xtadi: endi uni manba va yuklama cheklaydi. Bu holat to‘yinish deyiladi.',p:{b:'220'},f:'mk'},
 {t:'Ikki tranzistor uchun Iₖ(Iᵦ) grafigini <b>o‘zingiz tuzing</b> va to‘yinish boshlanadigan nuqtani toping.',p:{b:'100',B:0},f:null}],
 ish:'Manba 9 V. Baza tokini 0 dan 100 µA gacha oshirib, kollektor tokini yozing. So‘ng B namunada takrorlang.',
 hyp:{a:'baza toki 2 marta ortsa',b:'kollektor toki (to‘yinishgacha)',o:['o‘zgarmaydi','2 marta ortadi','2 marta kamayadi']},
 q:[{t:'A namunaning tok bo‘yicha kuchaytirish koeffitsiyenti β nechaga teng?',u:'',a:100,e:.04,s:'β = Iₖ/Iᵦ.',h:'mA ni µA ga o‘tkazib bo‘ling.'},{t:'B namuna 9 V da qaysi baza tokida to‘yinadi?',u:'µA',a:14.468/220*1000,e:.09,s:'Iᵦ = 14,47 mA : 220.',h:'Eng katta kollektor tokini β ga bo‘ling.'},{t:'Manba 5 V bo‘lsa, to‘yinish toki necha mA? (R = 470 Ω, LED va tranzistorda jami 2,2 V tushadi)',u:'mA',a:2.8/.47,e:.04,s:'I = (5 − 2,2)/470.',h:'Rezistorga qoladigan kuchlanishni toping.'}],
 xul:'A namunada baza toki 20 µA dan 100 µA gacha ortganda kollektor toki 2,0 mA dan 10,0 mA gacha ortdi, β = 100. B namunada β = 220, lekin tok 14,5 mA dan oshmadi. Tranzistor energiya yaratmaydi: u manba energiyasini kichik tok bilan boshqaradi.',
 lim:'Iₖ = βIᵦ, to‘yinishda Iₖ = (U − 2,2 V)/470 Ω. β ning haroratga va kollektor kuchlanishiga bog‘liqligi hisobga olinmagan.',
 shot:{p:{b:'100',B:100,U:9}},test:[[{b:'100',B:50,U:9},'Ic',5],[{b:'220',B:100,U:9},'Ic',14.468],[{b:'100',B:0,U:9},'Ic',0],[{b:'220',B:100,U:3},'Ic',1.7021]]};

const DI={si:[4e-9,.0475],qz:[1.1e-18,.0517],kk:[3.2e-22,.0646]};
LABS['1-6']={t:'Diodning volt-amper tavsifi',maq:'Kremniy diod, qizil va ko‘k LED uchun I(U) grafigini olamiz va ochilish kuchlanishini aniqlaymiz.',
 sav:'Diod qaysi kuchlanishdan boshlab tok o‘tkazadi va bu uning materialiga bog‘liqmi?',
 eq:[['psu','psu',-4.4,-1.1,12],['bb','bread',0,.5,0,0,2],['di','diode',.15,.5,0,.18,1.9],['lq','led',.15,.5,0,.18,1.9],['lk','led',.15,.5,0,.18,1.9],['rz','resistor',-1.05,.5,0,.18,1.3],['v','dmm',1.5,-1.6,-6],['a','dmm',4,-.5,-14]],
 w:p=>{const n={si:'di',qz:'lq',kk:'lk'}[p.m],q=p.y==='t';return[['psu.T1','rz.T1','r',{f:1}],['rz.T2',n+(q?'.T2':'.T1'),'r',{air:1,up:.12}],[n+(q?'.T1':'.T2'),'a.T1','b',{air:1,up:.2,z:.5}],['a.T2','psu.T2','b',{f:1.4}],[n+'.T1','v.T1','r',{air:1,up:.35}],[n+'.T2','v.T2','b',{air:1,up:.3}]]},
 cam:[.1,3.8,9.6,-.1,.85,-.1],nm:{psu:'Sozlanadigan manba',di:'Kremniy diod',rz:'Himoya rezistori',v:'Voltmetr',a:'Milliampermetr'},eye:['v','a'],place:'v',
 p:{m:{t:'Namuna',o:[['Kremniy diod','si'],['Qizil LED','qz'],['Ko‘k LED','kk']],v:'si'},y:{t:'Ulanish',o:[['To‘g‘ri','o'],['Teskari','t']],v:'o'},E:{t:'Manba',u:'V',a:0,b:6,s:.1,v:0}},
 f:p=>{const [s,n]=DI[p.m];if(p.y==='t')return{U:-p.E,I:0,m:p.m};let a=0,b=p.E;for(let i=0;i<60;i++){const u=(a+b)/2;(s*(Math.exp(u/n)-1)*220+u>p.E)?b=u:a=u}return{U:a,I:(p.E-a)/220*1000}},rd:{U:['Diod kuchlanishi','V',2],I:['Tok kuchi','mA',2]},nz:{I:.003},rec:['U','I'],calc:[['Quvvat P = UI','mW',r=>r.U*r.I,'W']],g:['U','I'],ser:'m',ind:'E',min:8,
 v:['manba kuchlanishi va ulanish yo‘nalishi','dioddagi kuchlanish U va tok I','himoya rezistori 220 Ω, xona harorati'],
 up(V,p,r){const M={si:'di',qz:'lq',kk:'lk'};for(const k in M){const o=V.o[M[k]];o.visible=k===p.m;o.rotation.y=p.y==='t'?Math.PI:0}V.lcd('psu',[['E',r.on?NF(p.E,1):'0,0','V'],['I',r.on?NF(r.I/1000,3):'0,000','A']],'b');V.lcd('v',[['DC',r.on?NF(r.U):'0,00','V']],'g');V.lcd('a',[['DC',r.on?NF(r.I):'0,00','mA']],'g');const k=r.on?Math.min(1,r.I/14):0;V.color('lq','ledc',0xe01b12,{e:0xff2010,i:p.m==='qz'?k*1.3:0,o:.85});V.color('lk','ledc',0x2a6bff,{e:0x2060ff,i:p.m==='kk'?k*1.3:0,o:.85});V.lamp(p.m==='kk'?'lk':'lq',p.m==='kk'?0x3070ff:0xff3020,p.m==='si'?0:k*3,2.4)},
 mt:'p-n o‘tishda to‘siq qatlamining kengligi',
 mic(x,w,h,t,p,r){const f=p.y==='o',u=r.on?p.E:0,d=f?Math.max(8,70-u*30):70+u*16;x.fillStyle='#5b2f1c';x.fillRect(0,0,w/2,h);x.fillStyle='#17456e';x.fillRect(w/2,0,w/2,h);x.fillStyle='#0b1626';x.fillRect(w/2-d,0,2*d,h);MIC.tx(x,'p',40,28);MIC.tx(x,'n',w-40,28);const v=r.on&&r.I>.2?70+r.I*5:0;for(let i=0;i<16;i++){const Y=60+(i*53%270);let a=(i*47+t*v)%(w/2-d-20);if(v)a=(i*47+t*v)%(w/2);MIC.dot(x,a,Y,7,'#ff9a5c','+');MIC.dot(x,w-a,Y+16,7,'#59c7ff','−')}MIC.cap(x,w,h,!f?'Teskari ulanish: to‘siq kengayadi, tok yo‘q':v?'To‘g‘ri ulanish: to‘siq yo‘qoldi, tok o‘tyapti':'To‘siq hali yopiq')},
 demo:[{t:'Zanjirda sozlanadigan manba, <b>220 Ω himoya rezistori</b> va diod bor. Voltmetr diodga parallel, milliampermetr ketma-ket ulangan.',p:{m:'si',y:'o',E:0},on:true,f:['di','rz']},
 {t:'Manbani 0,4 V qildik. Tok deyarli nol: p-n o‘tishdagi <b>to‘siq qatlam</b> hali yopiq.',p:{E:.4},f:'a'},
 {t:'3 V da diodda atigi <b>0,70 V</b>, tok esa 10 mA ga yaqin. Ochilgandan keyin kuchlanish sekin, tok tez o‘sadi.',p:{E:3},f:['v','a']},
 {t:'Diodni teskari ulaymiz. Manba 6 V bo‘lsa ham tok <b>0,00 mA</b>. Diod tokni faqat bir tomonga o‘tkazadi.',p:{y:'t',E:6},f:'di'},
 {t:'Ichki ko‘rinish: teskari ulanganda elektron va kovaklar chegaradan <b>uzoqlashadi</b>, to‘siq kengayadi.',mic:1,f:null},
 {t:'Qizil LED taxminan 1,9 V da ochiladi va nur sochadi. Ko‘k LED uchun <b>2,9 V</b> kerak: uning fotonlari energiyasi katta.',mic:0,p:{m:'kk',y:'o',E:6},f:['lk','v']},
 {t:'Uch namunaning grafigini bitta koordinata tekisligida <b>o‘zingiz tuzing</b>.',p:{m:'si',E:0},f:null}],
 ish:'Manbani noldan kichik qadam bilan oshiring, voltmetr va milliampermetr ko‘rsatishini yozing. Ochilish joyi yaqinida nuqtalarni zichroq oling. Bitta o‘lchovni teskari ulanishda ham bajaring.',
 hyp:{a:'kuchlanish ochilish chegarasidan oshsa',b:'tok',o:['sekin va to‘g‘ri chiziq bo‘yicha ortadi','juda tez ortadi','o‘zgarmaydi']},
 q:[{t:'Kremniy dioddan 10 mA tok o‘tganda unda qancha kuchlanish tushadi?',u:'V',a:.7,e:.06,s:'Kremniy uchun 0,6–0,7 V xos.',h:'10 mA atrofidagi nuqtani jadvaldan toping.'},{t:'Manba 6 V, diodda 0,71 V. Rezistor (220 Ω) orqali o‘tgan tokni hisoblang.',u:'mA',a:5.29/.22,e:.04,s:'I = (6 − 0,71)/220.',h:'Rezistordagi kuchlanish 6 − 0,71 V.'},{t:'Ko‘k LED ochilish kuchlanishi qizilnikidan taxminan necha marta katta (10 mA da)?',u:'marta',a:2.9/1.9,e:.08,s:'2,9 : 1,9 ≈ 1,5.',h:'Ikkala LED uchun 10 mA dagi U ni oling.'}],
 xul:'Kremniy diod 0,6–0,7 V da, qizil LED 1,9 V atrofida, ko‘k LED 2,9 V atrofida ochildi. Chegaradan keyin kuchlanishning kichik o‘zgarishi tokni bir necha marta oshirdi. Teskari ulanishda tok nolga teng bo‘ldi. Demak, diod Om qonuniga bo‘ysunmaydi.',
 lim:'I = I₀(exp(U/nφ) − 1) tenglamasi 220 Ω rezistor bilan birga yechilgan. Teskari tok (nanoamperlar) ekranda ko‘rinmaydi, teshilish hodisasi kiritilmagan.',
 shot:{p:{m:'qz',y:'o',E:5}},test:[[{m:'si',y:'o',E:3},'I',10.45],[{m:'si',y:'t',E:6},'I',0],[{m:'si',y:'t',E:6},'U',-6],[{m:'kk',y:'o',E:6},'U',2.93],[{m:'qz',y:'o',E:4},'U',1.9],[{m:'si',y:'o',E:0},'I',0]]};
})();
(()=>{// 1.1 ovozli namoyish: T subtitr [uz, ru, en], o ovoz matni, c: [ovoz ulushi, amal]
(()=>{const window_=typeof window!=='undefined'?window:global;window_.LABS['1-1'].demo=[
{p:{m:'metal',T:20,U:6},on:false,c:[[.35,{f:'psu'}],[.55,{f:'kal'}],[.72,{f:'cell'}],[.86,{f:'amp'}]],
T:["Bu stendda bitta savolga javob izlaymiz: <b>qizdirish tokka yordam beradimi yoki xalaqit beradimi?</b> Zanjirda tok manbai, kalit, namuna va ampermetr ketma-ket ulangan.","На этом стенде мы ищем ответ на один вопрос: <b>нагрев помогает току или мешает?</b> Источник, ключ, образец и амперметр соединены последовательно.","On this bench we look for the answer to one question: <b>does heating help the current or hinder it?</b> The supply, switch, sample and ammeter are connected in series."],
o:["Bu stendda bitta savolga javob izlaymiz: qizdirish tokka yordam beradimi yoki xalaqit beradimi? Zanjirda tok manbai, kalit, namuna va ampermetr ketma-ket ulangan.","На этом стенде мы ищем ответ на один вопрос: нагрев помогает току или мешает? Источник, ключ, образец и амперметр соединены последовательно.","On this bench we look for the answer to one question: does heating help the current or hinder it? The supply, switch, sample and ammeter are connected in series."]},
{f:'suv',c:[[.4,{f:['suv','hot']}],[.7,{f:'ter'}]],
T:["Birinchi namuna ingichka mis simdan o‘ralgan g‘altak. U suvli stakanda, stakan esa isitkich plitada turibdi. Suv simni bir tekis isitadi, termometr haroratni ko‘rsatadi.","Первый образец: катушка из тонкой медной проволоки. Она стоит в стакане с водой, а стакан на нагревательной плитке. Вода прогревает провод равномерно, термометр показывает температуру.","The first sample is a coil of thin copper wire. It stands in a beaker of water on a hot plate. The water heats the wire evenly, and the thermometer shows the temperature."],
o:["Birinchi namuna ingichka mis simdan o‘ralgan g‘altak. U suvli stakanda, stakan esa isitkich plitada turibdi. Suv simni bir tekis isitadi, termometr haroratni ko‘rsatadi.","Первый образец: катушка из тонкой медной проволоки. Она стоит в стакане с водой, а стакан на нагревательной плитке. Вода прогревает провод равномерно, термометр показывает температуру.","The first sample is a coil of thin copper wire. It stands in a beaker of water on a hot plate. The water heats the wire evenly, and the thermometer shows the temperature."]},
{f:'kal',c:[[.1,{on:true}],[.22,{f:'psu'}],[.45,{f:'amp'}]],
T:["Kalitni ulaymiz. Manba <b>6,00 V</b> beryapti, ampermetr <b>0,600 A</b> ko‘rsatdi. Demak, R = 6,00 V : 0,600 A = <b>10,0 Ω</b>.","Замыкаем ключ. Источник даёт <b>6,00 В</b>, амперметр показывает <b>0,600 А</b>. Значит, R = 6,00 В : 0,600 А = <b>10,0 Ом</b>.","We close the switch. The supply gives <b>6.00 V</b> and the ammeter reads <b>0.600 A</b>. So R = 6.00 V / 0.600 A = <b>10.0 Ω</b>."],
o:["Kalitni ulaymiz. Manba olti volt beryapti, ampermetr nol butun mingdan olti yuz amper ko‘rsatdi. Kuchlanishni tok kuchiga bo‘lsak, qarshilik o‘n om chiqadi.","Замыкаем ключ. Источник даёт шесть вольт, амперметр показывает шесть десятых ампера. Делим напряжение на силу тока и получаем сопротивление десять ом.","We close the switch. The supply gives six volts and the ammeter reads zero point six amperes. Dividing voltage by current gives a resistance of ten ohms."]},
{f:'hot',c:[[.12,{p:{T:80}}],[.32,{f:['amp','ter']}],[.6,{f:'amp'}]],
T:["Plitani yoqamiz va suvni 80 °C gacha isitamiz. Kuchlanish o‘zgarmadi, ammo tok <b>0,486 A</b> gacha kamaydi. Simning qarshiligi <b>12,3 Ω</b> gacha ortdi.","Включаем плитку и нагреваем воду до 80 °C. Напряжение не изменилось, а ток упал до <b>0,486 А</b>. Сопротивление провода выросло до <b>12,3 Ом</b>.","We switch on the plate and heat the water to 80 °C. The voltage has not changed, but the current fell to <b>0.486 A</b>. The resistance of the wire rose to <b>12.3 Ω</b>."],
o:["Plitani yoqamiz va suvni sakson gradusgacha isitamiz. Kuchlanish o‘zgarmadi, ammo tok kamaydi. Demak, simning qarshiligi ortdi: endi u o‘n ikki butun o‘ndan uch om.","Включаем плитку и нагреваем воду до восьмидесяти градусов. Напряжение не изменилось, а ток уменьшился. Значит, сопротивление провода выросло: теперь оно двенадцать целых три десятых ома.","We switch on the plate and heat the water to eighty degrees. The voltage has not changed, but the current has fallen. So the resistance of the wire has risen: it is now twelve point three ohms."]},
{mic:1,f:null,
T:["Ichkariga qaraymiz. Metallda tokni <b>erkin elektronlar</b> tashiydi. Isigan panjaraning ionlari kuchliroq tebranadi va elektronlarni ko‘proq sochib yuboradi.","Заглянем внутрь. В металле ток переносят <b>свободные электроны</b>. Ионы нагретой решётки колеблются сильнее и чаще рассеивают электроны.","Let us look inside. In a metal the current is carried by <b>free electrons</b>. The ions of the heated lattice vibrate more strongly and scatter the electrons more often."],
o:["Ichkariga qaraymiz. Metallda tokni erkin elektronlar tashiydi. Isigan panjaraning ionlari kuchliroq tebranadi va elektronlarni ko‘proq sochib yuboradi.","Заглянем внутрь. В металле ток переносят свободные электроны. Ионы нагретой решётки колеблются сильнее и чаще рассеивают электроны.","Let us look inside. In a metal the current is carried by free electrons. The ions of the heated lattice vibrate more strongly and scatter the electrons more often."]},
{p:{m:'elek',T:20},f:'cell',c:[[.35,{f:['ter','amp']}],[.62,{mic:1}]],mic:0,
T:["Endi mis sulfat eritmasi. 20 °C da uning qarshiligi ham 10,0 Ω qilib tanlangan. Bu yerda tokni <b>musbat va manfiy ionlar</b> tashiydi.","Теперь раствор медного купороса. При 20 °C его сопротивление тоже подобрано равным 10,0 Ом. Здесь ток переносят <b>положительные и отрицательные ионы</b>.","Now the copper sulfate solution. At 20 °C its resistance is also set to 10.0 Ω. Here the current is carried by <b>positive and negative ions</b>."],
o:["Endi mis sulfat eritmasi. Yigirma gradusda uning qarshiligi ham o‘n om qilib tanlangan. Bu yerda tokni musbat va manfiy ionlar tashiydi.","Теперь раствор медного купороса. При двадцати градусах его сопротивление тоже подобрано равным десяти омам. Здесь ток переносят положительные и отрицательные ионы.","Now the copper sulfate solution. At twenty degrees its resistance is also set to ten ohms. Here the current is carried by positive and negative ions."]},
{f:'hot',mic:1,c:[[.08,{p:{T:80}}],[.25,{f:'amp'}]],
T:["Uni ham 80 °C gacha isitamiz. Tok 0,600 A dan <b>1,320 A</b> gacha ortdi, qarshilik 4,5 Ω ga tushdi. Issiq eritmaning qovushqoqligi kichik, ionlar unda tezroq suziladi.","Нагреем и его до 80 °C. Ток вырос с 0,600 А до <b>1,320 А</b>, сопротивление упало до 4,5 Ом. Вязкость горячего раствора меньше, ионы движутся в нём быстрее.","We heat it to 80 °C as well. The current rose from 0.600 A to <b>1.320 A</b> and the resistance fell to 4.5 Ω. A hot solution is less viscous, so the ions drift faster."],
o:["Uni ham sakson gradusgacha isitamiz. Bu safar tok ikki martadan ko‘proq ortdi, qarshilik esa to‘rt yarim omga tushdi. Issiq eritmaning qovushqoqligi kichik, ionlar unda tezroq suziladi.","Нагреем и его до восьмидесяти градусов. На этот раз ток вырос больше чем вдвое, а сопротивление упало до четырёх с половиной ом. Вязкость горячего раствора меньше, ионы движутся в нём быстрее.","We heat it to eighty degrees as well. This time the current more than doubled, and the resistance fell to four and a half ohms. A hot solution is less viscous, so the ions drift faster."]},
{mic:0,f:null,
T:["Xulosani siz chiqarasiz. Stend boshlang‘ich holatga qaytadi. Ikki namunani har xil haroratda <b>o‘zingiz o‘lchang</b>, jadval tuzing va grafiklarni solishtiring.","Вывод сделаете вы. Стенд вернётся в исходное состояние. <b>Измерьте сами</b> оба образца при разных температурах, составьте таблицу и сравните графики.","The conclusion is yours to draw. The bench now returns to its starting state. <b>Measure both samples yourself</b> at different temperatures, fill in the table and compare the graphs."],
o:["Xulosani siz chiqarasiz. Stend boshlang‘ich holatga qaytadi. Ikki namunani har xil haroratda o‘zingiz o‘lchang, jadval tuzing va grafiklarni solishtiring.","Вывод сделаете вы. Стенд вернётся в исходное состояние. Измерьте сами оба образца при разных температурах, составьте таблицу и сравните графики.","The conclusion is yours to draw. The bench now returns to its starting state. Measure both samples yourself at different temperatures, fill in the table and compare the graphs."]}];
window_.LABS['1-1'].demo.forEach(s=>s.t=s.T[0])})();
})();
(()=>{const M0=4*Math.PI*1e-7;
const BF=(s,I,d)=>{d/=100;return s==='sim'?M0*10*I/(2*Math.PI*d):s==='halqa'?M0*100*I*.0025/(2*Math.pow(.0025+d*d,1.5)):M0*200*I/(2*.2)*((d+.1)/Math.hypot(.03,d+.1)-(d-.1)/Math.hypot(.03,d-.1))};
LABS['2-1']={t:'Sim, halqa va g‘altak maydoni',maq:'Teslametr bilan uch xil tokli o‘tkazgich atrofidagi magnit induksiyani o‘lchaymiz.',
 sav:'Magnit induksiya tokka va masofaga qanday bog‘liq? Sim shakli o‘zgarsa-chi?',
 eq:[['psu','psu',-4.4,-1.2,12],['sim','shina',-1,-.3],['hal','halqa',-1,-.3],['gal','solen',-1,-.3],['zond','hzond',-.5,-.3],['tm','teslam',3.6,-.9,-12],['kal','switch',-2.6,1.8]],
 w:p=>{const n={sim:'sim',halqa:'hal',galt:'gal'}[p.m];return[['psu.T1','kal.T1','r'],['kal.T2',n+'.T1','r',{f:.2}],[n+'.T2','psu.T2','b',{f:1.2}],['zond.T1','tm.T1','s',{air:1,up:.4,z:.3}]]},
 cam:[0,3.8,9.8,-.35,1,-.1],nm:{psu:'Tok manbai',sim:'10 tomirli to‘g‘ri sim',hal:'Halqa (100 o‘ram)',gal:'G‘altak (200 o‘ram)',zond:'Xoll zondi',tm:'Teslametr',kal:'Kalit'},eye:['psu','tm'],place:'tm',
 p:{m:{t:'O‘tkazgich',o:[['To‘g‘ri sim (10 tomir)','sim'],['Halqa, 100 o‘ram','halqa'],['G‘altak, 200 o‘ram','galt']],v:'sim'},I:{t:'Tok kuchi',u:'A',a:0,b:5,s:.5,v:5},d:{t:'Masofa (o‘qdan yoki markazdan)',u:'cm',a:1,b:12,s:.5,v:5}},
 f:p=>({B:BF(p.m,p.I,p.d)*1000,I:p.I}),rd:{B:['Magnit induksiya','mT',3]},nz:{B:.004},rec:['B'],calc:[['1/d','1/cm',r=>1/r.d,'u']],g:['d','B'],ser:'m',ind:'d',min:6,th:(d,p)=>BF(p.m,p.I,d)*1000,
 v:['zond masofasi d yoki tok I','magnit induksiya B','o‘tkazgich shakli, zond yo‘nalishi'],
 up(V,p,r){V.o.sim.visible=p.m==='sim';V.o.hal.visible=p.m==='halqa';V.o.gal.visible=p.m==='galt';V.put('zond',-1+p.d/10);const a=V.part('kal','arm');if(a)a.rotation.z=r.on?0:.7;V.lcd('psu',[['I',r.on?NF(p.I):'0,00','A'],['U',r.on?NF(p.I*.8):'0,00','V']],'b');V.lcd('tm',[['B',r.on?NF(r.B,3):'0,000','mT']],'g')},
 mt:'kuch chiziqlari: rang quyuqligi induksiyani bildiradi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const k=r.on?p.I/5:0;if(p.m==='sim'){const X=w/2,Y=h/2-20;for(let i=1;i<8;i++){const R=i*i*3+18;x.strokeStyle=`rgba(80,190,255,${Math.min(1,k*3/i)})`;x.lineWidth=3;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();const a=-t*1.2/i;if(k)MIC.dot(x,X+R*Math.cos(a),Y+R*Math.sin(a),5,'#ffd24a')}MIC.ion(x,X,Y,16,'#e58a4e','•')}else{const L=p.m==='halqa'?20:190,X=w/2,Y=h/2-20;for(let i=-3;i<=3;i++){x.strokeStyle=`rgba(80,190,255,${k*.95})`;x.lineWidth=3;x.beginPath();x.ellipse(X,Y+(i<0?-1:1)*(70+Math.abs(i)*32),L*.6+60+Math.abs(i)*34,Math.abs(i)*30+8,0,0,7);if(i)x.stroke()}for(let i=0;i<4;i++)if(k)MIC.arr(x,X-L-60,Y-30+i*20,X+L+60,Y-30+i*20,'#ffd24a',2);const n=p.m==='halqa'?1:9;for(let i=0;i<n;i++)for(const s of[-1,1])MIC.ion(x,X+(n>1?(i-4)*44:0),Y+s*52,13,'#e58a4e',s<0?'•':'×')}MIC.cap(x,w,h,p.m==='sim'?'Sim atrofida chiziqlar aylana, uzoqda siyraklashadi':p.m==='halqa'?'Halqa markazida hamma bo‘lak maydoni qo‘shiladi':'G‘altak ichida chiziqlar parallel va zich')},
 demo:[{t:'Stendda <b>10 tomirli to‘g‘ri sim</b> tik turibdi. Tok har tomirdan o‘tadi. Zond uchidagi datchik magnit induksiyani o‘lchaydi.',p:{m:'sim',I:5,d:2},on:false,f:['sim','zond']},
 {t:'Kalit ochiq, teslametr <b>0,000 mT</b>. Avval nolni tekshiramiz: Yer maydoni va xona fonini asbob ayirib tashlagan.',f:'tm'},
 {t:'Tokni ulaymiz: 5 A. Simdan 2 cm masofada <b>0,500 mT</b>. Kalitni uzsak, maydon ham darhol yo‘qoladi.',on:true,f:['tm','zond']},
 {t:'Zondni 4 cm ga suramiz: 0,250 mT. Masofa 2 marta ortdi, induksiya <b>2 marta kamaydi</b>.',p:{d:4},f:['zond','sim']},
 {t:'Ichki ko‘rinish: kuch chiziqlari simni <b>aylana</b> bo‘lib o‘raydi. Uzoqlashgan sari ular siyrak.',mic:1,f:null},
 {t:'Endi halqa. 100 o‘ram, markaz yaqinida <b>5,9 mT</b>. Sim halqa qilib egilganda bo‘laklar maydoni bir joyda qo‘shiladi.',mic:0,p:{m:'halqa',d:1},f:['hal','zond']},
 {t:'G‘altak ichida zondni 1 cm dan 6 cm gacha sursak ham, induksiya juda oz o‘zgaradi: <b>6,01 dan 5,60 mT</b> gacha. Maydon bir jinsli.',p:{m:'galt',d:6},f:['gal','zond']},
 {t:'Uch o‘tkazgich uchun B(d) grafigini <b>o‘zingiz tuzing</b>. Tokning ta’sirini ham tekshiring.',p:{m:'sim',d:5},f:null}],
 ish:'O‘tkazgichni tanlang, tokni 5 A qiling. Zondni 1 dan 12 cm gacha surib, induksiyani yozing. So‘ng masofani o‘zgartirmay, tokni kamaytirib tekshiring.',
 hyp:{a:'to‘g‘ri simdan masofa 2 marta ortsa',b:'magnit induksiya',o:['o‘zgarmaydi','2 marta kamayadi','4 marta kamayadi']},
 q:[{t:'To‘g‘ri sim uchun B · d ko‘paytmasini toping (5 A). Natijani mT·cm da yozing.',u:'mT·cm',a:1,e:.05,s:'Ko‘paytma o‘zgarmas, demak B ~ 1/d.',h:'Jadvalning istalgan qatoridagi B ni d ga ko‘paytiring.'},{t:'G‘altak ichida, markazdan 1 cm da, 5 A tokda induksiya qancha?',u:'mT',a:BF('galt',5,1)*1000,e:.03,s:'μ₀NI/L = 6,28 mT ga yaqin.',h:'G‘altakni tanlab, d = 1 cm qiling.'},{t:'Halqada tok 5 A dan 2 A ga kamaysa, 1 cm dagi induksiya necha mT bo‘ladi?',u:'mT',a:BF('halqa',2,1)*1000,e:.04,s:'B tokka proporsional.',h:'5 A dagi qiymatni 2/5 ga ko‘paytiring va tekshiring.'}],
 xul:'To‘g‘ri sim uchun 2 cm da 0,500 mT, 4 cm da 0,250 mT: B masofaga teskari proporsional. Uchala o‘tkazgichda ham B tokka to‘g‘ri proporsional. G‘altak ichida maydon deyarli bir jinsli (6 mT), uchidan tashqarida tez kamayadi.',
 lim:'Bio–Savar formulalari: cheksiz uzun sim, yupqa halqa (R = 5 cm), uzunligi 20 cm, radiusi 3 cm g‘altak. Yer maydoni ayirib tashlangan. Simning chekli uzunligi va qaytish simlarining maydoni hisobga olinmagan.',
 shot:{p:{m:'galt',I:5,d:5}},test:[[{m:'sim',I:5,d:2},'B',.5],[{m:'sim',I:5,d:4},'B',.25],[{m:'halqa',I:5,d:1},'B',5.924],[{m:'galt',I:5,d:1},'B',6.0127],[{m:'galt',I:0,d:1},'B',0]]};

LABS['2-2']={t:'Amper kuchini tarozida o‘lchash',maq:'Magnit tarozida turibdi, sim esa uning qutblari orasida. Tok ulanganda tarozi ko‘rsatishi o‘zgaradi.',
 sav:'Amper kuchi tok kuchiga va maydondagi sim uzunligiga qanday bog‘liq?',
 eq:[['psu','psu',-4.2,-1,12],['bal','balance',.4,-.3],['mag','umag',.4,-.5,0,.646],['sim','lpan',.4,-.5,0,1.06],['sht','stand',.4,-2.15,0,0,1],['qis','clamp',.4,-2.42,180,2.2,1.32],['kal','switch',-2.2,1.9],['amp','dmm',3.6,-.6,-14]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','sim.T1','r',{air:1,up:.5,z:1}],['sim.T2','amp.T1','r',{air:1,up:.4,z:0}],['amp.T2','psu.T2','b',{f:1}]],
 cam:[-.1,3.8,9.7,-.2,1.05,-.3],nm:{psu:'Tok manbai',bal:'Laboratoriya tarozisi',mag:'Taqa magnit',sim:'Sim ramkasi',amp:'Ampermetr',kal:'Kalit',qis:'Shtativ qisqichi'},eye:['bal','amp'],place:'amp',
 p:{I:{t:'Tok kuchi',u:'A',a:0,b:5,s:.5,v:3},L:{t:'Maydondagi sim uzunligi',u:'cm',a:2,b:8,s:2,v:8},y:{t:'Tok yo‘nalishi',o:[['Oldinga','1'],['Orqaga','-1']],v:'1'}},
 f:p=>{const F=.12*3*p.I*p.L/100*+p.y;return{F:F*1000,m:F/9.81*1000,I:p.I}},rd:{m:['Tarozi ko‘rsatishining o‘zgarishi','g',2],I:['Tok kuchi','A',2]},nz:{m:.004},rec:['m'],calc:[['Kuch F = mg','mN',r=>r.m*9.81,'F']],g:['I','F'],ser:null,ind:'I',min:6,th:(I,p)=>LABS['2-2'].f({...p,I}).F,
 v:['tok kuchi I yoki sim uzunligi L','tarozi ko‘rsatishi Δm, undan F = Δm·g','magnit (B = 0,12 T), sim o‘ramlari (3 ta)'],
 up(V,p,r){const s=r.on;V.lcd('psu',[['I',s?NF(p.I):'0,00','A'],['U',s?NF(p.I*.5):'0,00','V']],'b');V.lcd('amp',[['DC',s?NF(p.I):'0,00','A']],'g');V.lcd('bal',[['Δm',s?NF(r.m).replace('−0,00','0,00'):'0,00','g']],'g');const a=V.part('kal','arm');if(a)a.rotation.z=s?0:.7;V.o.sim.scale.z=p.L/8*.99+.01;V.wdirty=V.lL!==p.L||V.wdirty;V.lL=p.L},
 mt:'chap qo‘l qoidasi: B, I va F o‘zaro tik',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const s=+p.y,F=r.on?Math.min(1,Math.abs(r.F)/144):0,X=w/2,Y=h/2-20;x.fillStyle='#b3262b';x.fillRect(30,Y-110,110,220);x.fillStyle='#2455a4';x.fillRect(w-140,Y-110,110,220);MIC.tx(x,'N',85,Y,'#fff',46);MIC.tx(x,'S',w-85,Y,'#fff',46);for(let i=-2;i<=2;i++)MIC.arr(x,150,Y+i*42,w-150,Y+i*42,'#4fb4ff',2.5);MIC.ion(x,X,Y,26,'#e58a4e',r.on?(s>0?'•':'×'):'');if(F>.01){MIC.arr(x,X,Y,X,Y-s*(40+F*70),'#ffd24a',7,'F');MIC.arr(x,X+90,Y,X+90,Y+s*(40+F*70),'#ff8a5c',5,'F′')}MIC.cap(x,w,h,F>.01?'Simga F, magnitga esa teng va qarama-qarshi F′ ta’sir qiladi':'Tok yo‘q, kuch ham yo‘q')},
 demo:[{t:'Magnit <b>tarozi ustida</b>, sim ramkasi esa alohida shtativga mahkamlangan. Sim magnitga tegmaydi.',p:{I:3,L:8,y:'1'},on:false,f:['mag','sim']},
 {t:'Magnit og‘irligini ayirib, tarozini nolga keltirdik. Endi u faqat <b>qo‘shimcha kuchni</b> ko‘rsatadi.',f:'bal'},
 {t:'Kalitni ulaymiz: 3 A. Tarozi <b>+8,81 g</b> ko‘rsatdi. Magnit pastga bosildi, demak simning o‘zi yuqoriga itarilyapti.',on:true,f:['bal','mag']},
 {t:'Magnit simga, sim magnitga <b>teng va qarama-qarshi</b> kuch bilan ta’sir qiladi. Shu sababli kuchni tarozida o‘lchay olamiz.',mic:1,f:null},
 {t:'Tok 5 A: tarozi <b>14,68 g</b>. Kuch F = 14,68 · 10⁻³ kg · 9,81 m/s² = 144 mN.',mic:0,p:{I:5},f:'bal'},
 {t:'Tok yo‘nalishini almashtirdik: ko‘rsatish <b>−14,68 g</b>. Kuch teskari tomonga yo‘naldi.',p:{y:'-1'},f:'bal'},
 {t:'Tok, sim uzunligi va yo‘nalishni <b>o‘zingiz o‘zgartirib</b>, magnit induksiyasini toping.',p:{y:'1',I:3},f:null}],
 ish:'L = 8 cm da tokni 0 dan 5 A gacha oshirib, tarozi ko‘rsatishini yozing. Keyin I = 5 A da sim uzunligini o‘zgartiring.',
 hyp:{a:'tok kuchi 2 marta ortsa',b:'Amper kuchi',o:['o‘zgarmaydi','2 marta ortadi','4 marta ortadi']},
 q:[{t:'I = 5 A, L = 8 cm da Amper kuchini toping (g = 9,81 m/s²).',u:'mN',a:144,e:.03,s:'F = 14,68 g · 9,81 m/s² = 144 mN.',h:'Ekrandagi grammni 9,81 ga ko‘paytiring: natija mN da chiqadi.'},{t:'Ramkada 3 ta sim bor. B = F/(3IL) formulasi bilan magnit induksiyasini toping.',u:'T',a:.12,e:.05,s:'B = 0,12 T.',h:'F ni nyutonda, L ni metrda oling.'},{t:'I = 4 A, L = 4 cm uchun kuchni oldindan hisoblang.',u:'mN',a:57.6,e:.04,s:'F = 3BIL.',h:'0,12 · 3 · 4 · 0,04 ni hisoblab, mN ga o‘tkazing.'}],
 xul:'L = 8 cm da tok 3 A dan 5 A ga ortganda kuch 86 mN dan 144 mN ga ortdi, sim ikki marta qisqarganda kuch ham ikki marta kamaydi. Demak, F = BIl. Tok yo‘nalishi almashganda tarozi ko‘rsatishining ishorasi almashdi. O‘lchovdan B = 0,12 T chiqdi.',lim:'F = 3BIL, B = 0,12 T; maydon faqat qutblar orasida bor va bir jinsli deb olingan. Haqiqiy tajribada qutb chetidagi maydon va simning qizishi 1–3 % xato beradi.',
 shot:{p:{I:5,L:8}},test:[[{I:5,L:8,y:'1'},'F',144],[{I:3,L:8,y:'1'},'m',8.807],[{I:0,L:8,y:'1'},'F',0],[{I:4,L:4,y:'-1'},'F',-57.6]]};
})();
(()=>{LABS['2-3']={t:'Ramka momenti va dvigatel',maq:'Magnit qutblari orasidagi ramkaga ta’sir qiluvchi momentni burchak va tokka qarab o‘lchaymiz, so‘ng uni aylantiramiz.',
 sav:'Ramkani buruvchi moment qaysi burchakda eng katta? Dvigatel nega to‘xtab qolmaydi?',
 eq:[['psu','psu',-4,-1,12],['mot','motor',.4,-.3],['mom','timer',3.7,-.7,-12],['kal','switch',-2,1.8]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','mot.T1','r',{f:.2}],['mot.T2','psu.T2','b',{f:1.3}],['mot.T2','mom.T1','s',{f:.3}]],
 cam:[0,3.6,9.6,-.1,.95,-.2],nm:{psu:'Tok manbai',mot:'Ko‘rgazmali dvigatel',mom:'Moment datchigi',kal:'Kalit'},eye:['mom','psu'],place:'mom',
 p:{k:{t:'Ulanish',o:[['Ikki halqa (kollektorsiz)','h'],['Kollektor','k'],['Kollektor, rotor bo‘shatilgan','d']],v:'h'},I:{t:'Tok kuchi',u:'A',a:0,b:3,s:.5,v:2},a:{t:'Normal bilan maydon orasidagi burchak',u:'°',a:0,b:360,s:15,v:90}},
 f:p=>{let M=50*.25*.002*p.I*Math.sin(p.a*Math.PI/180);if(Math.abs(M)<1e-9)M=0;if(p.k==='d')M=50*.25*.002*p.I*2/Math.PI;return{M:(p.k==='k'?Math.abs(M):M)*1000,I:p.I}},rd:{M:['Moment','mN·m',1]},nz:{M:.005},rec:['M'],calc:[['sin α','',r=>Math.sin(r.a*Math.PI/180),'s']],g:['a','M'],ser:'k',ind:'a',min:7,th:(a,p)=>LABS['2-3'].f({...p,a}).M,
 v:['burchak α yoki tok I','aylantiruvchi moment M','maydon (B = 0,25 T), o‘ramlar (50 ta), yuza (20 cm²)'],
 up(V,p,r){const o=V.part('mot','rot'),s=V.part('mot','strel');const A=p.k==='d'?V.fa||0:p.a*Math.PI/180;if(o)o.rotation.z=Math.PI/2-A;if(s)s.rotation.z=-A;V.lcd('psu',[['I',r.on?NF(p.I):'0,00','A'],['U',r.on?NF(p.I*2):'0,00','V']],'b');V.lcd('mom',[['M',r.on?NF(r.M,1).replace('−0,0','0,0'):'0,0','mN·m']],'r');const a=V.part('kal','arm');if(a)a.rotation.z=r.on?0:.7},
 spin(V,p,r,dt){if(p.k!=='d')return;V.fa=(V.fa||0)+dt*p.I*4;const o=V.part('mot','rot'),s=V.part('mot','strel');o.rotation.z=Math.PI/2-V.fa;s.rotation.z=-V.fa},
 mt:'ramkaning ikki tomoniga qarama-qarshi kuchlar ta’sir qiladi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const a=p.a*Math.PI/180,X=w/2,Y=h/2-20,L=105,k=r.on?p.I/3:0;for(let i=-3;i<=3;i++)MIC.arr(x,30,Y+i*46,w-30,Y+i*46,'#2f6f9f',2);const dx=Math.sin(a)*L,dy=Math.cos(a)*L;MIC.line(x,[[X-dx,Y-dy],[X+dx,Y+dy]],'#e58a4e',9);const sg=p.k!=='h'&&Math.sin(a)<0?-1:1;MIC.ion(x,X-dx,Y-dy,18,'#e58a4e',sg>0?'•':'×');MIC.ion(x,X+dx,Y+dy,18,'#e58a4e',sg>0?'×':'•');if(k){const F=95*k*sg;MIC.arr(x,X-dx,Y-dy,X-dx,Y-dy-F,'#ffd24a',6,'F');MIC.arr(x,X+dx,Y+dy,X+dx,Y+dy+F,'#ffd24a',6,'F')}MIC.arr(x,X,Y,X+Math.cos(a)*70,Y-Math.sin(a)*70,'#8dffb0',4,'n');MIC.cap(x,w,h,`α = ${p.a}°, sin α = ${NF(Math.sin(a))}`)},
 demo:[{t:'Magnit qutblari orasida 50 o‘ramli ramka bor. Qizil strelka ramka <b>normalining</b> maydonga nisbatan burchagini ko‘rsatadi.',p:{k:'h',I:2,a:90},on:false,f:'mot'},
 {t:'Tokni ulaymiz: 2 A, α = 90°. Ramka tekisligi chiziqlar bo‘ylab. Moment eng katta: <b>50,0 mN·m</b>.',on:true,f:['mom']},
 {t:'Ramkani α = 30° ga burdik. Moment ikki marta kamaydi: <b>25,0 mN·m</b>, chunki sin 30° = 0,5.',p:{a:30},f:['mot']},
 {t:'α = 0. Moment nol. Ikki tomondagi kuchlar bor, ammo ular ramkani <b>faqat cho‘zadi</b>, burmaydi.',p:{a:0},mic:1,f:null},
 {t:'α = 270° da moment manfiy: ramka orqaga buriladi. Shuning uchun kollektorsiz ramka <b>tebranib to‘xtaydi</b>.',p:{a:270},mic:1,f:null},
 {t:'<b>Kollektor</b> har yarim aylanishda tok yo‘nalishini almashtiradi. Endi 270° da ham moment musbat: +50 mN·m.',mic:0,p:{k:'k'},f:'mot'},
 {t:'Rotorni bo‘shatamiz. U to‘xtovsiz aylanadi. Datchik endi aylanish bo‘yicha <b>o‘rtacha momentni</b> ko‘rsatadi: 31,8 mN·m.',p:{k:'d'},f:'mot'},
 {t:'M(α) grafigini ikki xil ulanish uchun <b>o‘zingiz tuzing</b>. Farqini ko‘rsangiz, dvigatel siri ochiladi.',p:{k:'h',a:90},f:null}],
 ish:'I = 2 A. Burchakni 0 dan 360° gacha oshirib, momentni yozing. Keyin «Kollektor» ulanishida takrorlang. Bitta burchakda tokni ham o‘zgartiring.',
 hyp:{a:'normal maydonga parallel bo‘lsa (α = 0)',b:'moment',o:['eng katta bo‘ladi','nol bo‘ladi','o‘zgarmaydi']},
 q:[{t:'I = 2 A da eng katta moment qancha?',u:'mN·m',a:50,e:.03,s:'M = NBIS = 50 · 0,25 · 2 · 0,002.',h:'α = 90° dagi qiymatga qarang.'},{t:'O‘lchovdan maydon induksiyasini toping: N = 50, S = 20 cm².',u:'T',a:.25,e:.04,s:'B = M/(NIS).',h:'Momentni N·m ga, yuzani m² ga o‘tkazing.'},{t:'α = 45° va I = 3 A uchun momentni oldindan hisoblang.',u:'mN·m',a:75*Math.SQRT1_2,e:.03,s:'75 · sin 45° ≈ 53.',h:'Avval 3 A dagi eng katta momentni toping.'}],
 xul:'2 A tokda moment 90° da 50 mN·m, 30° da 25 mN·m, 0° da nol bo‘ldi: M = NBIS sin α. Kollektorsiz ramkada 180° dan keyin moment ishorasi almashadi va aylanish to‘xtaydi. Kollektor tok yo‘nalishini almashtirib, momentni doim bir tomonga yo‘naltiradi.',
 lim:'Maydon bir jinsli, ishqalanish yo‘q deb olingan. Haqiqiy dvigatelda qutblar yoy shaklida, rotor bir nechta ramkadan iborat, shuning uchun moment deyarli o‘zgarmaydi.',
 shot:{p:{I:3,a:60}},test:[[{k:'h',I:2,a:90},'M',50],[{k:'h',I:2,a:30},'M',25],[{k:'h',I:2,a:270},'M',-50],[{k:'k',I:2,a:270},'M',50],[{k:'h',I:3,a:0},'M',0],[{k:'d',I:2,a:0},'M',31.831]]};

const EM=1.758820e11,KB=7.8e-4;
const RE=p=>Math.sqrt(2*p.U/EM)/(KB*p.I);
LABS['2-4']={t:'Elektron dastasi aylana chizadi',maq:'Siyrak gazli shar nayda elektronlar dastasi ko‘rinadi. Magnit maydon uni aylanaga buradi va biz diametrini o‘lchaymiz.',
 sav:'Aylana radiusi maydonga va elektron tezligiga qanday bog‘liq? Undan e/m ni topsa bo‘ladimi?',
 eq:[['hv','hv',-4,-1.1,12],['nay','nurnay',.5,-.4,0,0,1],['hel','helm',.5,-.4],['psu','psu',5.2,-1.4,-14],['oc','optch',2.75,.6,-10]],
 w:[['hv.T1','nay.T1','r',{f:.8}],['hv.T2','nay.T2','b',{f:1.4}],['psu.T1','hel.T2','r',{f:.9}],['psu.T2','hel.T1','b',{f:1.7}]],
 cam:[.5,3.4,10.6,.5,1.1,-.2],nm:{hv:'Tezlatuvchi kuchlanish',nay:'Ingichka dasta nayi',hel:'Gelmgols g‘altaklari',psu:'G‘altak toki manbai',oc:'Optik chizg‘ich'},eye:['hv','psu','oc'],place:'oc',
 p:{U:{t:'Tezlatuvchi kuchlanish',u:'V',a:100,b:300,s:10,v:200},I:{t:'G‘altak toki',u:'A',a:1,b:3,s:.1,v:1.5}},
 f:p=>{const R=RE(p);return{D:R*200,B:KB*p.I*1000,v:Math.sqrt(2*EM*p.U)/1e6}},rd:{D:['Aylana diametri','cm',2]},nz:{D:.005},rec:['D'],calc:[['B','mT',r=>KB*r.I*1000,'B'],['e/m','10¹¹ C/kg',r=>2*r.U/((KB*r.I*r.D/200)**2)/1e11,'em']],g:['I','D'],ind:'I',min:6,th:(I,p)=>RE({...p,I})*200,
 v:['g‘altak toki (maydon B) yoki kuchlanish U','aylana diametri D','gaz bosimi, B/I = 0,78 mT/A'],
 up(V,p,r,t){const on=r.on,R=RE(p)*10,h=V.o.nay.position,P=[];const x0=h.x-.42,y0=1.06,z=h.z;if(on){for(let i=0;i<=90;i++){const a=i/90*6.05,X=x0+R-R*Math.cos(a),Y=y0+R*Math.sin(a);if(Math.hypot(X-h.x,Y-1.35)>.785)break;P.push([X,Y,z])}}V.ray('dasta',P,.016,0x5fd0ff,.95);V.lamp('nay',0x4fb8ff,on?1.2:0,3);V.lcd('hv',[['U',on?NF(p.U,0):'0','V'],['I',on?'0,20':'0,00','mA']],'r');V.lcd('psu',[['I',on?NF(p.I):'0,00','A'],['U',on?NF(p.I*2.2):'0,00','V']],'b');V.lcd('oc',[['D',on?NF(r.D):'--','cm']],'g')},
 mt:'Lorens kuchi doim tezlikka tik',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);for(let i=0;i<9;i++)for(let j=0;j<5;j++)MIC.tx(x,'×',45+i*70,45+j*66,'#2f6f9f',24);const R=Math.min(150,RE(p)*1500),X=w/2,Y=h/2-24;x.strokeStyle='#5fd0ff';x.lineWidth=4;x.beginPath();x.arc(X,Y,R,0,7);x.stroke();const a=t*1.4,ex=X+R*Math.cos(a),ey=Y+R*Math.sin(a);MIC.arr(x,ex,ey,ex-(ex-X)/R*62,ey-(ey-Y)/R*62,'#ffd24a',5,'F');MIC.arr(x,ex,ey,ex-Math.sin(a)*80,ey+Math.cos(a)*80,'#8dffb0',5,'v');MIC.dot(x,ex,ey,11,'#59c7ff','−');MIC.cap(x,w,h,`v = ${NF(r.v,1)}·10⁶ m/s, B = ${NF(r.B)} mT, R = ${NF(r.D/2)} cm`)},
 demo:[{t:'Shar nayda juda siyrak gaz bor. Pastdagi elektron to‘pidan dasta yuqoriga chiqadi va gaz atomlarini <b>ko‘kish nurlantiradi</b>.',p:{U:200,I:1.5},on:false,f:'nay'},
 {t:'Ikki katta g‘altak nay ichida <b>bir jinsli magnit maydon</b> hosil qiladi. Chiziqlar bizga qarab yo‘nalgan.',f:'hel'},
 {t:'200 V va 1,5 A. Dasta aylana chizdi, diametri <b>8,15 cm</b>. Elektronlar tezligi 8,4 · 10⁶ m/s.',on:true,f:['nay','oc']},
 {t:'Lorens kuchi har on tezlikka tik. U elektronni <b>tezlashtirmaydi</b>, faqat yo‘lini buradi.',mic:1,f:null},
 {t:'G‘altak tokini 3 A ga oshirdik: maydon ikki marta kuchaydi, diametr <b>4,08 cm</b> bo‘ldi, ya’ni ikki marta kichraydi.',mic:0,p:{I:3},f:['nay','oc']},
 {t:'Kuchlanishni 300 V qildik. Elektronlar tezlashdi, aylana <b>5,00 cm</b> gacha kattalashdi.',p:{U:300},f:'nay'},
 {t:'D ni o‘lchab, elektronning <b>e/m</b> nisbatini o‘zingiz toping. Tomson 1897-yilda elektronni shunday kashf etgan.',p:{U:200,I:1.5},f:null}],
 ish:'U = 200 V da g‘altak tokini 1 dan 3 A gacha o‘zgartirib, diametrni yozing. So‘ng I = 2 A da kuchlanishni o‘zgartiring.',
 hyp:{a:'magnit maydon 2 marta kuchaysa',b:'aylana diametri',o:['2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'O‘lchovlaringizdan e/m ni toping. Natijani 10¹¹ C/kg da yozing.',u:'10¹¹ C/kg',a:1.759,e:.05,s:'Jadvaldagi qiymat 1,759 · 10¹¹ C/kg.',h:'e/m = 2U/(B²R²), R = D/2, SI birliklarida.'},{t:'200 V bilan tezlashgan elektron tezligi necha 10⁶ m/s?',u:'10⁶ m/s',a:Math.sqrt(2*EM*200)/1e6,e:.03,s:'v = √(2eU/m).',h:'e/m = 1,76 · 10¹¹ ni ishlating.'},{t:'U = 200 V, I = 2 A da diametrni toping.',u:'cm',a:RE({U:200,I:2})*200,e:.03,s:'D = 2mv/(eB).',h:'1,5 A dagi diametrni 1,5/2 ga ko‘paytiring.'}],
 xul:'G‘altak toki 1,5 A dan 3 A gacha ortganda diametr 8,15 cm dan 4,08 cm gacha kamaydi: R maydonga teskari proporsional. Kuchlanish 1,5 marta ortganda diametr √1,5 ≈ 1,22 marta ortdi. O‘lchovlardan e/m ≈ 1,76 · 10¹¹ C/kg chiqadi.',
 lim:'R = mv/(eB), B = 0,78 mT/A · I. Elektronlarning gaz atomlariga urilib tezligini yo‘qotishi va Yer maydoni (0,05 mT) hisobga olinmagan. Katta aylana shisha devorga tegib uziladi.',
 shot:{p:{U:200,I:1.9}},test:[[{U:200,I:1.5},'D',8.152],[{U:200,I:3},'D',4.076],[{U:300,I:3},'D',4.992],[{U:200,I:1},'v',8.388]]};

const M0b=4*Math.PI*1e-7;const OZ={havo:[1,0],al:[1.00002,0],mis:[.99999,0],temir:[1,420,1.1],ferrit:[1,160,.35],polat:[1,60,.7]};
const BM=(m,I)=>{const b=M0b*200*I/.2,o=OZ[m];return o[1]?b+o[2]*Math.tanh(b*o[1]/o[2])*.09:b*o[0]};
LABS['2-5']={t:'O‘zak maydonni necha marta kuchaytiradi',maq:'Bitta g‘altakka navbat bilan har xil o‘zak kiritib, uning uchidagi induksiyani o‘lchaymiz.',
 sav:'Qaysi modda magnit maydonni kuchaytiradi va kuchaytirishning chegarasi bormi?',
 eq:[['psu','psu',-4.4,-1.2,12],['gal','solen',-.8,-.3],['oz','core',-.8,-.3,0,1.25],['zond','hzond',.42,-.3],['tm','teslam',3.8,-.9,-12],['kal','switch',-2.6,1.8]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','gal.T1','r',{f:.2}],['gal.T2','psu.T2','b',{f:1.2}],['zond.T1','tm.T1','s',{air:1,up:.4,z:.3}]],
 cam:[0,3.7,9.8,-.3,1,-.1],nm:{psu:'Tok manbai',gal:'G‘altak (200 o‘ram)',oz:'O‘zak',zond:'Xoll zondi',tm:'Teslametr',kal:'Kalit'},eye:['psu','tm'],place:'oz',
 p:{m:{t:'O‘zak',o:[['Havo (o‘zaksiz)','havo'],['Alyuminiy','al'],['Mis','mis'],['Yumshoq temir','temir'],['Ferrit','ferrit']],v:'havo'},I:{t:'Tok kuchi',u:'A',a:0,b:5,s:.25,v:1}},
 f:p=>({B:BM(p.m,p.I)*1000/2,I:p.I}),rd:{B:['Uchidagi induksiya','mT',2]},nz:{B:.004},rec:['B'],calc:[['B/B₀','marta',r=>r.B/(BM('havo',r.I)*500),'k']],g:['I','B'],ser:'m',ind:'I',min:7,th:(I,p)=>BM(p.m,I)*500,
 v:['o‘zak moddasi va tok I','g‘altak uchidagi induksiya B','g‘altak, zond joyi, xona harorati'],
 up(V,p,r){const C={al:0xd5d8dc,mis:0xc8703c,temir:0x6d7379,ferrit:0x2b2c30}[p.m];V.o.oz.visible=!!C||V.nw;V.color('oz','corem',C||0x9aa0a6);V.lcd('psu',[['I',r.on?NF(p.I):'0,00','A'],['U',r.on?NF(p.I*1.6):'0,00','V']],'b');V.lcd('tm',[['B',r.on?NF(r.B):'0,00','mT']],'g');const a=V.part('kal','arm');if(a)a.rotation.z=r.on?0:.7},
 mt:'temirdagi domenlar maydon bo‘ylab buriladi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const f=p.m==='temir'||p.m==='ferrit',s=r.on&&f?Math.tanh(p.I*(p.m==='temir'?1:.9)):0;for(let i=0;i<8;i++)for(let j=0;j<4;j++){const X=50+i*77,Y=48+j*78,a0=((i*7+j*13)%12)/12*Math.PI*2,a=a0>Math.PI?a0-2*Math.PI:a0,b=a*(1-s)+Math.sin(t*4+i+j)*.05,L=f?30:14;x.strokeStyle='#22384f';x.lineWidth=2;x.strokeRect(X-38,Y-39,77,78);MIC.arr(x,X-L*Math.cos(b),Y-L*Math.sin(b),X+L*Math.cos(b),Y+L*Math.sin(b),f?'#ffb24a':'#5c7da0',f?6:3)}MIC.cap(x,w,h,f?(s>.95?'Deyarli hamma domen burildi: to‘yinish':'Domenlar maydon bo‘ylab burilyapti'):'Bu moddada domenlar yo‘q, ta’sir juda zaif')},
 demo:[{t:'G‘altak ichi bo‘sh. Zond uning <b>uchiga</b> qo‘yilgan. O‘zak kiritsak, faqat bitta narsa o‘zgaradi: ichidagi modda.',p:{m:'havo',I:1},on:true,f:['gal','zond']},
 {t:'O‘zaksiz, 1 A tokda induksiya <b>0,63 mT</b>. Bu bizning taqqoslash qiymatimiz, B₀.',f:'tm'},
 {t:'Alyuminiy sterjen kiritdik. Ko‘rsatish <b>o‘zgarmadi</b>: farq shunchalik kichikki, asbob sezmaydi.',p:{m:'al'},f:['oz','tm']},
 {t:'Yumshoq temir kiritdik: <b>22,71 mT</b>. Tok o‘sha-o‘sha, maydon 36 marta kuchaydi.',p:{m:'temir'},f:['oz','tm']},
 {t:'Temir ichida <b>domenlar</b>, ya’ni mitti magnitlangan sohalar bor. Tashqi maydon ularni bir tomonga buradi va ular o‘z maydonini qo‘shadi.',mic:1,f:null},
 {t:'Tokni 5 A ga oshirdik. Induksiya 5 marta emas, bor-yo‘g‘i <b>51,83 mT</b> gacha ortdi. Hamma domen burilib bo‘lgan: to‘yinish.',mic:0,p:{I:5},f:'tm'},
 {t:'O‘zaklarni o‘zingiz solishtiring va to‘yinish qaysi tokda boshlanishini toping.',p:{m:'havo',I:1},f:null}],
 ish:'Temir o‘zak bilan tokni 0 dan 5 A gacha oshirib, induksiyani yozing. So‘ng ferrit, alyuminiy va o‘zaksiz holatni ham tekshiring.',
 hyp:{a:'g‘altakka temir o‘zak kiritilsa',b:'induksiya',o:['kamayadi','bir necha o‘n marta ortadi','o‘zgarmaydi']},
 q:[{t:'1 A tokda temir o‘zak induksiyani necha marta oshirdi?',u:'marta',a:BM('temir',1)/BM('havo',1),e:.06,s:'B/B₀ nisbati.',h:'Temir va o‘zaksiz qiymatlarni bo‘ling.'},{t:'5 A tokda bu nisbat nechaga teng?',u:'marta',a:BM('temir',5)/BM('havo',5),e:.06,s:'To‘yinish tufayli nisbat kamaydi.',h:'5 A da ikkala o‘lchovni oling.'},{t:'O‘zaksiz g‘altakda 5 A tokdagi uch induksiyasini toping.',u:'mT',a:BM('havo',5)*500,e:.03,s:'1 A dagidan 5 marta katta.',h:'B₀ tokka proporsional.'}],
 xul:'Alyuminiy va mis o‘zak ko‘rsatishni o‘zgartirmadi, ferrit va yumshoq temir esa bir necha o‘n marta oshirdi. Temirda tok ortgani sari o‘sish sekinlashdi va 3 A dan keyin deyarli to‘xtadi: domenlar tartibga kelib bo‘ldi. Demak, elektromagnitni cheksiz kuchaytirib bo‘lmaydi.',
 lim:'To‘yinish tanh funksiyasi bilan tasvirlangan, o‘zakning kalta ekani (magnitsizlanish) o‘rtacha koeffitsiyent bilan hisobga olingan. Gisterezis (qoldiq maydon) kiritilmagan, shuning uchun tok nol bo‘lsa, B ham nol. Alyuminiy va misning ta’siri 0,01 % dan kichik.',
 shot:{p:{m:'temir',I:2}},test:[[{m:'havo',I:1},'B',.62832],[{m:'havo',I:0},'B',0],[{m:'al',I:5},'B',3.1416],[{m:'temir',I:0},'B',0]]};
})();
(()=>{(()=>{
// ---- umumiy kichik yordamchilar ----
const sw=(V,id,on)=>{const a=V.part(id,'arm');if(a)a.rotation.z=on?0:.7};
const FM=.3072,PH=d=>FM/2*((d+5)/Math.hypot(d+5,3)-(d-5)/Math.hypot(d-5,3)); // mWb: qutb modeli, Br=1,2 T, 1,6x1,6 cm, uzunligi 10 cm, a=3 cm
LABS['3-1']={t:'Magnit oqimi va Lens qoidasi',maq:'Magnitni g‘altak ustida ko‘tarib-tushirib, undan o‘tgan magnit oqimini va galvanometr strelkasining og‘ishini kuzatamiz.',
 sav:'Zanjirda batareya yo‘q. Tok qachon paydo bo‘ladi va uning yo‘nalishini nima belgilaydi?',
 eq:[['sht','stand',-1.2,-.55,0,0,1.12],['gal','coilA',-1.2,-.1],['mag','barmag',-1.2,-.1,0,.75],['gv','galv',1.3,-.3,-6],['fl','teslam',3.9,-.8,-14]],
 w:[['gal.T1','gv.T1','r',{f:.6}],['gal.T2','gv.T2','b',{f:.9}],['gal.T2','fl.T1','s',{f:1.3}]],
 cam:[.6,3.3,9,.7,1.45,-.2],nm:{sht:'Shtativ',gal:'G‘altak (300 o‘ram)',mag:'Doimiy magnit',gv:'Galvanometr (nol o‘rtada)',fl:'Flyuksmetr'},eye:['gv','fl'],place:'fl',
 p:{q:{t:'Pastga qaragan qutb',o:[['Shimoliy (N)','N'],['Janubiy (S)','S']],v:'N'},d:{t:'Magnit va g‘altak markazlari orasi',u:'cm',a:0,b:20,s:1,v:18}},free:1,
 f:p=>({F:PH(p.d)*(p.q==='N'?1:-1)*1000}),rd:{F:['Bir o‘ramdagi magnit oqimi','µWb',1]},nz:{F:.005},rec:['F'],calc:[['NΦ','mWb',r=>r.F*.3,'nf']],g:['d','F'],ser:'q',ind:'d',min:6,th:(d,p)=>PH(d)*(p.q==='N'?1:-1)*1000,
 v:['magnitning joyi d va qutbi','g‘altakdan o‘tuvchi oqim Φ, galvanometr og‘ishi','g‘altak (300 o‘ram, radiusi 3 cm), magnit'],go:'Asboblarni yoqish',
 up(V,p,r){if(V.md==null||V.nw||V.pz)V.md=p.d;if(!r.on)V.md=p.d;const s=p.q==='N'?1:-1;const y=.75+V.md/10;V.o.mag.position.y=y;V.o.mag.rotation.x=s>0?Math.PI:0;V.ray('ip',[[-1.2,y+.5,-.1],[-1.2,3.95,-.1],[-1.2,3.95,-.86]],.012,0xf3ead2,1);V.gauge('gv',V.gi||0,{a:-50,b:50,n:10,u:'µA',round:0});V.lcd('fl',[['Φ',r.on?NF(PH(V.md)*s*1000,1):'0,0','µWb']],'g')},
 spin(V,p,r,dt){const o=V.md??p.d,k=Math.min(1,dt*4);let n=o+(p.d-o)*k;if(Math.abs(n-p.d)<.02)n=p.d;const s=p.q==='N'?1:-1,e=(PH(n)-PH(o))*s/Math.max(dt,.001)*110;V.gi=(V.gi||0)*.72+Math.max(-48,Math.min(48,e))*.28;if(Math.abs(V.gi)<.05)V.gi=0;V.md=n;LABS['3-1'].dr(V,p,r)},
 dr(V,p,r){const s=p.q==='N'?1:-1,y=.75+V.md/10;V.o.mag.position.y=y;V.ray('ip',[[-1.2,y+.5,-.1],[-1.2,3.95,-.1],[-1.2,3.95,-.86]],.012,0xf3ead2,1);V.gauge('gv',V.gi,{a:-50,b:50,n:10,u:'µA',round:0});V.lcd('fl',[['Φ',NF(PH(V.md)*s*1000,1),'µWb']],'g')},
 mt:'induksion tok o‘z maydoni bilan oqim o‘zgarishiga qarshilik qiladi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const c=t%6,ap=c<3,d=ap?1-c/3:(c-3)/3,X=w/2,Y=36+(1-d)*90,n=p.q==='N';x.fillStyle=n?'#2f5fae':'#c3262c';x.fillRect(X-26,Y-34,52,40);x.fillStyle=n?'#c3262c':'#2f5fae';x.fillRect(X-26,Y+6,52,40);MIC.tx(x,n?'S':'N',X,Y-14,'#fff',22);MIC.tx(x,n?'N':'S',X,Y+26,'#fff',22);MIC.arr(x,X+60,Y+(ap?-20:40),X+60,Y+(ap?40:-20),'#e8f1ff',5,'v');const L=(1-d)*95+18;for(const k of[-1,0,1])MIC.arr(x,X+k*70,n?230:230+L,X+k*70+k*L*.25,n?230+L:230,'#4fa3e0',4);x.strokeStyle='#e58a4e';x.lineWidth=10;x.beginPath();x.ellipse(X,235,150,34,0,0,7);x.stroke();const up=(ap===n);MIC.arr(x,X-215,up?285:195,X-215,up?195:285,'#ffd24a',6);MIC.tx(x,'B tok',X-215,up?310:172,'#ffd24a',18);const cw=up?-1:1;for(let i=0;i<4;i++){const a=t*1.6*-cw+i*Math.PI/2;MIC.dot(x,X+150*Math.cos(a),235+34*Math.sin(a),8,'#ffd24a')}MIC.cap(x,w,h,ap?'Oqim ortmoqda: tok uni kamaytiradigan maydon hosil qiladi (itaradi)':'Oqim kamaymoqda: tok uni saqlab qoladigan maydon hosil qiladi (tortadi)')},
 demo:[{t:'G‘altak uchlari <b>galvanometrga</b> ulangan. Batareya yo‘q. Magnit ipda 18 cm balandda turibdi, strelka nolda.',p:{q:'N',d:18},on:true,f:['gal','gv']},
 {t:'Flyuksmetr g‘altakning bitta o‘ramidan o‘tayotgan <b>magnit oqimini</b> ko‘rsatadi. Hozir u juda kichik: 2,6 µWb.',f:'fl'},
 {t:'Magnitni g‘altak ichiga tushiramiz. Oqim ortdi va <b>strelka bir tomonga og‘di</b>. Oxirida oqim 263,4 µWb ga yetdi.',p:{d:0},f:['gal','gv']},
 {t:'Magnit g‘altak ichida tinch turibdi. Oqim eng katta, lekin <b>tok nol</b>. Demak, tokni oqimning o‘zi emas, uning <b>o‘zgarishi</b> hosil qiladi.',f:'gv'},
 {t:'Magnitni ko‘tardik. Oqim kamaydi, strelka <b>teskari tomonga</b> og‘di.',p:{d:18},f:['gal','gv']},
 {t:'Ichki ko‘rinish. Magnit yaqinlashsa, halqa uni itaradi, uzoqlashsa tortadi. <b>Lens qoidasi:</b> induksion tok o‘zini hosil qilgan o‘zgarishga qarshi turadi.',mic:1,f:null},
 {t:'Endi o‘zingiz: oqimni har xil masofada o‘lchang, magnitni teskari o‘giring va strelka yo‘nalishini <b>oldindan ayting</b>.',mic:0,p:{q:'N',d:20},f:null}],
 ish:'d ni 20 cm dan 0 gacha kamaytirib, oqimni kamida olti nuqtada yozing. Har siljitishda strelka tomonini kuzating. Keyin qutbni almashtiring.',
 hyp:{a:'magnit g‘altak ichida qimirlamay tursa',b:'galvanometrdagi tok',o:['eng katta bo‘ladi','nol bo‘ladi','asta-sekin ortadi']},
 q:[{t:'Magnit g‘altak markazida turganda oqim qancha?',u:'µWb',a:PH(0)*1000,e:.03,s:'d = 0 dagi ko‘rsatish.',h:'d ni 0 qilib o‘lchang.'},{t:'Magnit 10 cm dan 0 gacha tushganda bitta o‘ramdagi oqim qanchaga o‘zgaradi?',u:'µWb',a:(PH(0)-PH(10))*1000,e:.04,s:'ΔΦ = Φ(0) − Φ(10).',h:'Ikki o‘lchovni ayiring.'},{t:'300 o‘ramli g‘altakda markazdagi oqim ilashishi NΦ necha mWb?',u:'mWb',a:PH(0)*300,e:.03,s:'NΦ = 300 · 0,263.',h:'µWb ni mWb ga o‘tkazib, 300 ga ko‘paytiring.'}],
 xul:'Magnit 20 cm dan g‘altak markazigacha tushganda oqim deyarli noldan 263 µWb gacha ortdi. Strelka faqat magnit harakatlanganda og‘di, yaqinlashish va uzoqlashishda qarama-qarshi tomonga. Qutb almashganda ham og‘ish tomoni almashdi. Tokni oqimning o‘zgarishi hosil qiladi va u doim shu o‘zgarishga qarshi yo‘nalgan.',
 lim:'Oqim magnitning ikki uchidagi qutblar modeli bilan hisoblangan: B qoldiq 1,2 T, kesimi 1,6 × 1,6 cm, uzunligi 10 cm, halqa radiusi 3 cm. Strelka og‘ishi sifat jihatidan to‘g‘ri, soni sahnadagi harakat tezligiga bog‘liq.',
 shot:{p:{d:6}},test:[[{q:'N',d:0},'F',263.4],[{q:'S',d:0},'F',-263.4],[{q:'N',d:10},'F',PH(10)*1000]]};

const E2=p=>p.N*5e-4*4*Math.PI*1e-7*1000*4*p.I*p.f; // V
LABS['3-2']={t:'Faradey qonunini o‘lchaymiz',maq:'Solenoiddagi tok tekis o‘sib, tekis kamayadi. Ichidagi kichik g‘altakda hosil bo‘lgan EYuK ni ossillografda o‘lchaymiz.',
 sav:'EYuK oqimga bog‘liqmi yoki uning o‘zgarish tezligigami?',
 eq:[['gen','funcgen',-3.9,-.9,12],['sol','solen',-.9,-.3],['kg','pcoil',-.9,-.3],['osc','scope',3.7,-1,-13]],
 w:[['gen.T1','sol.T1','r',{f:.5}],['gen.T2','sol.T2','b',{f:1}],['gen.T1','osc.T1','y',{f:1.4}],['kg.T1','osc.T2','r',{f:.4}],['kg.T2','osc.T3','b',{f:.2}]],
 cam:[0,3.4,9.8,0,1.15,-.2],nm:{gen:'Uchburchak tok generatori',sol:'Solenoid (1 m ga 1000 o‘ram)',kg:'Kichik g‘altak (5 cm²)',osc:'Ossillograf'},eye:['osc','gen'],place:'kg',
 p:{f:{t:'Chastota',u:'Hz',a:10,b:100,s:10,v:20},I:{t:'Tok amplitudasi',u:'A',a:.5,b:2,s:.5,v:1},N:{t:'Kichik g‘altak o‘ramlari',u:'',a:100,b:500,s:100,v:200}},
 f:p=>({E:E2(p)*1000,B:4*Math.PI*1e-7*1000*p.I*1000}),rd:{E:['EYuK','mV',2]},nz:{E:.006},rec:['E'],calc:[['NΔΦ/Δt','mV',r=>r.N*5e-4*4*Math.PI*1e-7*1000*4*r.I*r.f*1000,'k'],['ΔI/Δt','A/s',r=>4*r.I*r.f,'s']],g:['f','E'],ind:'f',min:6,th:(f,p)=>E2({...p,f})*1000,
 v:['chastota f, amplituda I, o‘ramlar N','EYuK (to‘g‘ri burchakli signal balandligi)','kichik g‘altak yuzasi 5 cm², solenoid'],
 up(V,p,r){const tri=u=>{const s=((u%1)+1)%1;return s<.5?-1+4*s:3-4*s},e=r.E,k=e>200?100:e>50?50:e>20?20:5;const P=100/p.f/10;const per=u=>u*10/1000*p.f;V.scope('osc',{tr:r.on?[['#ffd84a',u=>1.7+tri(per(u))*p.I*.9],['#59c7ff',u=>-1.7+((per(u)%1)<.5?1:-1)*e/k]]:[['#ffd84a',u=>1.7],['#59c7ff',u=>-1.7]],tx:[['#ffd84a',r.on?'I₁ = '+NF(p.I,1)+' A':'I₁ = 0'],['#59c7ff',r.on?'ε = ±'+NF(e)+' mV':'ε = 0'],['#e8f1ff','10 ms/kat, '+k+' mV/kat']]});V.lcd('gen',[['f',r.on?NF(p.f,0):'--','Hz'],['I',r.on?NF(p.I,1):'0,0','A']],'b')},
 mt:'oqim tekis o‘zgarsa, EYuK o‘zgarmas bo‘ladi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const X=u=>60+u*520,q=(t*.25)%1,tr=s=>{s=((s%1)+1)%1;return s<.5?-1+4*s:3-4*s};MIC.tx(x,'Φ',34,95,'#ffd84a',24);MIC.tx(x,'ε',34,255,'#59c7ff',24);MIC.line(x,[[60,95],[590,95]],'#38506f',2);MIC.line(x,[[60,255],[590,255]],'#38506f',2);const A=[],B=[];for(let i=0;i<=200;i++){const u=i/200;A.push([X(u),95-tr(u*2)*55]);B.push([X(u),255-((u*2%1)<.5?-1:1)*45])}MIC.line(x,A,'#ffd84a',4);MIC.line(x,B,'#59c7ff',4);MIC.dot(x,X(q),95-tr(q*2)*55,9,'#fff');MIC.dot(x,X(q),255-((q*2%1)<.5?-1:1)*45,9,'#fff');MIC.cap(x,w,h,(q*2%1)<.5?'Oqim tekis ortmoqda: EYuK manfiy va o‘zgarmas':'Oqim tekis kamaymoqda: EYuK musbat va o‘zgarmas')},
 demo:[{t:'Katta solenoidga <b>uchburchak shaklli tok</b> beramiz: u bir xil tezlikda ortadi, keyin bir xil tezlikda kamayadi.',p:{f:20,I:1,N:200},on:true,f:['gen','sol']},
 {t:'Solenoid ichida 200 o‘ramli <b>kichik g‘altak</b> turibdi. Ikkalasi o‘zaro ulanmagan, ularni faqat magnit maydon bog‘laydi.',f:'kg'},
 {t:'Sariq chiziq tok, ko‘k chiziq kichik g‘altakdagi EYuK. Tok qiya chiziq, EYuK esa <b>tekis zinapoya</b>: ±10,05 mV.',f:'osc'},
 {t:'Sababi: oqim <b>bir xil tezlikda</b> o‘zgaradi, demak ΔΦ/Δt o‘zgarmas.',mic:1,f:null},
 {t:'Chastotani 60 Hz qildik. Tokning eng katta qiymati o‘sha-o‘sha 1 A, ammo EYuK <b>30,16 mV</b>, ya’ni uch marta ortdi.',mic:0,p:{f:60},f:'osc'},
 {t:'O‘ramlarni 200 dan 500 ga oshirdik: <b>75,40 mV</b>. Har bir o‘ram o‘z hissasini qo‘shadi.',p:{N:500},f:'osc'},
 {t:'Qonunni o‘zingiz tekshiring: jadvaldagi EYuK va NΔΦ/Δt ustunlarini <b>solishtiring</b>.',p:{f:20,N:200},f:null}],
 ish:'N = 200, I = 1 A da chastotani 10 dan 100 Hz gacha o‘zgartirib, EYuK ni yozing. Keyin chastotani o‘zgartirmay, N yoki I ni o‘zgartiring.',
 hyp:{a:'tok o‘zgarish tezligi 3 marta ortsa, amplitudasi o‘zgarmasa',b:'EYuK',o:['o‘zgarmaydi','3 marta ortadi','3 marta kamayadi']},
 q:[{t:'f = 50 Hz, I = 1 A, N = 200 da EYuK ni toping.',u:'mV',a:E2({f:50,I:1,N:200})*1000,e:.03,s:'ε = NS μ₀n · ΔI/Δt, ΔI/Δt = 4If = 200 A/s.',h:'20 Hz dagi qiymatni 2,5 ga ko‘paytiring.'},{t:'1 A tokda solenoid ichidagi induksiyani toping (n = 1000 1/m).',u:'mT',a:.4*Math.PI,e:.03,s:'B = μ₀nI.',h:'μ₀ = 1,257 · 10⁻⁶ H/m.'},{t:'Grafik qiyaligidan 1 Hz ga necha mV to‘g‘ri keladi (N = 200, I = 1 A)?',u:'mV/Hz',a:E2({f:1,I:1,N:200})*1000,e:.04,s:'10,05 mV : 20 Hz.',h:'ε ni f ga bo‘ling.'}],
 xul:'Tok amplitudasi o‘zgarmagan holda chastota 20 dan 60 Hz ga ortganda EYuK 10,05 dan 30,16 mV gacha, ya’ni 3 marta ortdi. O‘ramlar soni va amplituda ham EYuK ni proporsional oshirdi. O‘lchangan qiymatlar NΔΦ/Δt ga mos: |ε| = N·ΔΦ/Δt.',
 lim:'Solenoid uzun, ichidagi maydon bir jinsli deb olingan (B = μ₀nI). Ossillograf kirish qarshiligi katta, kichik g‘altakda tok deyarli yo‘q. Haqiqiy signalda burchaklar biroz yumaloq bo‘ladi.',
 shot:{p:{f:40,N:300}},test:[[{f:20,I:1,N:200},'E',10.053],[{f:60,I:1,N:200},'E',30.159],[{f:60,I:1,N:500},'E',75.398],[{f:10,I:.5,N:100},'E',1.2566]]};

const KV={pl:0,al:.52,mis:1,kes:.06},VT=p=>KV[p.m]?.2/(KV[p.m]*p.w):Infinity; // m/s: 2 mm mis quvurda 0,1 m/s
const FT=p=>{const g=9.81,H=.3,v=VT(p);if(v===Infinity)return Math.sqrt(2*H/g);let a=0,b=20;const X=t=>{const T=v/g;return v*t-v*T*(1-Math.exp(-t/T))};for(let i=0;i<60;i++){const m=(a+b)/2;X(m)<H?a=m:b=m}return a};
const XF=(p,t)=>{const v=VT(p),T=v/9.81;return Math.min(.3,v===Infinity?9.81*t*t/2:v*t-v*T*(1-Math.exp(-t/T)))};
LABS['3-3']={t:'Magnit nega sekin tushadi',maq:'Kuchli magnitni plastik, alyuminiy va mis quvurga tashlab, tushish vaqtini solishtiramiz.',
 sav:'Mis magnitga tortilmaydi. Shunday bo‘lsa, magnit mis quvurda nega «suzib» tushadi?',
 eq:[['quv','cutube',-.6,-.4],['mag','barmag',-.6,-.4,0,3.55,.52],['sek','timer',2.3,-.3,-10]],
 w:[['quv.quv','sek.T1','s',{air:1,up:.1,z:.5}]].slice(1),
 cam:[.6,2.7,7,.45,1.72,-.2],nm:{quv:'Quvur (30 cm)',mag:'Neodim magnit',sek:'Elektron sekundomer'},eye:['sek'],place:'sek',
 p:{m:{t:'Quvur moddasi',o:[['Plastik','pl'],['Alyuminiy','al'],['Mis','mis'],['Mis, bo‘ylama kesilgan','kes']],v:'pl'},w:{t:'Devor qalinligi',u:'mm',a:1,b:4,s:.5,v:2}},
 clock:{u:'s',rate:.6,max:12,d:2,k:1},rt:.4,go:'Magnitni qo‘yib yuborish',
 f:(p,t)=>({T:FT(p),x:XF(p,t)*100,tt:Math.min(t,FT(p))}),rd:{T:['Tushish vaqti','s',2]},nz:{T:.006},rec:['T'],calc:[['o‘rtacha tezlik','m/s',r=>.3/r.T,'v']],g:['w','T'],ser:'m',ind:'w',min:6,th:(w,p)=>FT({...p,w}),
 v:['quvur moddasi va devor qalinligi','tushish vaqti t','magnit (m = 12 g), quvur uzunligi 30 cm'],
 up(V,p,r,t){V.color('quv','quv',{pl:0xe9edf0,al:0xc9ced4,mis:0xc8703c,kes:0xb86a3e}[p.m],{o:p.m==='pl'?.42:.5});const y=r.on?3.35-r.x/10:3.55;V.o.mag.position.y=y;V.lcd('sek',[['t',r.on?NF(r.tt):'0,00','s'],['h',NF(r.on?r.x:0,1),'cm']],r.on&&r.x>=30?'g':'y')},
 mt:'harakatlanuvchi magnit quvur devorida halqa toklar hosil qiladi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const k=KV[p.m],X=w/2;x.fillStyle=p.m==='pl'?'#8a949e55':'#c8703c66';x.fillRect(X-150,0,34,h);x.fillRect(X+116,0,34,h);const Y=170;x.fillStyle='#c3262c';x.fillRect(X-40,Y-60,80,60);x.fillStyle='#2f5fae';x.fillRect(X-40,Y,80,60);MIC.tx(x,'N',X,Y-30,'#fff',26);MIC.tx(x,'S',X,Y+30,'#fff',26);if(k){for(const [dy,s] of[[-105,1],[105,-1]]){x.strokeStyle='#ffd24a';x.lineWidth=k<.5&&p.m==='kes'?2:6;x.beginPath();x.ellipse(X,Y+dy,132,22,0,p.m==='kes'?.3:0,p.m==='kes'?5.9:7);x.stroke();if(p.m!=='kes')for(let i=0;i<3;i++){const a=s*t*2+i*2.1;MIC.dot(x,X+132*Math.cos(a),Y+dy+22*Math.sin(a),8,'#ffd24a')}}MIC.arr(x,X+80,Y,X+80,Y-20-k*70,'#8dffb0',6,'F')}MIC.arr(x,X-80,Y,X-80,Y+85,'#ff8a7a',6,'mg');MIC.cap(x,w,h,k?p.m==='kes'?'Kesik halqa tokiga yo‘l bermaydi: tormozlash juda zaif':'Yuqoridagi tok tortadi, pastdagisi itaradi: ikkalasi ham tormozlaydi':'Plastikda erkin elektron yo‘q: tok ham, tormoz ham yo‘q')},
 demo:[{t:'Quvurning uzunligi 30 cm. Avval <b>plastik quvur</b>. Ikki datchik magnit kirgan va chiqqan paytni belgilaydi.',p:{m:'pl',w:2},on:false,f:['quv','sek']},
 {t:'Magnit erkin tushdi: <b>0,25 s</b>. Xuddi quvursiz tashlagandek.',on:true,time:.4,f:['quv','sek']},
 {t:'Endi <b>mis quvur</b>. Mis magnitga tortilmaydi, buni oldindan tekshirib ko‘rgan bo‘lsangiz kerak.',on:false,p:{m:'mis'},f:'quv'},
 {t:'Magnit suzib tushyapti! 30 cm yo‘lga <b>3,01 s</b> ketdi, plastikdagidan 12 marta ko‘p.',on:true,run:3.3,f:['quv','sek']},
 {t:'Tushayotgan magnit ostida oqim ortadi, ustida kamayadi. Quvur devorida <b>uyurma toklar</b> paydo bo‘lib, ikki tomondan ham tormozlaydi.',mic:1,f:null},
 {t:'Quvurni bo‘yiga kesib qo‘ydik. Tok aylana bo‘ylab yura olmaydi va magnit <b>0,32 s</b> da tushadi.',mic:0,on:true,p:{m:'kes'},time:.5,f:['quv','sek']},
 {t:'Modda va devor qalinligini o‘zingiz o‘zgartiring. Vaqt qalinlikka <b>qanday bog‘liq</b> ekanini toping.',on:false,p:{m:'pl'},f:null}],
 ish:'To‘rt xil quvurda 2 mm qalinlik uchun vaqtni o‘lchang. So‘ng mis quvur devorini 1 dan 4 mm gacha o‘zgartirib, t(w) grafigini tuzing.',
 hyp:{a:'mis quvur devori 2 marta qalinlashsa',b:'tushish vaqti',o:['o‘zgarmaydi','taxminan 2 marta ortadi','2 marta kamayadi']},
 q:[{t:'2 mm li mis quvurda magnitning o‘rtacha tezligi qancha?',u:'m/s',a:.3/FT({m:'mis',w:2}),e:.04,s:'v = 0,30 m : 3,01 s.',h:'Yo‘lni vaqtga bo‘ling.'},{t:'Mis quvurda vaqt plastikdagidan necha marta ko‘p (w = 2 mm)?',u:'marta',a:FT({m:'mis',w:2})/FT({m:'pl',w:2}),e:.06,s:'3,01 : 0,247.',h:'Ikki vaqtning nisbati.'},{t:'Magnit massasi 12 g. Tekis tushayotganda unga ta’sir qiluvchi tormozlovchi kuchni toping.',u:'N',a:.012*9.81,e:.04,s:'Tekis harakatda F = mg.',h:'Tezlik o‘zgarmasa, kuchlar muvozanatda.'}],
 xul:'Plastik quvurda magnit 0,25 s da, 2 mm li alyuminiyda 1,58 s da, misda 3,01 s da tushdi. Kesilgan mis quvurda vaqt yana 0,32 s ga tushib qoldi. Tormozlovchi kuchni quvur devoridagi yopiq uyurma toklar hosil qiladi: o‘tkazuvchanlik va qalinlik ortsa, tormoz kuchayadi.',
 lim:'Tormoz kuchi tezlikka proporsional deb olingan, 2 mm li mis quvurda chegaraviy tezlik 0,10 m/s qilib tanlangan. Ishqalanish va havo qarshiligi hisobga olinmagan. Kesilgan quvurdagi zaif tormoz taxminiy.',
 shot:{p:{m:'mis'},t:1.5},test:[[{m:'pl',w:2},'T',.2473],[{m:'mis',w:2},'T',3.0102],[{m:'mis',w:4},'T',6.005],[{m:'kes',w:2},'T',FT({m:'kes',w:2})]]};

const RL=p=>p.L/p.R;
LABS['3-4']={t:'Lampa nega kechikib yonadi',maq:'G‘altakli zanjirda tok qanday o‘sishini ossillografda kuzatamiz va vaqt doimiysini o‘lchaymiz.',
 sav:'Kalit ulangan zahoti tok darhol to‘liq qiymatiga yetadimi?',
 eq:[['psu','psu',-4.5,-1.2,12],['kal','switch',-3,1.4],['l1','lamp',-1.1,-1],['r1','res',.5,-1],['l2','lamp',-1.1,.75],['ga','ind',.5,.75],['osc','scope',3.7,-.9,-13]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','l1.T1','r',{f:.1}],['kal.T2','l2.T1','r',{f:.4}],['l1.T2','r1.T1','y',{f:.1}],['l2.T2','ga.T1','y',{f:.15}],['r1.T2','ga.T2','b',{f:.2}],['ga.T2','psu.T2','b',{f:1.4}],['ga.T2','osc.T1','y',{f:.3}],['ga.T1','osc.T3','b',{f:.8}]],
 cam:[-.2,4.2,9.8,-.2,.85,0],nm:{psu:'Tok manbai (12 V)',kal:'Kalit',l1:'A₁ lampa',r1:'Rezistor',l2:'A₂ lampa',ga:'Temir o‘zakli g‘altak',osc:'Ossillograf'},eye:['osc','psu'],place:'osc',
 p:{L:{t:'Induktivlik',u:'H',a:.5,b:3,s:.5,v:2},R:{t:'Tarmoqning umumiy qarshiligi',u:'Ω',a:6,b:24,s:2,v:12}},clock:{u:'ms',rate:120,max:1500,d:0,k:1},rt:300,go:'Kalitni ulash',stop:'Uzish',
 f:(p,t)=>({i:12/p.R*(1-Math.exp(-t/1000/RL(p))),i0:12/p.R,tau:RL(p)*1000,tt:t}),rd:{tt:['Vaqt','ms',0],i:['G‘altakli tarmoqdagi tok','A',3]},nz:{i:.004},rec:['tt','i'],calc:[['i/I₀','',r=>r.i*r.R/12,'n'],['t/τ','',r=>r.tt/1000/(r.L/r.R),'z']],g:['tt','i'],ind:'tt',min:7,th:(t,p)=>12/p.R*(1-Math.exp(-t/1000/RL(p))),
 v:['vaqt t, induktivlik L yoki qarshilik R','g‘altakli tarmoqdagi tok i','manba kuchlanishi 12 V'],
 up(V,p,r,t){const I0=12/p.R,k=r.on?r.i/I0:0,q=r.on&&t>1?1:0,L=(id,z)=>{V.color(id,'spir',z>.02?0xffd9a0:0x9a8f80,{e:0xffa030,i:z*z*4});V.lamp(id,0xffb050,z*z*1.4,2.6)};L('l1',q);L('l2',k);sw(V,'kal',r.on);V.lcd('psu',[['U','12,00','V'],['I',r.on?NF(q*I0+r.i):'0,00','A']],'b');const s=2/Math.max(.5,I0>1?2:1);V.scope('osc',{tr:[['#6f8296',u=>r.on&&u*150<=t?I0*s*1.6-1.8:r.on?NaN:-1.8],['#59c7ff',u=>r.on&&u*150<=t?I0*(1-Math.exp(-u*.15/RL(p)))*s*1.6-1.8:r.on?NaN:-1.8]],tx:[['#59c7ff','i₂ = '+NF(r.on?r.i:0,3)+' A'],['#9fb2c6','i₁ = '+NF(q*I0,3)+' A'],['#e8f1ff','150 ms/kat']]})},
 mt:'tok ortayotganda o‘zinduksiya EYuK manbaga qarshi turadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const k=r.on?r.i/r.i0:0,e=r.on?12*(1-k):0;for(let i=0;i<7;i++){x.strokeStyle='#e58a4e';x.lineWidth=7;x.beginPath();x.ellipse(110+i*70,170,20,70,0,0,7);x.stroke()}for(const y of[-30,0,30])if(k>.03)MIC.arr(x,320-240*k,170+y,320+240*k,170+y,'#4fa3e0',2+5*k);MIC.arr(x,60,290,60+150,290,'#ffd24a',5,'U');MIC.tx(x,'12 V',130,268,'#ffd24a',18);if(e>.3){MIC.arr(x,580,290,580-150*e/12,290,'#ff8a7a',5);MIC.tx(x,'ε = '+NF(e,1)+' V',505,268,'#ff8a7a',18)}MIC.cap(x,w,h,k<.05?'Boshlanish: tok hali yo‘q, o‘zinduksiya EYuK 12 V ga teng':k<.95?'Tok ortmoqda, unga qarshi EYuK kamaymoqda':'Tok o‘zgarmaydi, o‘zinduksiya EYuK nol')},
 demo:[{t:'Ikkita bir xil lampa parallel ulangan. A₁ bilan <b>rezistor</b>, A₂ bilan <b>g‘altak</b> ketma-ket. Ikkala tarmoqning qarshiligi teng: 12 Ω.',p:{L:2,R:12},on:false,f:['l1','l2']},
 {t:'Kalitni ulaymiz. A₁ darhol yondi, A₂ esa <b>sekin yorishmoqda</b>.',on:true,run:260,f:['l1','l2']},
 {t:'Ossillografda ham ko‘rinadi: kulrang chiziq birdan sakradi, ko‘k chiziq <b>asta ko‘tarildi</b>.',time:600,f:'osc'},
 {t:'Tok orta boshlashi bilan g‘altakda <b>o‘zinduksiya EYuK</b> paydo bo‘ladi va manbaga qarshi ishlaydi.',time:60,mic:1,f:null},
 {t:'167 ms o‘tganda tok 0,632 A bo‘ldi, ya’ni oxirgi qiymatning 63 foizi. Bu vaqt <b>vaqt doimiysi</b> τ = L/R deyiladi.',mic:0,time:167,f:'osc'},
 {t:'Taxminan 5τ dan keyin tok to‘liq <b>1 A</b> bo‘ladi. G‘altak endi oddiy simdek ishlaydi, ikkala lampa bir xil yonadi.',time:1200,f:['l1','l2']},
 {t:'L va R ni o‘zingiz o‘zgartirib, τ ga ta’sirini tekshiring. Taymerni <b>pauza</b> qilib yozib boring.',on:false,f:null}],
 ish:'L = 2 H, R = 12 Ω da kalitni ulab, kamida to‘rt paytda (masalan 100, 200, 400, 800 ms) tokni yozing. Keyin L ni yoki R ni o‘zgartiring.',
 hyp:{a:'g‘altak induktivligi 2 marta ortsa',b:'tokning o‘sish vaqti',o:['2 marta ortadi','o‘zgarmaydi','2 marta kamayadi']},
 q:[{t:'L = 2 H, R = 12 Ω uchun vaqt doimiysini toping.',u:'ms',a:2000/12,e:.03,s:'τ = L/R = 2/12 ≈ 0,167 s.',h:'Tok 0,632 A bo‘lgan paytni ham o‘lchashingiz mumkin.'},{t:'L = 2 H, R = 12 Ω: kalit ulangan lahzada tok sekundiga necha amper tezlikda o‘sa boshlaydi?',u:'A/s',a:6,e:.05,s:'Boshida ε = U, demak ΔI/Δt = U/L = 12/2.',h:'Boshlang‘ich paytda tok nol, butun kuchlanish g‘altakda.'},{t:'L = 1 H, R = 6 Ω: t = 200 ms da tok qancha?',u:'A',a:2*(1-Math.exp(-1.2)),e:.04,s:'I₀ = 2 A, τ = 167 ms.',h:'Shu qiymatlarni qo‘yib, 200 ms da pauza qiling.'}],
 xul:'G‘altakli tarmoqda tok birdan emas, asta o‘sdi: L = 2 H, R = 12 Ω da 167 ms da oxirgi qiymatning 63 foiziga yetdi. Induktivlik ortsa, o‘sish sekinlashadi, qarshilik ortsa tezlashadi: τ = L/R. O‘zinduksiya EYuK tok o‘zgarishiga qarshi turadi, lekin tokni butunlay to‘xtatmaydi.',
 lim:'i = (U/R)(1 − e^(−Rt/L)). Lampa qarshiligi qizigan sari o‘zgarishi va o‘zakning to‘yinishi hisobga olinmagan. Kalit uzilganda paydo bo‘ladigan uchqun ko‘rsatilmagan.',
 shot:{p:{},t:220},test:[[{L:2,R:12},'i',.63212,166.6667],[{L:2,R:12},'i',0,0],[{L:.5,R:24},'i',.5,1500],[{L:1,R:6},'i',1.3976,200]]};

LABS['3-5']={t:'G‘altakda qancha energiya yashiringan',maq:'Tokli g‘altakni manbadan uzib, lampaga ulaymiz va undan chiqqan energiyani joulmetr bilan o‘lchaymiz.',
 sav:'Manba uzilgandan keyin lampa nega chaqnaydi? Energiya qayerda edi?',
 eq:[['psu','psu',-4.4,-1.1,12],['kal','switch',-2.6,1.5],['ga','solen',-.9,-.4],['oz','core',-.9,-.4,0,1.25],['la','lamp',1.35,.6],['jm','timer',3.7,-.7,-13]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','ga.T1','r',{f:.3}],['ga.T2','psu.T2','b',{f:1.3}],['ga.T2','la.T1','y',{f:.4}],['la.T2','jm.T1','b',{f:.4}],['jm.T2','ga.T1','s',{f:1}]],
 cam:[0,3.5,9.4,-.1,.95,-.1],nm:{psu:'Tok manbai',kal:'Kalit',ga:'Katta g‘altak',oz:'Temir o‘zak',la:'Lampa',jm:'Joulmetr'},eye:['psu','jm'],place:'jm',
 p:{I:{t:'G‘altakdagi tok',u:'A',a:0,b:3,s:.25,v:2},L:{t:'Induktivlik',u:'H',a:.2,b:1,s:.2,v:.6}},go:'Tokni ulash',stop:'Uzib, lampaga ulash',clock:{u:'s',rate:.35,max:3,d:2,k:1},rt:2,
 f:(p,t)=>{const W=p.L*p.I*p.I/2*1000,u=Math.max(0,t-1);return{W,g:t<1?0:1-Math.exp(-u*9),c:t<1?1:Math.exp(-u*4.5)}},rd:{W:['Lampaga berilgan energiya','mJ',0]},nz:{W:.008},rec:['W'],calc:[['I²','A²',r=>r.I*r.I,'q'],['LI²/2','mJ',r=>r.L*r.I*r.I*500,'e']],g:['I','W'],ind:'I',min:6,th:(I,p)=>p.L*I*I*500,
 v:['tok I yoki induktivlik L','ajralgan energiya W','lampa, simlar'],
 up(V,p,r,t){const s=r.on&&t>=1,i=r.on?p.I*r.c:0,b=s?Math.min(1,p.L*i*i/1.2):0;sw(V,'kal',r.on&&!s);V.color('la','spir',b>.02?0xffd9a0:0x9a8f80,{e:0xffa030,i:b*6});V.lamp('la',0xffb050,b*2.4,3);V.lcd('psu',[['I',r.on&&!s?NF(p.I):'0,00','A'],['U',r.on&&!s?NF(p.I*3):'0,00','V']],'b');V.lcd('jm',[['W',s?NF(r.W*r.g,0):'0','mJ']],'r')},
 mt:'energiya magnit maydonda, chiziqlar egallagan fazoda',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const k=r.on?p.I*r.c/3:0,X=w/2,Y=150;for(let j=1;j<=4;j++)for(const s of[-1,1]){x.strokeStyle=`rgba(79,163,224,${.15+.85*k})`;x.lineWidth=1+5*k;x.beginPath();x.ellipse(X,Y+s*(22+j*17),90+j*36,14+j*15,0,0,7);x.stroke()}for(let i=-3;i<=3;i++){x.strokeStyle='#e58a4e';x.lineWidth=7;x.beginPath();x.ellipse(X+i*26,Y,9,26,0,0,7);x.stroke()}const W=r.W*r.c*r.c;x.fillStyle='#1b2b40';x.fillRect(90,298,460,22);x.fillStyle='#4fa3e0';x.fillRect(90,298,460*Math.min(1,W/4500),22);MIC.cap(x,w,h,r.on&&r.g>0?'Maydon yo‘qolmoqda, energiyasi lampaga o‘tmoqda':`Maydonda ${NF(r.on?W:0,0)} mJ energiya bor`)},
 demo:[{t:'Katta temir o‘zakli g‘altak manbaga ulangan. Lampa ham ulangan, ammo hozircha tok <b>g‘altakdan</b> o‘tadi.',p:{I:2,L:.6},on:false,f:['ga','la']},
 {t:'Tokni ulaymiz: 2 A. Manba g‘altakda magnit maydon hosil qilish uchun ish bajardi.',on:true,time:.5,f:['psu','ga']},
 {t:'Maydon hosil bo‘ldi. Energiya simda emas, <b>maydon egallagan fazoda</b> turibdi.',mic:1,f:null},
 {t:'Manbani uzib, g‘altakni lampaga uladik. Lampa <b>chaqnadi</b>, manba esa unga ulanmagan!',mic:0,time:1.08,f:'la'},
 {t:'Joulmetr ajralgan energiyani sanadi: <b>1200 mJ</b>. Hisob ham shuni beradi: 0,6 · 2² / 2 = 1,2 J.',time:2.5,f:'jm'},
 {t:'Tokni 3 A qildik. Tok 1,5 marta ortdi, energiya esa <b>2700 mJ</b>, ya’ni 2,25 marta.',p:{I:3},time:2.5,f:'jm'},
 {t:'W(I) grafigini <b>o‘zingiz tuzing</b> va uning to‘g‘ri chiziq emasligiga ishonch hosil qiling.',on:false,p:{I:1},f:null}],
 ish:'L = 0,6 H da tokni 0,5 dan 3 A gacha o‘zgartirib, energiyani yozing. So‘ng bir xil tokda induktivlikni o‘zgartiring.',
 hyp:{a:'g‘altakdagi tok 2 marta ortsa',b:'to‘plangan energiya',o:['2 marta ortadi','4 marta ortadi','o‘zgarmaydi']},
 q:[{t:'L = 0,6 H, I = 2,5 A da energiyani toping.',u:'mJ',a:1875,e:.03,s:'W = 0,6 · 6,25 / 2 J.',h:'W = LI²/2, keyin mJ ga o‘tkazing.'},{t:'O‘lchov: 1 A da 300 mJ. Induktivlikni toping.',u:'H',a:.6,e:.04,s:'L = 2W/I².',h:'300 mJ = 0,3 J.'},{t:'L = 0,4 H g‘altakda 800 mJ to‘plash uchun qanday tok kerak?',u:'A',a:2,e:.03,s:'I = √(2W/L).',h:'Formulani tokka nisbatan yeching.'}],
 xul:'0,6 H li g‘altakda 1 A tokda 300 mJ, 2 A da 1200 mJ, 3 A da 2700 mJ energiya to‘plandi: energiya tok kvadratiga proporsional, W = LI²/2. Manba uzilganda bu energiya yo‘qolmadi, lampada yorug‘lik va issiqlikka aylandi.',
 lim:'G‘altak simining qarshiligida yo‘qoladigan energiya hisobga olinmagan, shuning uchun lampaga maydon energiyasining hammasi o‘tadi. Haqiqiy tajribada qiymat bir oz kam chiqadi.',
 shot:{p:{I:3,L:1},t:1.05},test:[[{I:2,L:.6},'W',1200],[{I:3,L:.6},'W',2700],[{I:0,L:1},'W',0],[{I:.5,L:.2},'W',25]]};
})();
})();
(()=>{(()=>{
const sw=(V,id,on)=>{const a=V.part(id,'arm');if(a)a.rotation.z=on?0:.7},P2=2*Math.PI;
const spir=(V,id,b)=>{b=Math.max(0,Math.min(1.2,b));V.color(id,'spir',b>.02?0xffd9a0:0x9a8f80,{e:0xffa030,i:b*5});V.lamp(id,0xffb050,b*2,2.8)};
const spring=(x,X0,X1,Y,n,A,c)=>{const P=[[X0,Y]];for(let i=0;i<=n*8;i++){const u=i/n/8;P.push([X0+12+(X1-X0-24)*u,Y-Math.sin(u*n*P2)*A])}P.push([X1,Y]);MIC.line(x,P,c,4)};
// ---------------- 4.1 ----------------
const T1=p=>P2*Math.sqrt(p.L*p.C*1e-6);
LABS['4-1']={t:'Tebranish konturi',maq:'Zaryadlangan kondensatorni g‘altakka ulab, ossillografda paydo bo‘lgan tebranish davrini o‘lchaymiz.',
 sav:'Kondensator zaryadini g‘altakka bo‘shatsak, tok bir marta o‘tib to‘xtaydimi?',
 eq:[['psu','psu',-4.4,-1.2,12],['kal','switch',-2.5,1.3],['cp','cap',-1,.1],['ga','ind',.75,.1],['osc','scope',3.7,-.9,-13]],
 w:[['psu.T1','kal.T1','r'],['kal.T2','cp.T1','r',{f:.1}],['cp.T2','ga.T1','y',{f:.1}],['ga.T2','psu.T2','b',{f:1.4}],['ga.T2','osc.T3','b',{f:.6}],['cp.T1','osc.T1','y',{f:1.2}]],
 cam:[-.2,3.8,10.3,-.2,.85,0],nm:{psu:'Zaryadlash manbai (5 V)',kal:'Kalit',cp:'Kondensator C',ga:'G‘altak L',osc:'Ossillograf'},eye:['osc','psu'],place:'osc',
 p:{C:{t:'Kondensator sig‘imi',u:'µF',a:1,b:20,s:1,v:10},L:{t:'G‘altak induktivligi',u:'H',a:.1,b:1,s:.1,v:.4}},go:'G‘altakka ulash',stop:'Qayta zaryadlash',
 f:p=>({T:T1(p)*1000,nu:1/T1(p)}),rd:{T:['Tebranish davri','ms',2]},nz:{T:.005},rec:['T'],calc:[['√(LC)','ms',r=>Math.sqrt(r.L*r.C*1e-6)*1000,'k'],['chastota ν','Hz',r=>1000/r.T,'n']],g:['C','T'],ind:'C',min:6,th:(C,p)=>T1({...p,C})*1000,
 v:['sig‘im C yoki induktivlik L','tebranish davri T','boshlang‘ich kuchlanish 5 V, simlar'],
 up(V,p,r){const T=T1(p)*1000,d=T>14?5:T>5?2:1;sw(V,'kal',!r.on);V.lcd('psu',[['U','5,00','V'],['I','0,00','A']],'b');V.scope('osc',{tr:[['#ffd84a',u=>r.on?2.6*Math.cos(P2*u*d/T)*Math.exp(-u*d/T/22):2.6]],tx:[['#ffd84a',r.on?'T = '+NF(T)+' ms':'U = 5,00 V'],['#e8f1ff',d+' ms/kat, 2 V/kat']]})},
 mt:'energiya elektr va magnit maydon orasida almashadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const a=t*1.8,c=r.on?Math.cos(a):1,s=r.on?Math.sin(a):0,Xc=170,Xl=450,Y=130;MIC.line(x,[[Xc,Y-12],[Xc,50],[Xl,50],[Xl,Y-60]],'#c08a5a',5);MIC.line(x,[[Xc,Y+12],[Xc,220],[Xl,220],[Xl,Y+60]],'#c08a5a',5);x.fillStyle='#d5dbe2';x.fillRect(Xc-60,Y-16,120,8);x.fillRect(Xc-60,Y+8,120,8);const n=Math.round(Math.abs(c)*5);for(let i=0;i<n;i++){const X=Xc-44+i*22;MIC.dot(x,X,Y-28,8,c>0?'#ff8a7a':'#59c7ff',c>0?'+':'−');MIC.dot(x,X,Y+28,8,c>0?'#59c7ff':'#ff8a7a',c>0?'−':'+')}for(let i=0;i<5;i++){x.strokeStyle='#e58a4e';x.lineWidth=6;x.beginPath();x.ellipse(Xl,Y-48+i*24,34,10,0,0,7);x.stroke()}if(Math.abs(s)>.08)for(const k of[-16,0,16])MIC.arr(x,Xl+k,Y+(s>0?75:-75)*Math.abs(s),Xl+k,Y-(s>0?75:-75)*Math.abs(s),'#4fa3e0',2+4*Math.abs(s));if(Math.abs(s)>.1)MIC.arr(x,310-60*s,50,310+60*s,50,'#ffd24a',5,'i');const B=(X,v,col,n)=>{x.fillStyle='#1b2b40';x.fillRect(X,250,200,20);x.fillStyle=col;x.fillRect(X,250,200*v,20);MIC.tx(x,n,X+100,286,col,18)};B(70,c*c,'#ff9a7a','elektr energiya');B(370,s*s,'#4fa3e0','magnit energiya');MIC.cap(x,w,h,'Yig‘indisi o‘zgarmaydi (qarshilik nolga yaqin bo‘lsa)')},
 demo:[{t:'Kondensator avval 5 V gacha zaryadlanadi. Kalit uni manbaga ulab turibdi.',p:{C:10,L:.4},on:false,f:['psu','cp']},
 {t:'Yonida <b>g‘altak</b>. Kondensator va g‘altakdan iborat yopiq zanjir <b>tebranish konturi</b> deyiladi.',f:['cp','ga']},
 {t:'Kalitni o‘tkazamiz. Kuchlanish shunchaki kamaymadi: u nolga tushdi, <b>teskari ishora</b> bilan zaryadlandi va qaytdi.',on:true,f:'osc'},
 {t:'Zaryad kamayganda tok, demak, magnit maydon ortadi. Keyin maydon yo‘qolib, kondensatorni teskari zaryadlaydi. Arg‘imchoqqa o‘xshaydi.',mic:1,f:null},
 {t:'Bir to‘la tebranish <b>12,57 ms</b> davom etadi. Bu 79,6 Hz.',mic:0,f:'osc'},
 {t:'Sig‘imni ikki marta oshirib, <b>20 µF</b> qildik. Davr ikki marta emas, atigi 1,41 marta ortdi: 17,77 ms.',p:{C:20},f:'osc'},
 {t:'Davr sig‘im va induktivlikka qanday bog‘liqligini <b>o‘zingiz o‘lchab toping</b>.',p:{C:5},f:null}],
 ish:'L = 0,4 H da sig‘imni 1 dan 20 µF gacha o‘zgartirib, davrni yozing. So‘ng C ni o‘zgartirmay, L ni o‘zgartiring. T(C) grafigi to‘g‘ri chiziqmi?',
 hyp:{a:'sig‘im 4 marta ortsa',b:'tebranish davri',o:['4 marta ortadi','2 marta ortadi','2 marta kamayadi']},
 q:[{t:'L = 0,4 H, C = 5 µF uchun davrni toping.',u:'ms',a:T1({L:.4,C:5})*1000,e:.03,s:'T = 2π√(LC).',h:'LC = 2 · 10⁻⁶ s².'},{t:'Shu konturning chastotasi qancha?',u:'Hz',a:1/T1({L:.4,C:5}),e:.03,s:'ν = 1/T.',h:'Davrni sekundga o‘tkazing.'},{t:'L = 0,4 H da davr 20 ms bo‘lishi uchun sig‘im qancha bo‘lishi kerak?',u:'µF',a:(.02/P2)**2/.4*1e6,e:.05,s:'C = T²/(4π²L).',h:'Tomson formulasini kvadratga ko‘taring.'}],
 xul:'L = 0,4 H da C 5 µF dan 20 µF gacha, ya’ni 4 marta ortganda davr 8,89 ms dan 17,77 ms gacha, 2 marta ortdi. Demak, T √C ga proporsional. Induktivlik ham xuddi shunday ta’sir qiladi: T = 2π√(LC).',
 lim:'G‘altak simining qarshiligi juda kichik deb olingan, shuning uchun amplituda sekin kamayadi va davrga ta’siri sezilmaydi.',
 shot:{p:{C:10}},test:[[{C:10,L:.4},'T',12.566],[{C:20,L:.4},'T',17.772],[{C:1,L:.1},'T',1.98692],[{C:10,L:.4},'nu',79.577]]};
// ---------------- 4.2 ----------------
const T2=P2*Math.sqrt(.1*1e-6),U5=p=>p.m==='g'?5:5*Math.exp(-p.R/.2*5*T2);
LABS['4-2']={t:'So‘nuvchi tebranish va generator',maq:'Konturga qarshilik qo‘shib, tebranish qanchalik tez so‘nishini o‘lchaymiz. Keyin tranzistorli generator bilan uni so‘nmaydigan qilamiz.',
 sav:'Tebranish nega so‘nadi va uni qanday qilib abadiy davom ettirish mumkin?',
 eq:[['psu','psu',-4.4,-1.2,12],['bd','bread',-1,.5],['tr','transistor',-1.55,.45,0,.18],['cp','cap',-1.8,-.9],['ga','ind',-.4,-.9],['rr','rezb',1.45,.5],['osc','scope',3.8,-1,-13]],
 w:[['psu.T1','cp.T1','r',{air:1,up:.5,z:.5}],['cp.T2','ga.T1','y',{f:.05,e:.12}],['ga.T2','rr.T1','y',{f:.1}],['rr.T2','psu.T2','b',{f:1.4}],['cp.T1','osc.T1','y',{air:1,up:.55,z:-.8}],['rr.T2','osc.T3','b',{f:.3}]],
 cam:[-.1,4.1,10.5,-.1,.8,-.1],nm:{psu:'Tok manbai',bd:'Tranzistorli yig‘ma',cp:'Kondensator (1 µF)',ga:'G‘altak (0,1 H)',rr:'Reostat',osc:'Ossillograf'},eye:['osc','psu'],place:'osc',
 p:{m:{t:'Kontur',o:[['Erkin tebranish','e'],['Tranzistorli generator','g']],v:'e'},R:{t:'Kontur qarshiligi',u:'Ω',a:0,b:60,s:5,v:10}},go:'Tebranishni boshlash',
 f:p=>({U:U5(p),R:p.R}),rd:{U:['5 davrdan keyingi amplituda','V',2]},nz:{U:.006},rec:['U'],calc:[['ln(U₀/U₅)','',r=>Math.log(5/r.U),'l'],['U₅/U₀','%',r=>r.U*20,'z']],g:['R','U'],ser:'m',ind:'R',min:6,th:(R,p)=>U5({...p,R}),
 v:['kontur qarshiligi R','5 davrdan keyingi amplituda','L = 0,1 H, C = 1 µF, boshlang‘ich amplituda 5 V'],
 up(V,p,r){V.o.tr.visible=V.o.bd.visible=p.m==='g'||!!V.nw;const a=V.part('rr','arm');if(a)a.position.x=-.6+p.R/60*1.2;const b=p.m==='g'?0:p.R/.2;V.scope('osc',{tr:r.on?[['#ffd84a',u=>2.8*Math.cos(P2*u/1.9869*1)*Math.exp(-b*u/1000)],...(p.m==='e'&&p.R?[['#6f8296',u=>2.8*Math.exp(-b*u/1000)],['#6f8296',u=>-2.8*Math.exp(-b*u/1000)]]:[])]:[['#ffd84a',u=>0]],tx:[['#ffd84a',r.on?'5T: '+NF(r.U)+' V':'0 V'],['#e8f1ff','1 ms/kat'],['#9fb2c6','T = 1,99 ms']]});V.lcd('psu',[['U','5,00','V'],['I',r.on&&p.m==='g'?NF(.02+p.R*.0004,3):'0,000','A']],'b')},
 mt:'generator har davrda yo‘qolgan energiyani qaytarib beradi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const g=p.m==='g',k=g?1:Math.exp(-(t%7)*p.R/60*.9),a=.9*k*Math.cos(t*3),X=w/2,L=200;MIC.line(x,[[X-90,30],[X+90,30]],'#c08a5a',8);const bx=X+L*Math.sin(a),by=30+L*Math.cos(a);MIC.line(x,[[X,30],[bx,by]],'#d5dbe2',4);MIC.ion(x,bx,by,22,'#e58a4e');if(g&&Math.sin(t*3)>.2&&Math.abs(a)<.8)MIC.arr(x,bx+70,by,bx+30,by,'#8dffb0',6,'');x.fillStyle='#1b2b40';x.fillRect(80,310,480,18);x.fillStyle='#4fa3e0';x.fillRect(80,310,480*k*k,18);MIC.cap(x,w,h,g?'Kichik turtki aynan to‘g‘ri paytda beriladi: amplituda saqlanadi':p.R?'Energiya har davrda issiqlikka aylanadi':'Qarshilik nol bo‘lsa, tebranish so‘nmaydi (ideal holat)')},
 demo:[{t:'Kontur: 1 µF kondensator va 0,1 H g‘altak. Reostat bilan <b>qarshilik</b> qo‘shamiz. Boshida amplituda 5 V.',p:{m:'e',R:0},on:false,f:['cp','ga','rr']},
 {t:'Qarshilik nol. Bu ideal holat: amplituda <b>o‘zgarmayapti</b>, 5 davrdan keyin ham 5 V.',on:true,f:'osc'},
 {t:'10 Ω qo‘shdik. Besh davrdan keyin amplituda <b>3,04 V</b> ga tushdi.',p:{R:10},f:['rr','osc']},
 {t:'40 Ω da bor-yo‘g‘i <b>0,69 V</b> qoldi. Kulrang chiziq amplituda qanday kamayishini ko‘rsatadi.',p:{R:40},f:'osc'},
 {t:'Har davrda tok simni qizdiradi va energiya kamayadi. Arg‘imchoqqa ishqalanish qanday ta’sir qilsa, shunday.',mic:1,f:null},
 {t:'Endi <b>tranzistor</b> qo‘shamiz. U konturdan signal olib, manbani faqat kerakli paytda ulaydi. Amplituda yana 5 V.',mic:0,p:{m:'g'},f:['bd','osc']},
 {t:'So‘nish qarshilikka qanday bog‘liqligini <b>o‘zingiz o‘lchang</b>, keyin generator bilan solishtiring.',p:{m:'e',R:5},f:null}],
 ish:'Erkin tebranishda R ni 0 dan 60 Ω gacha oshirib, 5 davrdan keyingi amplitudani yozing. Keyin generator rejimida bir necha nuqtada takrorlang.',
 hyp:{a:'konturning qarshiligi ortsa',b:'tebranish',o:['tezroq so‘nadi','sekinroq so‘nadi','o‘zgarmaydi']},
 q:[{t:'R = 20 Ω da 5 davrdan keyin amplituda qancha?',u:'V',a:U5({R:20}),e:.04,s:'U = 5·e^(−Rt/(2L)).',h:'O‘lchab ko‘ring.'},{t:'R = 10 Ω da bir davrda amplituda necha foizga kamayadi?',u:'%',a:(1-Math.exp(-50*T2))*100,e:.06,s:'1 − e^(−RT/(2L)).',h:'5 davrdagi nisbatdan beshinchi darajali ildiz oling.'},{t:'Konturning chastotasini toping (L = 0,1 H, C = 1 µF).',u:'Hz',a:1/T2,e:.03,s:'ν = 1/(2π√(LC)).',h:'T = 1,99 ms.'}],
 xul:'Qarshilik 10 Ω bo‘lganda amplituda 5 davrda 5 V dan 3,04 V ga, 40 Ω da 0,69 V ga tushdi. ln(U₀/U₅) qarshilikka proporsional chiqdi. Tranzistorli generatorda yo‘qotilgan energiya har davrda manbadan qaytariladi va amplituda saqlanadi.',
 lim:'Amplituda e^(−Rt/2L) qonuni bilan kamayadi. Generator ideal deb olingan: u istalgan yo‘qotishni to‘liq qoplaydi. Haqiqiy sxemada qarshilik juda katta bo‘lsa, tebranish boshlanmaydi.',
 shot:{p:{R:10}},test:[[{m:'e',R:0},'U',5],[{m:'e',R:10},'U',5*Math.exp(-50*5*1.986918e-3)],[{m:'e',R:40},'U',.6852],[{m:'g',R:60},'U',5]]};
// ---------------- 4.3 ----------------
const KF={s:Math.SQRT1_2,k:1,u:1/Math.sqrt(3)},SH={s:u=>Math.sin(P2*u),k:u=>((u%1)+1)%1<.5?1:-1,u:u=>{const q=((u+.25)%1+1)%1;return q<.5?-1+4*q:3-4*q}};
LABS['4-3']={t:'Ta’sir etuvchi qiymat',maq:'Bir lampani o‘zgaruvchan, ikkinchisini o‘zgarmas kuchlanishga ulab, yorqinligini tenglashtiramiz.',
 sav:'Kuchlanish goh nol, goh eng katta bo‘lsa, rozetkadagi «220 V» qaysi qiymatni bildiradi?',
 eq:[['gen','funcgen',-4.1,-1,12],['l1','lamp',-1.5,.3],['v1','dmm',-1.55,-1.5],['osc','scope',4,-1.1,-14],['psu','psu',1.35,-1.9,0,0,.85],['l2','lamp',.85,.5]],
 w:[['gen.T1','l1.T1','r',{f:.3}],['gen.T2','l1.T2','b',{f:1}],['l1.T1','v1.T1','r',{air:1,up:.2,z:.1}],['l1.T2','v1.T2','b',{air:1,up:.2,z:.1}],['psu.T1','l2.T1','r',{air:1,up:.1,z:.3}],['psu.T2','l2.T2','b',{air:1,up:.1,z:.3}],['l1.T2','osc.T1','y',{f:1.2}]],
 cam:[.15,3.7,10.4,.15,.9,-.3],nm:{gen:'O‘zgaruvchan kuchlanish manbai',l1:'1-lampa (o‘zgaruvchan)',v1:'Voltmetr (AC)',osc:'Ossillograf',psu:'O‘zgarmas tok manbai',l2:'2-lampa (o‘zgarmas)'},eye:['osc','v1','psu'],place:'v1',
 p:{k:{t:'Signal shakli',o:[['Sinus','s'],['To‘g‘ri burchakli','k'],['Uchburchak','u']],v:'s'},Um:{t:'Amplituda',u:'V',a:1,b:12,s:.5,v:8},D:{t:'2-lampadagi o‘zgarmas kuchlanish',u:'V',a:0,b:12,s:.1,v:3}},
 f:p=>({U:p.Um*KF[p.k],dP:Math.abs(p.Um*KF[p.k]-p.D)}),rd:{U:['Voltmetr ko‘rsatishi','V',2]},nz:{U:.005},rec:['U'],calc:[['Uₘ/U','',r=>r.Um/r.U,'k'],['1-lampa quvvati (R = 12 Ω)','W',r=>r.U*r.U/12,'p']],g:['Um','U'],ser:'k',ind:'Um',min:6,th:(U,p)=>U*KF[p.k],
 v:['amplituda Uₘ va signal shakli','voltmetr ko‘rsatishi U, lampa yorqinligi','chastota 50 Hz, lampalar bir xil'],
 up(V,p,r){const o=r.on,b=u=>(u/12)**2*1.25;spir(V,'l1',o?b(r.U):0);spir(V,'l2',o?b(p.D):0);V.lcd('v1',[['AC',o?NF(r.U):'0,00','V']],'g');V.lcd('psu',[['U',o?NF(p.D):'0,00','V'],['I',o?NF(p.D/12):'0,00','A']],'b');V.lcd('gen',[['f','50','Hz'],['Uₘ',o?NF(p.Um,1):'0,0','V']],'b');V.scope('osc',{tr:o?[['#ffd84a',u=>SH[p.k](u*.25)*p.Um/4],['#59c7ff',u=>p.D/4],['#6f8296',u=>r.U/4]]:[['#ffd84a',u=>0]],tx:[['#ffd84a','Uₘ = '+NF(o?p.Um:0,1)+' V'],['#59c7ff','U₂ = '+NF(o?p.D:0,1)+' V'],['#e8f1ff','5 ms/kat, 4 V/kat']]})},
 mt:'quvvat tokning ishorasiga emas, kvadratiga bog‘liq',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const Y=250,W=560,A=[],B=[];for(let i=0;i<=220;i++){const u=i/220,s=SH[p.k](u*2);A.push([40+u*W,Y-s*70]);B.push([40+u*W,Y-s*s*170])}x.fillStyle='#ffb24a44';x.beginPath();x.moveTo(40,Y);B.forEach(q=>x.lineTo(...q));x.lineTo(40+W,Y);x.fill();MIC.line(x,B,'#ffb24a',4);MIC.line(x,A,'#59c7ff',3);MIC.line(x,[[40,Y],[40+W,Y]],'#38506f',2);const m=KF[p.k]**2;MIC.line(x,[[40,Y-170*m],[40+W,Y-170*m]],'#8dffb0',3,[10,7]);MIC.tx(x,'o‘rtacha u²',520,Y-170*m-14,'#8dffb0',18);MIC.tx(x,'u²',56,60,'#ffb24a',22);MIC.tx(x,'u',56,Y+50,'#59c7ff',22);MIC.cap(x,w,h,p.k==='s'?'Sinus kvadratining o‘rtachasi 1/2, ildizi 0,707':p.k==='k'?'Kvadrati doim eng katta: U = Uₘ':'Uchburchak kvadratining o‘rtachasi 1/3, ildizi 0,577')},
 demo:[{t:'Ikkita bir xil lampa. Birinchisi <b>o‘zgaruvchan</b>, ikkinchisi <b>o‘zgarmas</b> kuchlanish manbaiga ulanadi.',p:{k:'s',Um:8,D:0},on:true,f:['l1','l2']},
 {t:'Ossillografda sinus chizig‘i. Amplitudasi 8 V, chastotasi 50 Hz: bir davr 20 ms.',f:'osc'},
 {t:'Voltmetr esa 8 V emas, <b>5,66 V</b> ko‘rsatyapti. Nega?',f:'v1'},
 {t:'Ikkinchi lampaga 5,7 V o‘zgarmas kuchlanish berdik. Endi ikkalasi <b>bir xil yorishmoqda</b>.',p:{D:5.7},f:['l1','l2']},
 {t:'Lampani tokning kvadrati qizdiradi. Sinus kvadratining o‘rtachasi eng kattasining yarmi. Shuning uchun U = U<sub>m</sub>/√2.',mic:1,f:null},
 {t:'To‘g‘ri burchakli signalda voltmetr <b>8,00 V</b> ko‘rsatdi: kuchlanish doim eng katta, faqat ishorasi almashadi.',mic:0,p:{k:'k'},f:['v1','osc']},
 {t:'Endi amplitudani o‘zgartirib, U<sub>m</sub>/U nisbatini <b>o‘zingiz toping</b>.',p:{k:'s',Um:4,D:0},f:null}],
 ish:'Sinus signalda amplitudani 1 dan 12 V gacha o‘zgartirib, voltmetr ko‘rsatishini yozing. Har safar 2-lampaning kuchlanishini yorqinligi tenglashguncha sozlang.',
 hyp:{a:'sinus kuchlanishning amplitudasi 10 V bo‘lsa',b:'voltmetr',o:['10 V ko‘rsatadi','taxminan 7 V ko‘rsatadi','0 ko‘rsatadi, chunki o‘rtachasi nol']},
 q:[{t:'Sinus uchun Uₘ/U nisbati nechaga teng?',u:'',a:Math.SQRT2,e:.03,s:'√2 ≈ 1,41.',h:'Jadvaldagi hisob ustuniga qarang.'},{t:'Rozetkada U = 220 V. Amplituda qancha?',u:'V',a:220*Math.SQRT2,e:.02,s:'220 · 1,414 ≈ 311 V.',h:'Topgan nisbatingizga ko‘paytiring.'},{t:'Uₘ = 12 V sinus kuchlanishda 12 Ω li lampaning o‘rtacha quvvati qancha?',u:'W',a:6,e:.04,s:'P = U²/R = 72/12.',h:'Avval ta’sir etuvchi U ni toping.'}],
 xul:'Sinus signalda voltmetr doim amplitudadan 1,41 marta kichik qiymat ko‘rsatdi: 8 V da 5,66 V. Xuddi shu o‘zgarmas kuchlanishda ikkinchi lampa bir xil yorishdi. To‘g‘ri burchakli signalda nisbat 1, uchburchakda 1,73. Ta’sir etuvchi qiymat bir xil issiqlik beradigan o‘zgarmas kuchlanishga teng.',
 lim:'Lampa qarshiligi 12 Ω va o‘zgarmas deb olingan. Haqiqiy cho‘g‘lanma lampaning qarshiligi qizigan sari ortadi, lekin ikkala lampa uchun bu bir xil. Voltmetr haqiqiy ta’sir etuvchi qiymatni (True RMS) o‘lchaydi.',
 shot:{p:{Um:10,D:7.1}},test:[[{k:'s',Um:8},'U',5.6569],[{k:'k',Um:8},'U',8],[{k:'u',Um:12},'U',6.9282]]};
// ---------------- 4.4 ----------------
const XE={c1:p=>1/(P2*p.f*1e-5),c2:p=>1/(P2*p.f*2e-5),l1:p=>P2*p.f*.5,l2:p=>P2*p.f};
LABS['4-4']={t:'Kondensator va g‘altak o‘zgaruvchan tokda',maq:'Kondensator va g‘altakning o‘zgaruvchan tokka ko‘rsatadigan qarshiligini har xil chastotada o‘lchaymiz.',
 sav:'Kondensator o‘zgarmas tokni o‘tkazmaydi. O‘zgaruvchan tokni-chi? G‘altakda-chi?',
 eq:[['gen','funcgen',-3.9,-.9,12],['cp','cap',-.6,.2,0,0,1.15],['ga','ind',-.6,.2,0,0,1.15],['am','dmm',1.55,-.5,-6],['vm','dmm',3.5,-.7,-14]],
 w:p=>{const k=p.e[0]==='c'?'cp':'ga';return[['gen.T1',k+'.T1','r',{f:.4}],[k+'.T2','am.T1','y',{f:.3}],['am.T2','gen.T2','b',{f:1.3}],[k+'.T1','vm.T1','r',{f:1}],[k+'.T2','vm.T2','b',{f:.7}]]},
 cam:[-.1,3.2,8.6,-.1,.85,-.1],nm:{gen:'Tovush generatori (10 V)',cp:'Kondensator',ga:'G‘altak',am:'Milliampermetr (AC)',vm:'Voltmetr (AC)'},eye:['gen','am','vm'],place:'am',
 p:{e:{t:'Element',o:[['Kondensator 10 µF','c1'],['Kondensator 20 µF','c2'],['G‘altak 0,5 H','l1'],['G‘altak 1 H','l2']],v:'c1'},f:{t:'Chastota',u:'Hz',a:20,b:200,s:10,v:50}},
 f:p=>({X:XE[p.e](p),I:10/XE[p.e](p)*1000,U:10}),rd:{I:['Tok kuchi','mA',1]},nz:{I:.005},rec:['I'],calc:[['X = U/I','Ω',r=>10000/r.I,'X']],g:['f','X'],ser:'e',ind:'f',min:6,th:(f,p)=>XE[p.e]({...p,f}),
 v:['chastota f va element','tok kuchi I, reaktiv qarshilik X = U/I','kuchlanish 10 V'],
 up(V,p,r){const c=p.e[0]==='c';V.o.cp.visible=c;V.o.ga.visible=!c;V.lcd('gen',[['f',r.on?NF(p.f,0):'--','Hz'],['U',r.on?'10,0':'0,0','V']],'b');V.lcd('am',[['AC',r.on?NF(r.I,1):'0,0','mA']],'g');V.lcd('vm',[['AC',r.on?'10,00':'0,00','V']],'g')},
 mt:'kondensator tokdan orqada, g‘altakda tok kuchlanishdan orqada',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const c=p.e[0]==='c',k=.6+p.f/200*2,Am=Math.min(78,r.I/1.8),Y=165,A=[],B=[];for(let i=0;i<=240;i++){const u=i/240,a=P2*(u*k*2-t*.35);A.push([40+u*560,Y-70*Math.sin(a)]);B.push([40+u*560,Y-Am*Math.sin(a+(c?1:-1)*Math.PI/2)])}MIC.line(x,[[40,Y],[600,Y]],'#38506f',2);MIC.line(x,A,'#59c7ff',4);MIC.line(x,B,'#ff8a7a',4);MIC.tx(x,'u',610,Y-40,'#59c7ff',22);MIC.tx(x,'i',610,Y+40,'#ff8a7a',22);MIC.tx(x,c?'Tok chorak davr OLDINDA':'Tok chorak davr ORQADA',w/2,40,'#ffd24a',24);MIC.cap(x,w,h,c?'Chastota ortsa, zaryad tez-tez yuradi: tok kuchayadi':'Chastota ortsa, o‘zinduksiya kuchayadi: tok kamayadi')},
 demo:[{t:'Zanjirda manba, <b>kondensator</b> va milliampermetr. Kuchlanish doim 10 V, faqat chastotani o‘zgartiramiz.',p:{e:'c1',f:50},on:false,f:['gen','cp']},
 {t:'50 Hz da tok <b>31,4 mA</b>. Kondensator o‘zgaruvchan tok zanjirini uzmaydi: u har yarim davrda zaryadlanib, bo‘shaydi.',on:true,f:'am'},
 {t:'Chastotani 100 Hz qildik: 62,8 mA. Tok ikki marta <b>ortdi</b>, demak, qarshilik 318 dan 159 Ω ga tushdi.',p:{f:100},f:['gen','am']},
 {t:'Endi kondensator o‘rniga <b>g‘altak</b>, 0,5 H. 50 Hz da tok 63,7 mA.',p:{e:'l1',f:50},f:['ga','am']},
 {t:'100 Hz da g‘altakda tok <b>31,8 mA</b> gacha kamaydi. Teskari manzara: chastota ortsa, g‘altakning qarshiligi ortadi.',p:{f:100},f:'am'},
 {t:'Yana bir farq: kondensatorda tok kuchlanishdan chorak davr <b>oldinda</b>, g‘altakda <b>orqada</b>.',mic:1,f:null},
 {t:'To‘rt element uchun X(f) grafiklarini <b>o‘zingiz tuzing</b>. Qaysi chastotada 10 µF va 0,5 H ning qarshiliklari teng?',mic:0,p:{e:'c1',f:20},f:null}],
 ish:'Kondensator va g‘altak uchun chastotani 20 dan 200 Hz gacha o‘zgartirib, tokni yozing. Hisob ustunidagi X ni grafikda kuzating.',
 hyp:{a:'chastota 2 marta ortsa',b:'kondensatorning qarshiligi',o:['2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'10 µF li kondensatorning 50 Hz dagi qarshiligini toping.',u:'Ω',a:1/(P2*5e-4),e:.03,s:'X = 1/(2πfC) ≈ 318 Ω.',h:'10 V ni o‘lchangan tokka bo‘ling.'},{t:'0,5 H li g‘altakning 150 Hz dagi qarshiligini toping.',u:'Ω',a:P2*75,e:.03,s:'X = 2πfL ≈ 471 Ω.',h:'50 Hz dagi qiymatni 3 ga ko‘paytiring.'},{t:'Qaysi chastotada 10 µF va 0,5 H ning qarshiliklari teng bo‘ladi?',u:'Hz',a:1/(P2*Math.sqrt(5e-6)),e:.04,s:'f = 1/(2π√(LC)) ≈ 71 Hz.',h:'Ikki grafikning kesishgan nuqtasini toping.'}],
 xul:'10 µF li kondensatorda chastota 50 dan 100 Hz ga ortganda tok 31,4 dan 62,8 mA ga ko‘tarildi: X_C chastotaga teskari proporsional. 0,5 H li g‘altakda aksincha, tok 63,7 dan 31,8 mA ga tushdi: X_L chastotaga proporsional. Qarshiliklar 71 Hz atrofida teng.',
 lim:'G‘altak simining qarshiligi va kondensatordagi isrof hisobga olinmagan. Haqiqiy 0,5 H li g‘altakda o‘nlab om sim qarshiligi bor, past chastotada u sezilarli bo‘ladi.',
 shot:{p:{f:50}},test:[[{e:'c1',f:50},'I',31.416],[{e:'l1',f:50},'I',63.662],[{e:'c2',f:200},'X',39.789],[{e:'l2',f:20},'X',125.66]]};
// ---------------- 4.5 ----------------
const Z5=p=>{const XL=P2*p.f*.3,XC=1/(P2*p.f*2e-5),Z=Math.hypot(p.R,XL-XC),I=10/Z;return{I:I*1000,UR:I*p.R,UL:I*XL,UC:I*XC,Z,XL,XC}};
LABS['4-5']={t:'Kuchlanishlar nega oddiy qo‘shilmaydi',maq:'Ketma-ket ulangan rezistor, g‘altak va kondensatordagi kuchlanishlarni o‘lchab, yig‘indisini manba kuchlanishi bilan solishtiramiz.',
 sav:'Uchta elementdagi kuchlanishlar yig‘indisi manbanikidan katta bo‘lishi mumkinmi?',
 eq:[['gen','funcgen',-4.3,-.4,12],['rr','res',-1.9,.7],['ga','ind',.3,.7],['cp','cap',2.5,.7],['vr','dmm',-1.9,-1.2],['vl','dmm',.3,-1.2],['vc','dmm',2.5,-1.2],['am','dmm',4.4,-.5,-14]],
 w:[['gen.T1','rr.T1','r',{f:.2}],['rr.T2','ga.T1','y',{f:.1}],['ga.T2','cp.T1','y',{f:.1}],['cp.T2','am.T1','y',{f:.4}],['am.T2','gen.T2','b',{f:1.3}],...['rr.vr','ga.vl','cp.vc'].flatMap(k=>{const [a,b]=k.split('.');return[[a+'.T1',b+'.T1','r',{air:1,up:.25,z:0}],[a+'.T2',b+'.T2','b',{air:1,up:.25,z:0}]]})],
 cam:[.1,3.7,9.5,.1,.85,-.1],nm:{gen:'Manba (10 V)',rr:'Rezistor',ga:'G‘altak 0,3 H',cp:'Kondensator 20 µF',vr:'Voltmetr U_R',vl:'Voltmetr U_L',vc:'Voltmetr U_C',am:'Milliampermetr'},eye:['vr','vl','vc','am'],place:'vr',
 p:{f:{t:'Chastota',u:'Hz',a:20,b:150,s:5,v:50},R:{t:'Rezistor',u:'Ω',a:50,b:200,s:10,v:100}},
 f:p=>Z5(p),rd:{UR:['U_R','V',2],UL:['U_L','V',2],UC:['U_C','V',2],I:['Tok','mA',1]},nz:{UR:.004,UL:.004,UC:.004},rec:['UR','UL','UC'],calc:[['oddiy yig‘indi','V',r=>r.UR+r.UL+r.UC,'s'],['√(U_R²+(U_L−U_C)²)','V',r=>Math.hypot(r.UR,r.UL-r.UC),'v']],g:['f','UR'],ind:'f',min:6,th:(f,p)=>Z5({...p,f}).UR,
 v:['chastota f yoki qarshilik R','U_R, U_L, U_C','manba kuchlanishi 10 V, L = 0,3 H, C = 20 µF'],
 up(V,p,r){const o=r.on,n=v=>o?NF(v):'0,00';V.lcd('gen',[['f',o?NF(p.f,0):'--','Hz'],['U',o?'10,0':'0,0','V']],'b');V.lcd('vr',[['AC',n(r.UR),'V']],'g');V.lcd('vl',[['AC',n(r.UL),'V']],'g');V.lcd('vc',[['AC',n(r.UC),'V']],'g');V.lcd('am',[['AC',o?NF(r.I,1):'0,0','mA']],'g')},
 mt:'kuchlanishlar vektor kabi qo‘shiladi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const k=11,X=230,Y=185;MIC.arr(x,X,Y,X+r.UR*k,Y,'#8dffb0',6);MIC.tx(x,'U_R '+NF(r.UR,1),X+r.UR*k/2,Y+20,'#8dffb0',18);MIC.arr(x,X,Y,X,Math.max(14,Y-r.UL*k),'#59c7ff',6);MIC.tx(x,'U_L '+NF(r.UL,1),X-55,Math.max(30,Y-r.UL*k/2),'#59c7ff',18);MIC.arr(x,X,Y,X,Math.min(345,Y+r.UC*k),'#ff8a7a',6);MIC.tx(x,'U_C '+NF(r.UC,1),X-55,Math.min(330,Y+r.UC*k/2+16),'#ff8a7a',18);const d=(r.UL-r.UC)*k;MIC.line(x,[[X+r.UR*k,Y],[X+r.UR*k,Y-d]],'#d5dbe2',3,[7,6]);MIC.arr(x,X,Y,X+r.UR*k,Y-d,'#ffd24a',7);MIC.tx(x,'U = 10 V',X+r.UR*k+70,Y-d,'#ffd24a',20);MIC.cap(x,w,h,`φ = ${NF(Math.atan2(r.UL-r.UC,r.UR)*180/Math.PI,0)}°: ${r.UL>r.UC?'tok kuchlanishdan orqada':'tok kuchlanishdan oldinda'}`)},
 demo:[{t:'Rezistor, g‘altak va kondensator <b>ketma-ket</b> ulangan. Har biriga alohida voltmetr. Manba 10 V beradi.',p:{f:50,R:100},on:false,f:['rr','ga','cp']},
 {t:'50 Hz. Rezistorda 8,39 V, g‘altakda 7,91 V, kondensatorda 13,35 V. Kondensatorda manbadagidan <b>ko‘p</b>!',on:true,f:['vr','vl','vc']},
 {t:'Oddiy yig‘indi <b>29,6 V</b>. Manba esa bor-yo‘g‘i 10 V beryapti. Xato qayerda?',f:['vr','vl','vc']},
 {t:'Kuchlanishlar har xil paytda cho‘qqiga chiqadi. G‘altak va kondensatorniki doim <b>qarama-qarshi</b>, ularni ayiramiz. Natija rezistornikiga tik qo‘shiladi: 10 V.',mic:1,f:null},
 {t:'Chastotani 65 Hz ga oshirdik. U<sub>L</sub> va U<sub>C</sub> tenglashdi, rezistorda esa deyarli butun <b>10 V</b>.',mic:0,p:{f:65},f:['vr','vl','vc']},
 {t:'100 Hz da g‘altak ustun keldi. Endi tok kuchlanishdan orqada qoladi.',p:{f:100},mic:1,f:null},
 {t:'Har o‘lchovda ikki hisob ustunini solishtiring: oddiy yig‘indi va <b>vektor yig‘indi</b>.',mic:0,p:{f:30},f:null}],
 ish:'R = 100 Ω da chastotani 20 dan 150 Hz gacha o‘zgartirib, uch kuchlanishni yozing. Vektor yig‘indi har doim 10 V chiqadimi?',
 hyp:{a:'uch elementdagi kuchlanishlarni oddiy qo‘shsak',b:'natija',o:['doim 10 V chiqadi','10 V dan katta chiqadi','10 V dan kichik chiqadi']},
 q:[{t:'f = 50 Hz, R = 100 Ω da to‘la qarshilik Z qancha?',u:'Ω',a:Z5({f:50,R:100}).Z,e:.03,s:'Z = √(100² + (94,2 − 159,2)²).',h:'Z = 10 V : I.'},{t:'f = 100 Hz da tok kuchini toping (R = 100 Ω).',u:'mA',a:Z5({f:100,R:100}).I,e:.03,s:'I = U/Z.',h:'X_L = 188,5 Ω, X_C = 79,6 Ω.'},{t:'U_L = U_C bo‘ladigan chastotani toping.',u:'Hz',a:1/(P2*Math.sqrt(6e-6)),e:.04,s:'f₀ = 1/(2π√(LC)).',h:'LC = 0,3 · 20 · 10⁻⁶.'}],
 xul:'50 Hz da kuchlanishlar 8,39; 7,91 va 13,35 V bo‘lib, oddiy yig‘indisi 29,6 V chiqdi. Vektor yig‘indi √(U_R² + (U_L − U_C)²) esa har safar 10 V ga teng bo‘ldi. Sababi: g‘altak va kondensatordagi kuchlanishlar qarama-qarshi fazada, rezistordagidan chorak davr farq qiladi.',
 lim:'G‘altakning aktiv qarshiligi nol, voltmetrlar ideal deb olingan. Haqiqiy g‘altakda U_L va U_R vektorlari orasidagi burchak 90° dan biroz kichik bo‘ladi.',
 shot:{p:{f:50}},test:[[{f:50,R:100},'UR',8.3838],[{f:50,R:100},'UC',13.343],[{f:65,R:100},'UR',9.9998],[{f:100,R:100},'Z',147.86]]};
// ---------------- 4.6 ----------------
const ST=[[612,.8,'1-stansiya'],[900,1,'2-stansiya'],[1251,.6,'3-stansiya']],NU=C=>1/(P2*Math.sqrt(2e-4*C*1e-12))/1000;
const SG=p=>{const n=NU(p.C);return ST.reduce((a,[f,k])=>a+k*100/Math.sqrt(1+(p.Q*(n/f-f/n))**2)**2,0)};
LABS['4-6']={t:'Radioni sozlash',maq:'O‘zgaruvchan sig‘imli kondensatorni burab, kontur chastotasini stansiya chastotasiga tenglashtiramiz.',
 sav:'Havoda bir vaqtda o‘nlab stansiya signali bor. Radio ulardan bittasini qanday ajratadi?',
 eq:[['rad','radio',2.2,-.7,-10],['cp','capv',-1.8,.4,0,0,1.2],['ga','ind',-.2,.4],['osc','scope',-4,-.9,12]],
 w:[['cp.T2','ga.T1','y',{f:.1}],['ga.T2','rad.T2','b',{air:1,up:.2,z:.3}],['cp.T1','osc.T1','y',{f:.6}],['ga.T2','osc.T3','b',{f:1.2}],['cp.T1','ga.T2','r',{f:.9}]],
 cam:[-.75,3.3,9.6,-.75,1.05,-.1],nm:{rad:'Radiopriyomnik',cp:'O‘zgaruvchan kondensator',ga:'G‘altak 200 µH',osc:'Ossillograf'},eye:['rad','osc'],place:'cp',
 p:{C:{t:'Kondensator sig‘imi',u:'pF',a:60,b:400,s:2,v:240},Q:{t:'Kontur sifati (asllik) Q',u:'',a:10,b:60,s:10,v:40}},
 f:p=>({S:SG(p),nu:NU(p.C)}),rd:{nu:['Kontur chastotasi','kHz',0],S:['Signal kuchi','%',1]},nz:{S:.006},rec:['nu','S'],calc:[['1/√C','pF⁻¹ᐟ²',r=>1/Math.sqrt(r.C),'k']],g:['C','S'],ind:'C',min:8,th:(C,p)=>SG({...p,C}),
 v:['sig‘im C va asllik Q','signal kuchi S','g‘altak (200 µH), stansiyalar chastotasi'],
 up(V,p,r){const g=V.part('cp','rot');if(g)g.rotation.z=Math.PI*(1-(p.C-60)/340);const n=r.nu,o=r.on,s=ST.find(([f])=>Math.abs(n/f-1)<.012);V.lcd('rad',[['ν',o?NF(n,0):'----','kHz'],['',o?(s?s[2]:'shovqin'):'','']],s?'g':'y');const A=r.S/100;V.scope('osc',{tr:[['#ffd84a',u=>o?A*2.8*(.72+.28*Math.sin(P2*u*.23))*Math.sin(P2*u*2.2)+.05*Math.sin(u*41):0]],tx:[['#ffd84a','S = '+NF(o?r.S:0,1)+' %'],['#e8f1ff','ν₀ = '+NF(n,0)+' kHz']]})},
 mt:'kontur faqat o‘z chastotasidagi turtkilarga kuchli javob beradi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const X=f=>40+(f-500)/(1500-500)*560,Y=290;MIC.line(x,[[40,Y],[600,Y]],'#38506f',2);const P=[];for(let i=0;i<=280;i++){const f=500+i*3.57;P.push([X(f),Y-210/(1+(p.Q*(r.nu/f-f/r.nu))**2)])}MIC.line(x,P,'#ffd84a',4);ST.forEach(([f,k,n])=>{const g=1/(1+(p.Q*(r.nu/f-f/r.nu))**2);MIC.line(x,[[X(f),Y],[X(f),Y-k*150]],'#4fa3e055',10);MIC.line(x,[[X(f),Y],[X(f),Y-k*150*g]],'#59c7ff',10);MIC.tx(x,f+' kHz',X(f),Y+18,'#a9c4e0',16)});MIC.cap(x,w,h,`Kontur ${NF(r.nu,0)} kHz ga sozlangan. Sariq egri chiziq: uning sezgirligi`)},
 demo:[{t:'Antennaga kelgan hamma stansiya signali <b>tebranish konturiga</b> tushadi: g‘altak va plastinalari aylanadigan kondensator.',p:{C:240,Q:40},on:true,f:['cp','ga']},
 {t:'Hozir kontur 726 kHz ga sozlangan. Bu chastotada stansiya yo‘q, faqat <b>shovqin</b>.',f:['rad','osc']},
 {t:'Dastani burib, sig‘imni 156 pF ga kamaytirdik. Kontur chastotasi 901 kHz bo‘ldi va <b>2-stansiya</b> baralla eshitildi.',p:{C:156},f:['cp','rad']},
 {t:'Kontur o‘z chastotasiga teng turtkilarni yig‘adi, boshqalariga deyarli javob bermaydi. Bu <b>rezonans</b>.',mic:1,f:null},
 {t:'Asllikni 10 ga tushirdik, ya’ni konturga qarshilik qo‘shdik. Egri chiziq kengaydi, stansiyalar <b>aralasha boshladi</b>.',p:{Q:10},mic:1,f:null},
 {t:'80 pF atrofida uchinchi, 338 pF atrofida birinchi stansiya bor. Ularni <b>o‘zingiz toping</b> va chastotasini yozing.',mic:0,p:{Q:40,C:300},f:null}],
 ish:'Q = 40 da sig‘imni 60 dan 400 pF gacha o‘zgartirib, uchta stansiyani toping. Har birining yaqinida kamida ikki nuqta oling. Keyin Q = 10 da takrorlang.',
 hyp:{a:'sig‘im kamaytirilsa',b:'kontur sozlangan chastota',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'900 kHz li stansiya uchun qancha sig‘im kerak (L = 200 µH)?',u:'pF',a:1/(P2*9e5)**2/2e-4*1e12,e:.03,s:'C = 1/(4π²ν²L) ≈ 156 pF.',h:'Signal eng kuchli bo‘lgan C ga qarang.'},{t:'Eng katta sig‘im 400 pF da kontur chastotasi qancha?',u:'kHz',a:NU(400),e:.03,s:'ν = 1/(2π√(LC)).',h:'C ni 400 pF qilib o‘qing.'},{t:'1-stansiyaning chastotasini toping.',u:'kHz',a:612,e:.02,s:'Signal C ≈ 338 pF da eng katta.',h:'330–345 pF oralig‘ini 2 pF qadam bilan tekshiring.'}],
 xul:'Signal faqat uchta tor oraliqda kuchaydi: C ≈ 81, 156 va 338 pF. Ular 1251, 900 va 612 kHz chastotalarga to‘g‘ri keladi. Sig‘im kamayganda kontur chastotasi ortdi. Asllik katta bo‘lsa, cho‘qqi tor va stansiyalar yaxshi ajraladi.',
 lim:'Stansiyalar va ularning kuchi o‘quv maqsadida tanlangan. Signal rezonans egri chizig‘ining kvadrati (quvvat) bo‘yicha hisoblangan. Haqiqiy radiolarda kuchaytirgich va qo‘shimcha filtrlar ham bor.',
 shot:{p:{C:156}},test:[[{C:156,Q:40},'nu',901.03],[{C:400,Q:40},'nu',562.7],[{C:156,Q:40},'S',SG({C:156,Q:40})]]};
// ---------------- 4.7 ----------------
const CX={a:1,x:.47},I7=p=>{const L=.1,C=CX[p.c]*1e-6,w=P2*p.f;return 5/Math.hypot(p.R,w*L-1/(w*C))*1000};
LABS['4-7']={t:'Laboratoriya ishi: rezonans egri chizig‘i',maq:'Ketma-ket konturda tok kuchini chastotaga qarab o‘lchaymiz, rezonans chastotasini topamiz va noma’lum sig‘imni aniqlaymiz.',
 sav:'Rezonans chastotasini bilsak, qutidagi noma’lum kondensator sig‘imini topa olamizmi?',
 eq:[['gen','funcgen',-3.9,-.9,12],['rr','rezb',-1.3,.5],['ga','ind',.55,.5],['cp','cap',2.1,.5],['am','dmm',.3,-1.3],['osc','scope',3.8,-1.3,-14]],
 w:[['gen.T1','rr.T1','r',{f:.3}],['rr.T2','ga.T1','y',{f:.1}],['ga.T2','cp.T1','y',{f:.1}],['cp.T2','am.T2','y',{air:1,up:.3,z:.2}],['am.T1','gen.T2','b',{f:1.2}],['cp.T2','osc.T1','y',{f:.6}]],
 cam:[.2,3.7,10,.2,.85,-.2],nm:{gen:'Tovush generatori (5 V)',rr:'Reostat',ga:'G‘altak 0,1 H',cp:'Kondensator',am:'Milliampermetr (AC)',osc:'Ossillograf'},eye:['gen','am','osc'],place:'am',
 p:{c:{t:'Kondensator',o:[['1 µF (yozuvi bor)','a'],['Noma’lum X','x']],v:'a'},f:{t:'Chastota',u:'Hz',a:200,b:1200,s:10,v:300},R:{t:'Kontur qarshiligi',u:'Ω',a:20,b:120,s:20,v:40}},
 f:p=>({I:I7(p)}),rd:{I:['Tok kuchi','mA',1]},nz:{I:.004},rec:['I'],calc:[['Z = U/I','Ω',r=>5000/r.I,'z']],g:['f','I'],ser:'c',ind:'f',min:8,th:(f,p)=>I7({...p,f}),
 v:['chastota f','tok kuchi I','manba kuchlanishi 5 V, g‘altak, qarshilik'],
 up(V,p,r){const o=r.on,a=V.part('rr','arm');if(a)a.position.x=-.6+p.R/120*1.2;V.lcd('gen',[['f',o?NF(p.f,0):'--','Hz'],['U',o?'5,0':'0,0','V']],'b');V.lcd('am',[['AC',o?NF(r.I,1):'0,0','mA']],'g');const w=P2*p.f,ph=Math.atan2(w*.1-1/(w*CX[p.c]*1e-6),p.R),A=r.I/100;V.scope('osc',{tr:o?[['#59c7ff',u=>1.8*Math.sin(P2*u*p.f/2000)],['#ffd84a',u=>A*Math.sin(P2*u*p.f/2000-ph)]]:[['#ffd84a',u=>0]],tx:[['#59c7ff','u'],['#ffd84a','i'],['#e8f1ff','φ = '+NF(ph*180/Math.PI,0)+'°, 0,5 ms/kat']]})},
 mt:'rezonansda g‘altak va kondensator bir-birini to‘liq qoplaydi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const X=f=>50+(f-200)/1000*540,Y=300;MIC.line(x,[[50,Y],[600,Y]],'#38506f',2);for(const [R,c] of[[40,'#38506f'],[p.R,'#ffd84a']]){const P=[];for(let i=0;i<=250;i++){const f=200+i*4;P.push([X(f),Y-I7({...p,f,R})*1.0*Math.min(1,260/250)])}MIC.line(x,P,c,R===p.R?4:2)}MIC.dot(x,X(p.f),Y-r.I*1.0,10,'#fff');MIC.tx(x,'I',34,60,'#ffd84a',22);MIC.tx(x,'f',610,Y,'#a9c4e0',22);MIC.cap(x,w,h,`f = ${p.f} Hz, I = ${NF(r.I,1)} mA`)},
 demo:[{t:'Bu ish <b>to‘liq mustaqil</b> bajariladi, men faqat yo‘lni ko‘rsataman. Zanjir: generator, reostat, g‘altak, kondensator, milliampermetr.',p:{c:'a',f:300,R:40},on:false,f:['rr','ga','cp']},
 {t:'300 Hz da tok 15 mA atrofida. Kuchlanish doim 5 V ligiga e’tibor bering.',on:true,f:['gen','am']},
 {t:'Chastotani oshirsak, tok ortadi. 500 Hz da <b>124,3 mA</b>.',p:{f:500},f:'am'},
 {t:'600 Hz da yana kamaydi: 42 mA atrofida. Demak, <b>cho‘qqi</b> 500 Hz yaqinida. U yerda qadamni 10 Hz ga kichraytirish kerak.',p:{f:600},f:'am'},
 {t:'Rezonansda ekrandagi ikki chiziq <b>bir fazada</b>: tok kuchlanish bilan birga cho‘qqiga chiqadi.',p:{f:500},f:'osc'},
 {t:'Endi navbat sizga. Avval 1 µF bilan f₀ ni toping, keyin <b>noma’lum kondensator</b> sig‘imini hisoblang.',p:{c:'a',f:200},f:null}],
 ish:'1) 1 µF bilan I(f) grafigini tuzing: cho‘qqi yaqinida 10 Hz qadam. 2) Qarshilikni 120 Ω qilib, uch nuqtani takrorlang. 3) Noma’lum kondensator uchun f₀ ni toping.',
 hyp:{a:'konturning qarshiligi oshirilsa',b:'rezonans chastotasi',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'L = 0,1 H, C = 1 µF uchun rezonans chastotasini hisoblang.',u:'Hz',a:1/T2,e:.02,s:'f₀ = 1/(2π√(LC)) ≈ 503 Hz.',h:'O‘lchangan cho‘qqi bilan solishtiring.'},{t:'Noma’lum kondensatorning sig‘imini toping.',u:'µF',a:.47,e:.05,s:'f₀ ≈ 734 Hz, C = 1/(4π²f₀²L).',h:'X kondensator bilan tok eng katta bo‘lgan chastotani toping.'},{t:'R = 40 Ω da rezonansdagi eng katta tok qancha?',u:'mA',a:125,e:.03,s:'I = U/R = 5/40.',h:'Rezonansda Z = R.'}],
 xul:'1 µF li konturda tok 503 Hz yaqinida eng katta, 125 mA bo‘ldi. Bu Tomson formulasiga mos. Qarshilik oshirilganda cho‘qqi pasaydi va kengaydi, lekin joyi o‘zgarmadi. Noma’lum kondensator bilan cho‘qqi 734 Hz ga siljidi, bundan C ≈ 0,47 µF.',
 lim:'Generator kuchlanishi chastota va tokka bog‘liq emas, g‘altakning o‘z qarshiligi reostat ko‘rsatkichiga qo‘shilgan deb olingan. Chastota qadami 10 Hz, shuning uchun f₀ ning xatoligi kamida ±5 Hz.',
 shot:{p:{f:500}},test:[[{c:'a',f:500,R:40},'I',124.61],[{c:'a',f:200,R:40},'I',7.4570],[{c:'x',f:730,R:20},'I',I7({c:'x',f:730,R:20})]]};
// ---------------- 4.8 ----------------
const W8=p=>{const U=24;if(p.y==='ch')return{I:1.2,P:28.8};const R=20,X=P2*50*.1,z=R*R+X*X,g=R/z,b=X/z-P2*50*p.C*1e-6;return{I:U*Math.hypot(g,b),P:U*U*g}};
LABS['4-8']={t:'Quvvat koeffitsiyenti',maq:'Isitgich va dvigatelning tokini va haqiqiy quvvatini o‘lchab, kondensator yordamida simdagi ortiqcha tokni kamaytiramiz.',
 sav:'Dvigatel UI hisobidan kamroq quvvat oladi. Ortiqcha tok nima qilyapti va uni yo‘qotsa bo‘ladimi?',
 eq:[['psu','psu',-4.4,-1.1,12],['wat','timer',-2,-1.1,4],['am','dmm',.1,-1,0],['mot','motor',2.1,-.5,0,0,.9],['cp','cap',2.1,1.2,0,0,.95],['isi','hotplate',2.1,-.4,0,0,.8]],
 w:p=>[['psu.T1','wat.T1','r',{f:.5}],['wat.T2','am.T1','y',{f:.3}],...(p.y==='mot'?[['am.T2','mot.T1','y',{f:.6}],['mot.T2','psu.T2','b',{f:1.4}],...(p.C?[['mot.T1','cp.T1','r',{f:.1}],['mot.T2','cp.T2','b',{f:.1}]]:[])]:[])],
 cam:[-.6,3.7,9.2,-.6,.9,-.1],nm:{psu:'O‘zgaruvchan tok manbai (24 V, 50 Hz)',wat:'Vattmetr',am:'Ampermetr (AC)',mot:'Dvigatel',cp:'Kondensatorlar batareyasi',isi:'Isitgich'},eye:['psu','wat','am'],place:'wat',
 p:{y:{t:'Iste’molchi',o:[['Isitgich','ch'],['Dvigatel','mot']],v:'mot'},C:{t:'Parallel kondensator',u:'µF',a:0,b:120,s:5,v:0}},
 f:p=>({...W8(p)}),rd:{I:['Tok kuchi','A',3],P:['Haqiqiy quvvat','W',2]},nz:{I:.004,P:.004},rec:['I','P'],calc:[['S = UI','V·A',r=>24*r.I,'S'],['cos φ = P/S','',r=>r.P/24/r.I,'c']],g:['C','I'],ser:'y',ind:'C',min:6,th:(C,p)=>W8({...p,C}).I,
 v:['kondensator sig‘imi C, iste’molchi turi','tok I va quvvat P','kuchlanish 24 V, chastota 50 Hz'],
 up(V,p,r){const m=p.y==='mot',o=r.on;V.o.mot.visible=m;V.o.isi.visible=!m;V.o.cp.visible=m&&p.C>0||!!V.nw;V.color('isi','ringm',o&&!m?0xff6a2a:0xd98a3a,{e:0xff3a08,i:o&&!m?1:0});V.lcd('isi',[['',o&&!m?'29':'--','W']],'r');V.lcd('psu',[['U',o?'24,0':'0,0','V'],['f','50','Hz']],'b');V.lcd('wat',[['P',o?NF(r.P):'0,00','W']],'r');V.lcd('am',[['AC',o?NF(r.I,3):'0,000','A']],'g')},
 spin(V,p,r,dt){if(p.y!=='mot')return;V.f8=(V.f8||0)+dt*9;const o=V.part('mot','rot'),s=V.part('mot','strel');if(o)o.rotation.z=V.f8;if(s)s.rotation.z=V.f8},
 mt:'quvvatning bir qismi manbaga qaytib turadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const c=Math.min(1,r.P/24/r.I),X=X0=>X0;let ph=Math.acos(c);const b=.02265-P2*50*p.C*1e-6;if(p.y==='mot'&&b<0)ph=-ph;const Y=190,k=r.I*62,U=[],I=[],P=[];for(let i=0;i<=240;i++){const a=i/240*4*Math.PI-t*1.2;U.push([40+i*2.33,Y-60*Math.sin(a)]);I.push([40+i*2.33,Y-k*Math.sin(a-ph)]);P.push([40+i*2.33,Y-Math.sin(a)*Math.sin(a-ph)*r.I*110])}x.fillStyle='#8dffb044';x.beginPath();x.moveTo(40,Y);P.forEach(q=>x.lineTo(q[0],Math.min(Y,q[1])));x.lineTo(599,Y);x.fill();x.fillStyle='#ff5a4a88';x.beginPath();x.moveTo(40,Y);P.forEach(q=>x.lineTo(q[0],Math.max(Y,q[1])));x.lineTo(599,Y);x.fill();MIC.line(x,[[40,Y],[600,Y]],'#38506f',2);MIC.line(x,U,'#59c7ff',3);MIC.line(x,I,'#ffd24a',3);MIC.tx(x,'u',614,Y-30,'#59c7ff',20);MIC.tx(x,'i',614,Y+30,'#ffd24a',20);MIC.cap(x,w,h,`cos φ = ${NF(c)}. ${c>.99?'Hamma energiya sarflanadi':'Qizil soha: manbaga qaytayotgan energiya'}`)},
 demo:[{t:'Manba 24 V o‘zgaruvchan kuchlanish beradi. <b>Vattmetr</b> haqiqiy quvvatni, ampermetr tokni o‘lchaydi.',p:{y:'ch',C:0},on:false,f:['wat','am']},
 {t:'Isitgich: 1,2 A va 28,8 W. UI ko‘paytmasi ham <b>28,8</b>. Hammasi mos.',on:true,f:['wat','am','isi']},
 {t:'Dvigatel: tok 0,644 A, demak, UI = 15,5. Vattmetr esa <b>8,31 W</b> ko‘rsatyapti!',p:{y:'mot'},f:['wat','am','mot']},
 {t:'G‘altakda tok kuchlanishdan orqada. Davrning bir qismida energiya <b>manbaga qaytadi</b> (qizil soha). cos φ = 0,54.',mic:1,f:null},
 {t:'Parallel 70 µF kondensator uladik. Dvigatel quvvati o‘zgarmadi, simdagi tok esa <b>0,346 A</b> gacha kamaydi.',mic:0,p:{C:70},f:['cp','am','wat']},
 {t:'Sig‘imni haddan oshirsak, tok <b>yana ortadi</b>: endi kondensator ustun. Eng yaxshi C ni o‘zingiz toping.',p:{C:120},f:'am'},
 {t:'C ni 0 dan boshlab o‘zgartirib, tok <b>eng kichik</b> bo‘lgan nuqtani aniqlang.',p:{C:0},f:null}],
 ish:'Dvigatelga parallel sig‘imni 0 dan 120 µF gacha oshirib, tok va quvvatni yozing. I(C) grafigining eng past nuqtasini toping.',
 hyp:{a:'dvigatelga parallel mos kondensator ulansa',b:'manbadan keladigan tok',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'Dvigatelning kondensatorsiz quvvat koeffitsiyenti qancha?',u:'',a:20/Math.hypot(20,P2*5),e:.03,s:'cos φ = R/Z = 20/37,2.',h:'P ni UI ga bo‘ling.'},{t:'Qaysi sig‘imda tok eng kichik bo‘ladi?',u:'µF',a:72.1,e:.06,s:'C = X_L/(ωZ²) ≈ 72 µF.',h:'Eng kichik tok 70–75 µF oralig‘ida.'},{t:'Tok 0,644 dan 0,346 A ga kamaysa, simdagi issiqlik isrofi necha marta kamayadi?',u:'marta',a:(.6444/.3463)**2,e:.04,s:'Isrof tok kvadratiga proporsional.',h:'(I₁/I₂)² ni hisoblang.'}],
 xul:'Isitgichda P = UI bo‘ldi. Dvigatelda UI = 15,5 V·A, quvvat esa 8,31 W: cos φ = 0,54. 72 µF atrofidagi parallel kondensator bilan quvvat o‘zgarmay, tok 0,644 dan 0,346 A gacha kamaydi va cos φ 1 ga yaqinlashdi. Simdagi isrof taxminan 3,5 marta kamayadi.',
 lim:'Dvigatel R = 20 Ω va L = 0,1 H ketma-ket zanjir bilan almashtirilgan. Haqiqiy dvigatelda bu qiymatlar yuklamaga bog‘liq. Xavfsizlik uchun 220 V o‘rniga 24 V olingan.',
 shot:{p:{C:70}},test:[[{y:'mot',C:0},'I',.64446],[{y:'mot',C:0},'P',8.3066],[{y:'ch',C:0},'P',28.8],[{y:'mot',C:70},'I',W8({y:'mot',C:70}).I]]};
// ---------------- 4.9 ----------------
const R9=p=>{const k=p.N/500,R=p.y==='s'?Infinity:p.y==='l'?12:24,r=.02+.35*k*k,U=12*k,I2=U/(R+r)||0,U2=U-I2*r,I0=.04;return{U2,I2:R===Infinity?0:I2,I1:(R===Infinity?0:I2*k)+I0*.35+(R===Infinity?I0*.65:0),P2:U2*(R===Infinity?0:I2)}};
LABS['4-9']={t:'Transformator',maq:'Birinchi g‘altakka 12 V o‘zgaruvchan kuchlanish berib, ikkinchi g‘altak o‘ramlarini almashtiramiz va kuchlanishini o‘lchaymiz.',
 sav:'Ikki g‘altak bir-biriga ulanmagan. Ikkinchisidagi kuchlanish nimaga bog‘liq va energiya tekinga ko‘payadimi?',
 eq:[['psu','psu',-4.3,-1.1,12],['a1','dmm',-2.2,-1.1,4],['tr','trafo',-.1,-.3],['a2','dmm',2.1,-1.1,-6],['v2','dmm',3.9,-.9,-14],['la','lamp',2.1,1]],
 w:p=>[['psu.T1','a1.T1','r',{f:.6}],['a1.T2','tr.T1','y',{f:.3}],['tr.T2','psu.T2','b',{f:1.2}],['tr.T3','v2.T1','r',{f:1.3}],['tr.T4','v2.T2','b',{f:1}],...(p.y==='s'?[]:[['tr.T3','a2.T1','y',{f:.2}],['a2.T2','la.T1','y',{air:1,up:.2,z:.2}],['la.T2','tr.T4','b',{f:.3}]])],
 cam:[-.1,3.7,9.5,-.1,.95,-.1],nm:{psu:'O‘zgaruvchan tok manbai (12 V)',a1:'1-ampermetr',tr:'Yig‘ma transformator',a2:'2-ampermetr',v2:'2-voltmetr',la:'Lampa'},eye:['psu','a1','a2','v2'],place:'v2',
 p:{N:{t:'Ikkinchi g‘altak o‘ramlari (N₁ = 500)',u:'',a:100,b:1000,s:50,v:250},y:{t:'Yuklama',o:[['Uzilgan (salt)','s'],['Lampa 12 Ω','l'],['Lampa 24 Ω','d']],v:'s'}},
 f:p=>R9(p),rd:{U2:['Ikkinchi kuchlanish U₂','V',2],I1:['Birinchi tok I₁','A',3],I2:['Ikkinchi tok I₂','A',3]},nz:{U2:.004,I1:.004,I2:.004},rec:['U2','I1','I2'],calc:[['N₂/N₁','',r=>r.N/500,'k'],['U₂/U₁','',r=>r.U2/12,'u'],['FIK','%',r=>r.I2?100*r.U2*r.I2/12/r.I1:0,'h']],g:['N','U2'],ser:'y',ind:'N',min:6,th:(N,p)=>R9({...p,N}).U2,
 v:['ikkinchi g‘altak o‘ramlari N₂ va yuklama','U₂, I₁, I₂','birinchi g‘altak (500 o‘ram), U₁ = 12 V, 50 Hz'],
 up(V,p,r){const o=r.on,n=(v,d=2)=>o?NF(v,d):NF(0,d);V.o.la.visible=p.y!=='s'||!!V.nw;spir(V,'la',o&&p.y!=='s'?Math.min(1.2,r.P2/20):0);V.lcd('psu',[['U₁',o?'12,0':'0,0','V'],['f','50','Hz']],'b');V.lcd('a1',[['AC',n(r.I1,3),'A']],'g');V.lcd('a2',[['AC',n(r.I2,3),'A']],'g');V.lcd('v2',[['AC',n(r.U2),'V']],'g')},
 mt:'o‘zakdagi umumiy oqim ikkala g‘altakdan o‘tadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const s=Math.sin(t*3);x.strokeStyle='#59636f';x.lineWidth=46;x.strokeRect(170,70,300,200);x.strokeStyle=`rgba(79,163,224,${.25+.75*Math.abs(s)})`;x.lineWidth=3+8*Math.abs(s);x.strokeRect(170,70,300,200);const n1=10,n2=Math.max(2,Math.round(p.N/50));for(let i=0;i<n1;i++)MIC.line(x,[[140,95+i*17],[200,95+i*17]],'#e58a4e',7);for(let i=0;i<n2;i++)MIC.line(x,[[440,95+(i+.5)*160/n2],[500,95+(i+.5)*160/n2]],'#ffd24a',Math.min(7,110/n2));MIC.arr(x,320-80*s,70,320+80*s,70,'#bfe0ff',5,'Φ');MIC.tx(x,'U₁ = 12 V',75,175,'#e58a4e',20);MIC.tx(x,'U₂ = '+NF(r.U2,1)+' V',570,175,'#ffd24a',20);MIC.cap(x,w,h,'Har bir o‘ramda bir xil EYuK: '+NF(12/500*1000,0)+' mV')},
 demo:[{t:'Temir o‘zakka ikki g‘altak kiygizilgan. Ular bir-biriga <b>ulanmagan</b>. Birinchisida 500 o‘ram.',p:{N:250,y:'s'},on:false,f:'tr'},
 {t:'Birinchi g‘altakka 12 V o‘zgaruvchan kuchlanish berdik. Ikkinchisida <b>6,00 V</b>: o‘ramlar ham, kuchlanish ham ikki marta kam.',on:true,f:['tr','v2']},
 {t:'Ikkinchi g‘altakni 1000 o‘ramligiga almashtirdik: <b>24,00 V</b>. Kuchlanish ikki marta ortdi.',p:{N:1000},f:'v2'},
 {t:'O‘zgaruvchan oqim o‘zak orqali ikkala g‘altakdan o‘tadi. Har bir o‘ramda <b>bir xil EYuK</b> hosil bo‘ladi, o‘ramlar esa uni qo‘shib boradi.',mic:1,f:null},
 {t:'Lampa uladik (500 o‘ram). U<sub>2</sub> biroz pasaydi, birinchi g‘altakda ham <b>tok paydo bo‘ldi</b>: energiya o‘sha yerdan kelyapti.',mic:0,p:{N:500,y:'l'},f:['la','a1','a2']},
 {t:'1000 o‘ramda lampa yorqinroq yondi, ammo birinchi tok ham deyarli ikki marta ortdi. Kuchlanish ortsa, energiya <b>tekinga ko‘paymaydi</b>.',p:{N:1000,y:'d'},f:['a1','a2','la']},
 {t:'U₂(N₂) bog‘lanishini va FIK ni <b>o‘zingiz tekshiring</b>.',p:{N:100,y:'s'},f:null}],
 ish:'Salt ishda N₂ ni 100 dan 1000 gacha o‘zgartirib, U₂ ni yozing. Keyin lampa ulab, toklarni ham yozing va FIK ni baholang.',
 hyp:{a:'ikkinchi g‘altak o‘ramlari 2 marta ko‘paysa',b:'undagi kuchlanish',o:['2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'N₂ = 750 bo‘lsa, salt ishda U₂ qancha?',u:'V',a:18,e:.02,s:'U₂ = 12 · 750/500.',h:'Kuchlanishlar nisbati o‘ramlar nisbatiga teng.'},{t:'Bitta o‘ramdagi EYuK necha millivolt?',u:'mV',a:24,e:.03,s:'12 V : 500.',h:'Birinchi g‘altakdan hisoblang.'},{t:'12 Ω li lampa, N₂ = 500: FIK necha foiz?',u:'%',a:(r=>100*r.U2*r.I2/12/r.I1)(R9({N:500,y:'l'})),e:.03,s:'FIK = U₂I₂/(U₁I₁).',h:'Jadvaldagi hisob ustuniga qarang.'}],
 xul:'Salt ishda U₂/U₁ har doim N₂/N₁ ga teng chiqdi: 250 o‘ramda 6 V, 1000 o‘ramda 24 V. Yuklama ulanganda U₂ bir necha foiz kamaydi, birinchi g‘altakdagi tok esa ortdi. FIK 90 foizdan yuqori: transformator kuchlanishni o‘zgartiradi, lekin quvvatni ko‘paytirmaydi.',
 lim:'Isroflar soddalashtirilgan: g‘altak simi qarshiligi va o‘zgarmas o‘zak isrofi. Salt tokning fazasi hisobga olinmagan. Sanoat transformatorlarida FIK 98–99 % ga yetadi.',
 shot:{p:{N:1000,y:'d'}},test:[[{N:250,y:'s'},'U2',6],[{N:1000,y:'s'},'U2',24],[{N:500,y:'l'},'U2',11.641],[{N:500,y:'s'},'I2',0]]};
})();
})();
(()=>{(()=>{
const P2=2*Math.PI;
const SW=p=>{const l=299.792/p.nu/10;return{l,S:100*Math.abs(Math.sin(P2*p.d/l))*Math.exp(-p.d/60)+1.2}}; // l: sm
LABS['5-1']={t:'Elektromagnit to‘lqin uzunligini o‘lchash',maq:'Santimetrli to‘lqinni metall plastinadan qaytarib, turg‘un to‘lqin hosil qilamiz va uning uzunligini chizg‘ich bilan o‘lchaymiz.',
 sav:'Ko‘rinmaydigan to‘lqinning uzunligi va tezligini oddiy chizg‘ich yordamida topsa bo‘ladimi?',
 eq:[['gen','funcgen',-4.2,-1.1,12],['shox','hornT',-2.9,.1],['pl','mplate',2.2,.1],['zo','hzond',.6,.1,90],['am','dmm',3.9,-.6,-14]],
 w:[['gen.T1','shox.T1','r',{air:1,up:.2,z:.4}],['zo.T1','am.T1','s',{f:1.2}]],
 cam:[-.1,3.2,9.4,-.1,1.05,-.1],nm:{gen:'Mikroto‘lqin generatori',shox:'Uzatuvchi antenna',pl:'Metall plastina',zo:'Maydon zondi',am:'Indikator'},eye:['gen','am'],place:'zo',
 p:{d:{t:'Zonddan plastinagacha masofa',u:'cm',a:0,b:10,s:.1,v:1},nu:{t:'Chastota',u:'GHz',a:6,b:12,s:.5,v:10}},
 f:p=>({S:SW(p).S,l:SW(p).l}),rd:{S:['Signal','birlik',1]},nz:{S:.006},rec:['S'],calc:[['T (davr)','ps',r=>1000/r.nu,'T']],g:['d','S'],ind:'d',min:10,th:(d,p)=>SW({...p,d}).S,
 v:['zond joyi d yoki chastota ν','indikator signali','generator quvvati, plastina joyi'],
 up(V,p,r,t){V.o.zo.position.x=2.18-p.d/10;V.wdirty=1;V.lcd('gen',[['ν',r.on?NF(p.nu,1):'----','GHz'],['P',r.on?'10':'0','mW']],'b');V.lcd('am',[['E',r.on?NF(r.S,1):'0,0','']],'g');const P=[],Q=[];if(r.on)for(let i=0;i<=160;i++){const d=(1-i/160)*43,s=Math.sin(P2*d/r.l);P.push([2.18-d/10,1.25+.24*s,.1]);Q.push([2.18-d/10,1.25-.24*s,.1])}V.ray('w1',P,.012,0xff5a4a,.8);V.ray('w2',Q,.012,0xff5a4a,.35)},
 mt:'borayotgan va qaytgan to‘lqin qo‘shilib, tugun va do‘ngliklar hosil qiladi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const l=r.l,X=d=>590-d/10*540,k=P2/l,W=P2*.35*t,A=[],B=[],C=[];for(let i=0;i<=220;i++){const d=i/22;A.push([X(d),80-34*Math.sin(k*d+W)]);B.push([X(d),80-34*Math.sin(k*d-W)]);C.push([X(d),220-34*(Math.sin(k*d+W)+Math.sin(k*d-W))])}MIC.line(x,A,'#59c7ff',3);MIC.line(x,B,'#ff8a7a',3);MIC.line(x,C,'#ffd84a',5);x.fillStyle='#c9ced4';x.fillRect(592,20,18,310);MIC.tx(x,'borayotgan',90,26,'#59c7ff',17);MIC.tx(x,'qaytgan',210,26,'#ff8a7a',17);MIC.tx(x,'yig‘indi',90,318,'#ffd84a',17);for(let n=0;n*l/2<=10;n++)MIC.dot(x,X(n*l/2),220,6,'#fff');MIC.line(x,[[X(p.d),150],[X(p.d),310]],'#8dffb0',3,[7,6]);MIC.cap(x,w,h,`Tugunlar orasi λ/2 = ${NF(l/2)} cm`)},
 demo:[{t:'Generator 10 GHz chastotali tok beradi. <b>Shoxli antenna</b> undan elektromagnit to‘lqin tarqatadi.',p:{d:3,nu:10},on:false,f:['gen','shox']},
 {t:'To‘lqin metall plastinaga urilib, <b>orqaga qaytadi</b>. Ikki qarama-qarshi to‘lqin qo‘shilib ketadi.',on:true,f:['pl','shox']},
 {t:'Zond 3,0 cm da: signal 1 ga yaqin, deyarli yo‘q. Bu <b>tugun</b>.',p:{d:3},f:['zo','am']},
 {t:'0,7 cm naroqda, 3,7 cm da esa signal eng katta: <b>do‘nglik</b>. To‘lqin o‘z joyida «turibdi».',p:{d:3.7},f:['zo','am']},
 {t:'Ikki qo‘shni tugun orasi <b>yarim to‘lqin uzunligi</b>.',mic:1,f:null},
 {t:'Demak, λ = 2 · 1,5 = 3,0 cm. Tezligi esa v = λν = 0,030 · 10¹⁰ = <b>3 · 10⁸ m/s</b>. Bu yorug‘lik tezligi!',mic:0,p:{d:4.5},f:'am'},
 {t:'Zondni siljitib, tugunlarni <b>o‘zingiz toping</b>. Keyin boshqa chastotada takrorlab, tezlikni hisoblang.',p:{d:0},f:null}],
 ish:'ν = 10 GHz da zondni 0 dan 10 cm gacha siljitib, signal eng kichik bo‘lgan joylarni yozing. Boshqa chastotada takrorlang va har safar λν ko‘paytmasini hisoblang.',
 hyp:{a:'chastota 2 marta ortsa',b:'to‘lqin uzunligi',o:['2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'10 GHz da to‘lqin uzunligini toping.',u:'cm',a:2.998,e:.04,s:'λ = 2 · (tugunlar orasi).',h:'Birinchi va oxirgi tugun orasini tugunlar oraliqlari soniga bo‘ling.'},{t:'O‘lchovdan to‘lqin tezligini toping. Javobni 10⁸ m/s da yozing.',u:'10⁸ m/s',a:2.998,e:.04,s:'v = λν.',h:'λ ni metrga, ν ni Hz ga o‘tkazing.'},{t:'6 GHz da qo‘shni tugunlar orasi qancha bo‘ladi?',u:'cm',a:2.498,e:.04,s:'λ = 5,0 cm, yarmi 2,5 cm.',h:'λ = c/ν.'}],
 xul:'10 GHz da tugunlar 1,5; 3,0; 4,5 cm … masofalarda, ya’ni har 1,5 cm da takrorlandi: λ = 3,0 cm. Chastota ortganda to‘lqin qisqardi, lekin λν ko‘paytmasi doim 3 · 10⁸ m/s ga yaqin chiqdi. Elektromagnit to‘lqin yorug‘lik tezligida tarqaladi.',
 lim:'To‘lqin yassi, plastina ideal qaytargich deb olingan. Zondning o‘zi maydonni buzmaydi. Masofa ortganda qaytgan to‘lqin biroz kuchsizlanadi, shuning uchun haqiqiy tajribada tugunda signal nolga tushmaydi.',
 shot:{p:{d:3.7}},test:[[{d:0,nu:10},'S',1.2],[{d:1.5,nu:10},'l',2.99792],[{d:0,nu:6},'l',4.99654],[{d:0,nu:12},'l',2.49827]]};
// ---------------- 5.2 ----------------
const EC=p=>p.sg*Math.pow(40/p.R,4);
LABS['5-2']={t:'Radar masofani qanday o‘lchaydi',maq:'Antenna qisqa impuls yuboradi. Samolyotdan qaytgan aks sadoning kechikishini ossillografda o‘lchaymiz.',
 sav:'Impuls borib-qaytgan vaqtdan masofani qanday topamiz va radar qanchalik uzoqni ko‘radi?',
 eq:[['rad','radar',-3.2,0],['sht','stand',2.6,-1.4,0,0,.75],['sam','plane_t',2.6,-1.15,180,2.75,.8],['osc','scope',1.1,.3,-6]],
 w:[['rad.T1','osc.T1','y',{f:.8}]],
 cam:[-.3,3.1,8.8,-.3,1.35,-.2],nm:{rad:'Radar antennasi',sht:'Shtativ',sam:'Nishon (samolyot modeli)',osc:'Ossillograf'},eye:['osc'],place:'osc',
 p:{R:{t:'Nishongacha masofa',u:'km',a:15,b:150,s:5,v:60},sg:{t:'Nishonning qaytarish yuzasi',u:'m²',a:1,b:20,s:1,v:10}},
 f:p=>({t:2*p.R/.299792,S:EC(p)}),rd:{t:['Aks sadoning kechikishi','µs',0],S:['Aks sado kuchi','nisb. birlik',3]},nz:{t:.004,S:.01},rec:['t','S'],calc:[['2R/t','10⁸ m/s',r=>2*r.R*10/r.t,'c']],g:['R','t'],ind:'R',min:6,th:R=>2*R/.299792,
 v:['masofa R, nishon yuzasi','kechikish t, aks sado kuchi','impuls quvvati, antenna'],
 up(V,p,r,t){const k=(p.R-15)/135;V.o.sam.position.x=1.0+k*2.9;V.o.sht.position.x=V.o.sam.position.x;V.o.sam.position.y=2.75;V.o.sam.position.z=-1.15-k*1.1;V.o.sht.position.z=V.o.sam.position.z-.25;const sc=.95-.45*k;V.o.sam.scale.setScalar(sc);const g=V.part('rad','rot');if(g){const dx=V.o.sam.position.x+3.2,dz=V.o.sam.position.z;g.rotation.y=Math.atan2(dx,dz)}const a=Math.min(3,.35+Math.sqrt(r.S)*1.1),d=r.t>500?120:60,G=(u,c,A)=>A*Math.exp(-(((u-c)/.09)**2));V.scope('osc',{tr:r.on?[['#ffd84a',u=>-2.4+G(u,.4,4.6)+G(u,.4+r.t/d,a)+.05*Math.sin(u*37)*Math.sin(u*11)]]:[['#ffd84a',u=>-2.4]],tx:[['#ffd84a',r.on?'t = '+NF(r.t,0)+' µs':'kutish'],['#e8f1ff',d+' µs/kat']]});if(r.on){const s=V.o.sam.position;V.ray('q',[[-3.0,1.5,.15],[s.x-.3,s.y,s.z]],.014,0x7fe0ff,.35)}else V.ray('q')},
 mt:'impuls nishongacha boradi va qaytadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const X0=70,X1=170+(p.R-15)/135*400,Y=170,T=(t*.35)%1.25;MIC.line(x,[[X0,Y+60],[X1,Y+60]],'#38506f',2);MIC.tx(x,'R = '+p.R+' km',(X0+X1)/2,Y+80,'#a9c4e0',18);x.fillStyle='#d5dbe2';x.beginPath();x.arc(X0-14,Y,36,-1.1,1.1);x.fill();MIC.tx(x,'✈',X1+22,Y,'#e8f1ff',44);if(T<1){const f=T<.5,u=f?T*2:2-T*2,X=X0+30+(X1-X0-30)*u,A=f?1:.45;for(let i=0;i<4;i++){x.strokeStyle=f?`rgba(127,224,255,${A*(1-i*.2)})`:`rgba(255,180,90,${(1-i*.2)})`;x.lineWidth=f?5:3;const rr=26+u*50;x.beginPath();const c=f?X-rr-i*9:X+rr+i*9;x.arc(c,Y,rr,f?-.6:Math.PI-.6,f?.6:Math.PI+.6);x.stroke()}}MIC.cap(x,w,h,T<.5?'Impuls nishonga bormoqda':'Kuchsiz aks sado qaytmoqda: yo‘l ikki marta bosiladi')},
 demo:[{t:'Radar antennasi juda qisqa radioimpuls yuboradi va keyin <b>tinglaydi</b>. Samolyot modeli 60 km masofani bildiradi.',p:{R:60,sg:10},on:false,f:['rad','sam']},
 {t:'Ekrandagi birinchi cho‘qqi yuborilgan impuls, ikkinchisi <b>aks sado</b>. Orasi 400 µs.',on:true,f:'osc'},
 {t:'Impuls yo‘lni <b>ikki marta</b> bosadi: borish va qaytish. Shuning uchun R = ct/2.',mic:1,f:null},
 {t:'Hisoblaymiz: 3 · 10⁸ · 400 · 10⁻⁶ / 2 = 60 000 m. <b>60 km</b>, to‘g‘ri chiqdi.',mic:0,f:'osc'},
 {t:'Samolyotni 120 km ga uzoqlashtirdik. Kechikish 2 marta ortdi, aks sado esa <b>16 marta</b> kuchsizlandi.',p:{R:120},f:['osc','sam']},
 {t:'Bu radarning asosiy muammosi: signal borishda ham, qaytishda ham yoyiladi va masofaning <b>to‘rtinchi darajasi</b> bo‘yicha kamayadi.',f:'osc'},
 {t:'Masofani o‘zgartirib, yorug‘lik tezligini <b>o‘zingiz hisoblang</b>. Kichik nishon qayergacha ko‘rinishini ham tekshiring.',p:{R:30},f:null}],
 ish:'Masofani 15 dan 150 km gacha o‘zgartirib, kechikish va aks sado kuchini yozing. 60 km da nishon yuzasini ham o‘zgartiring.',
 hyp:{a:'nishon 2 marta uzoqlashsa',b:'aks sado kuchi',o:['2 marta kamayadi','4 marta kamayadi','16 marta kamayadi']},
 q:[{t:'Aks sado 200 µs dan keyin keldi. Nishon necha km uzoqda?',u:'km',a:29.98,e:.03,s:'R = ct/2.',h:'Yo‘l ikki marta bosilgan.'},{t:'O‘lchovlaringizdan to‘lqin tezligini toping. Javobni 10⁸ m/s da yozing.',u:'10⁸ m/s',a:2.998,e:.03,s:'c = 2R/t.',h:'Hisob ustuniga qarang.'},{t:'Masofa 30 dan 90 km ga ortsa, aks sado necha marta kuchsizlanadi?',u:'marta',a:81,e:.06,s:'3⁴ = 81.',h:'Ikki o‘lchovdagi S ni bo‘ling.'}],
 xul:'Kechikish masofaga proporsional chiqdi: 60 km da 400 µs, 120 km da 800 µs. Bundan tezlik 3 · 10⁸ m/s. Aks sado kuchi masofaning to‘rtinchi darajasiga teskari proporsional: 2 marta uzoqda 16 marta kuchsiz. Nishon yuzasi 2 marta ortsa, signal ham 2 marta ortadi.',
 lim:'Masofa stolda shartli masshtabda ko‘rsatilgan, vaqt esa haqiqiy masofa uchun hisoblangan. Yer egriligi, ob-havo va shovqin hisobga olinmagan. Haqiqiy radar shovqin tufayli eng zaif signallarni ajrata olmaydi.',
 shot:{p:{R:60}},test:[[{R:60,sg:10},'t',400.28],[{R:120,sg:10},'t',800.55],[{R:40,sg:10},'S',10],[{R:80,sg:10},'S',.625]]};
// ---------------- 5.3 ----------------
let RASM=null;const rasm=()=>{if(RASM)return RASM;const c=document.createElement('canvas');c.width=320;c.height=192;const x=c.getContext('2d');let g=x.createLinearGradient(0,0,0,120);g.addColorStop(0,'#2a6fc4');g.addColorStop(1,'#ffd9a0');x.fillStyle=g;x.fillRect(0,0,320,192);x.fillStyle='#fff3c0';x.beginPath();x.arc(245,48,20,0,7);x.fill();x.fillStyle='#8794b8';x.beginPath();x.moveTo(0,112);[[40,70],[75,96],[120,50],[165,98],[215,66],[262,104],[320,74]].forEach(p=>x.lineTo(...p));x.lineTo(320,130);x.lineTo(0,130);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(120,50);x.lineTo(106,64);x.lineTo(118,62);x.lineTo(127,68);x.lineTo(136,64);x.fill();x.fillStyle='#4d9a3a';x.fillRect(0,122,320,70);g=x.createLinearGradient(0,122,0,192);g.addColorStop(0,'#7cc04e');g.addColorStop(1,'#1f5a24');x.fillStyle=g;x.fillRect(0,122,320,70);
 // gumbaz va minora
 x.fillStyle='#d9b98a';x.fillRect(60,92,70,50);x.fillStyle='#1fa3b8';x.beginPath();x.ellipse(95,92,30,30,0,Math.PI,0);x.fill();x.fillStyle='#0f6f86';for(let i=-2;i<=2;i++)x.fillRect(94+i*11,66+Math.abs(i)*5,2,26-Math.abs(i)*5);x.fillStyle='#c9a373';x.fillRect(142,56,13,86);x.fillStyle='#1fa3b8';x.fillRect(139,52,19,7);x.fillStyle='#5a3a20';x.fillRect(85,112,20,30);
 x.fillStyle='#6b4423';x.fillRect(262,118,8,34);x.fillStyle='#1f7a2c';x.beginPath();x.arc(266,104,24,0,7);x.fill();for(const [a,b,k] of[[190,160,'#e6332a'],[205,170,'#ffd21f'],[222,158,'#e6332a'],[178,174,'#ffd21f'],[236,172,'#d44fd0'],[290,166,'#e6332a']]){x.fillStyle=k;x.beginPath();x.arc(a,b,5,0,7);x.fill()}return RASM=c};
const BR=p=>p.n*p.n*.6*3*p.b*p.k/1e6; // Mbit/s (kadr nisbati 5:3)
LABS['5-3']={t:'Tasvirni raqamga aylantirish',maq:'Kamera tasvirini piksellarga bo‘lamiz, har pikselni bitlar bilan yozamiz va uzatish uchun kerak bo‘lgan tezlikni hisoblaymiz.',
 sav:'Tasvir sifatini oshirsak, uzatiladigan ma’lumot qanchaga ko‘payadi?',
 eq:[['kam','camera',-3.1,-.2,205],['mon','monitor',.5,-.6],['hi','timer',3.6,.1,-14]],
 w:[['kam.T1','mon.T1','b',{f:-.2}],['mon.T1','hi.T1','b',{f:.3}]],
 cam:[.1,2.9,8.2,.15,1.5,-.3],nm:{kam:'Videokamera',mon:'Monitor',hi:'Oqim o‘lchagich'},eye:['mon','hi'],place:'hi',
 p:{n:{t:'Bir qatordagi piksellar',u:'',a:20,b:320,s:20,v:160},b:{t:'Har rangga bit',u:'bit',a:1,b:8,s:1,v:8},k:{t:'Kadrlar soni',u:'1/s',a:5,b:50,s:5,v:25}},
 f:p=>({B:BR(p),K:p.n*p.n*.6*3*p.b/8/1000,c:2**p.b}),rd:{B:['Oqim','Mbit/s',2]},nz:{B:.002},rec:['B'],calc:[['piksellar','ming',r=>r.n*r.n*.6/1000,'m'],['bitta kadr','kB',r=>r.n*r.n*.6*3*r.b/8000,'K'],['ranglar','ming',r=>2**(3*r.b)/1000,'c']],g:['n','B'],ind:'n',min:6,th:(n,p)=>BR({...p,n}),
 v:['piksellar soni, bitlar yoki kadrlar','oqim tezligi, tasvir sifati','tasvirning o‘zi, siqish yo‘q'],
 up(V,p,r){V.paint('mon',(x,w,h)=>{x.fillStyle='#05080c';x.fillRect(0,0,w,h);if(!r.on){x.fillStyle='#4a5a6c';x.font='600 26px Inter,Arial';x.textAlign='center';x.fillText('Signal yo‘q',w/2,h/2);return}const s=rasm(),n=p.n,m=Math.round(n*.6),c=document.createElement('canvas');c.width=n;c.height=m;const y=c.getContext('2d',{willReadFrequently:true});y.drawImage(s,0,0,n,m);const d=y.getImageData(0,0,n,m),q=2**p.b-1;for(let i=0;i<d.data.length;i++)if(i%4<3)d.data[i]=Math.round(Math.round(d.data[i]/255*q)/q*255);y.putImageData(d,0,0);x.imageSmoothingEnabled=false;x.drawImage(c,0,0,w,h)},r.on?`${p.n} × ${Math.round(p.n*.6)} piksel, ${p.b} bit`:'signal yo‘q');V.lcd('hi',[['',r.on?NF(r.B):'0,00','Mbit/s'],['kadr',r.on?NF(r.K,1):'0,0','kB']],'y')},
 mt:'har bir piksel uch rangli chiroqchadan iborat',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const q=2**p.b-1,V=[[230,60,50],[250,210,60],[60,150,220]];V.forEach((c,i)=>{const X=70+i*190,z=c.map(v=>Math.round(v/255*q)/q);['#ff3a30','#38e060','#3a7bff'].forEach((k,j)=>{x.globalAlpha=.12+.88*z[j];x.fillStyle=k;x.fillRect(X+j*38,50,32,120);x.globalAlpha=1;MIC.tx(x,Math.round(z[j]*q).toString(2).padStart(p.b,'0'),X+j*38+16,184,'#a9c4e0',p.b>4?9:14)});x.fillStyle=`rgb(${z.map(v=>Math.round(v*255))})`;x.fillRect(X,205,108,60);MIC.tx(x,'natija',X+54,282,'#e8f1ff',16)});MIC.cap(x,w,h,`${p.b} bit: har rangda ${2**p.b} daraja, jami ${(2**(3*p.b)).toLocaleString('ru')} rang`)},
 demo:[{t:'Kamera tasvirni <b>piksellarga</b> bo‘ladi va har birining rangini son bilan yozadi. Monitor shu sonlardan rasmni qayta yig‘adi.',p:{n:160,b:8,k:25},on:true,f:['kam','mon']},
 {t:'160 × 96 piksel, har rangga 8 bit, sekundiga 25 kadr: oqim <b>9,22 Mbit/s</b>.',f:['mon','hi']},
 {t:'Qatorda 40 piksel qoldirdik. Oqim 16 marta kamaydi, ammo gumbaz va minora <b>kataklarga</b> aylandi.',p:{n:40},f:'mon'},
 {t:'Endi 320 piksel, lekin har rangga atigi 2 bit. Osmonda <b>zinapoyalar</b> paydo bo‘ldi: rang darajalari yetmayapti.',p:{n:320,b:2},f:'mon'},
 {t:'Har piksel qizil, yashil va ko‘k chiroqdan iborat. Bitlar soni har birining nechta yorqinlik darajasi borligini belgilaydi.',mic:1,f:null},
 {t:'320 piksel, 8 bit, 25 kadr: <b>36,9 Mbit/s</b>. Haqiqiy 4K televizorda bu son yuzlab marta katta, shuning uchun video <b>siqiladi</b>.',mic:0,p:{b:8},f:'hi'},
 {t:'Ko‘zingizga yetarli eng kichik oqimni <b>o‘zingiz toping</b>: piksel va bitni tejab ko‘ring.',p:{n:100,b:4},f:null}],
 ish:'8 bit va 25 kadrda pikselni 20 dan 320 gacha o‘zgartirib, oqimni yozing. Keyin sifat sezilarli yomonlashmaydigan eng kichik bit va piksel sonini tanlang.',
 hyp:{a:'qatordagi piksellar soni 2 marta ortsa',b:'oqim tezligi',o:['2 marta ortadi','4 marta ortadi','8 marta ortadi']},
 q:[{t:'n = 200, 8 bit, 25 kadr uchun oqimni toping.',u:'Mbit/s',a:14.4,e:.02,s:'200 · 120 · 3 · 8 · 25 = 14,4 · 10⁶.',h:'Kadr balandligi enining 0,6 qismi.'},{t:'Har rangga 5 bit berilsa, bitta rangda nechta daraja bo‘ladi?',u:'',a:32,e:.01,s:'2⁵ = 32.',h:'Har bit darajalarni 2 marta ko‘paytiradi.'},{t:'4K kadr (3840 × 2160), 8 bit, 50 kadr. Siqilmagan oqim necha Gbit/s?',u:'Gbit/s',a:9.95,e:.03,s:'3840 · 2160 · 24 · 50.',h:'Piksellar · 3 rang · 8 bit · kadrlar.'}],
 xul:'Qatordagi piksellar 160 dan 320 ga ortganda oqim 9,2 dan 36,9 Mbit/s gacha, ya’ni 4 marta ortdi: piksellar soni kvadratik o‘sadi. Bitlar va kadrlar soniga esa oqim to‘g‘ri proporsional. Sifat va oqim orasida doim muvozanat tanlanadi, shuning uchun video siqib uzatiladi.',
 lim:'Tasvir siqilmagan, xizmat ma’lumotlari hisobga olinmagan. Kadr nisbati 5:3. Haqiqiy teleko‘rsatuvda siqish oqimni 50–200 marta kamaytiradi.',
 shot:{p:{n:320}},test:[[{n:160,b:8,k:25},'B',9.216],[{n:320,b:8,k:25},'B',36.864],[{n:40,b:8,k:25},'B',.576],[{n:20,b:1,k:5},'B',.0036]]};
// ---------------- 5.4 ----------------
const G4=p=>{const Tm=p.To+35,u=p.T0+p.h/2,l=p.T0-p.h/2,tau=20;const th=u<Tm?tau*Math.log((Tm-l)/(Tm-u)):1e6,tc=tau*Math.log((u-p.To)/(l-p.To));return{Tm,u,l,tau,th,tc,N:60/(th+tc),D:th/(th+tc)}};
const T4=(p,t)=>{const g=G4(p);t=t%(g.th+g.tc);return t<g.th?{T:g.Tm-(g.Tm-g.l)*Math.exp(-t/g.tau),on:1}:{T:p.To+(g.u-p.To)*Math.exp(-(t-g.th)/g.tau),on:0}};
LABS['5-4']={t:'Aqlli issiqxona termostati',maq:'Harorat datchigi va rele isitgichni o‘zi yoqib-o‘chiradi. Sozlamalar energiya sarfiga va rele ishiga qanday ta’sir qilishini o‘lchaymiz.',
 sav:'Haroratni juda aniq ushlab turgan yaxshimi yoki biroz tebranishiga ruxsat bergan?',
 eq:[['iss','house',-1.6,-.4,0,0,1.15],['rel','relay',1.5,.9],['mon','monitor',3.1,-1.3,-14,0,.85]],
 w:[['iss.T1','rel.T1','s',{f:.3}],['rel.T2','iss.T2','r',{f:.6}],['rel.T1','mon.T1','b',{f:.9}]],
 cam:[.4,3.4,9.2,.35,1.05,-.2],nm:{iss:'Issiqxona modeli',rel:'Boshqaruv platasi va rele',mon:'Kuzatuv ekrani'},eye:['mon'],place:'mon',
 p:{T0:{t:'Berilgan harorat',u:'°C',a:16,b:28,s:1,v:22},h:{t:'Yoqish va o‘chirish oralig‘i (gisterezis)',u:'°C',a:.5,b:6,s:.5,v:2},To:{t:'Tashqi harorat',u:'°C',a:-5,b:12,s:1,v:5}},
 clock:{u:'min',rate:9,max:180,d:0,k:1},rt:47,go:'Tizimni yoqish',
 f:(p,t)=>{const g=G4(p),s=T4(p,t);return{N:g.N,E:2*g.D,T:s.T,ish:s.on}},rd:{N:['Rele soatiga necha marta yoqiladi','marta/soat',2],E:['O‘rtacha quvvat','kW',3]},nz:{N:.006,E:.006},rec:['N','E'],calc:[['bir kunlik energiya','kWh',r=>r.E*24,'d']],g:['h','N'],ind:'h',min:6,th:(h,p)=>G4({...p,h}).N,
 v:['gisterezis, berilgan yoki tashqi harorat','rele yoqilishlari soni, o‘rtacha quvvat','isitgich quvvati 2 kW, issiqxona devorlari'],
 up(V,p,r,t){const on=r.on&&r.ish;V.color('iss','heat',on?0xff7a40:0x8a5a4a,{e:0xff4010,i:on?2.2:0});V.color('rel','ledr',on?0xff5040:0x7a2a24,{e:0xff2010,i:on?2.5:0});const g=G4(p);V.paint('mon',(x,w,h)=>{x.fillStyle='#08121c';x.fillRect(0,0,w,h);const L=62,R=w-18,T=56,B=h-46,a=Math.min(p.T0-4,g.l-1),b=Math.max(p.T0+4,g.u+1),X=m=>L+(R-L)*m/180,Y=q=>B-(B-T)*(q-a)/(b-a);x.strokeStyle='#22384f';x.lineWidth=1;x.fillStyle='#8fb0cc';x.font='600 17px Inter,Arial';x.textAlign='right';for(let q=Math.ceil(a);q<=b;q+=2){x.beginPath();x.moveTo(L,Y(q));x.lineTo(R,Y(q));x.stroke();x.fillText(q+'°',L-8,Y(q)+6)}x.textAlign='center';for(let m=0;m<=180;m+=30)x.fillText(m,X(m),h-20);x.setLineDash([8,6]);for(const [q,c] of[[g.u,'#ff8a7a'],[g.l,'#59c7ff']]){x.strokeStyle=c;x.lineWidth=2;x.beginPath();x.moveTo(L,Y(q));x.lineTo(R,Y(q));x.stroke()}x.setLineDash([]);if(r.on){x.strokeStyle='#8dffb0';x.lineWidth=4;x.beginPath();for(let m=0;m<=t;m+=.5){const q=Y(T4(p,m).T);m?x.lineTo(X(m),q):x.moveTo(X(m),q)}x.stroke()}x.textAlign='left';x.font='700 24px Inter,Arial';x.fillStyle='#e8f1ff';x.fillText(r.on?NF(r.T,1)+' °C':'--,- °C',L,34);x.fillStyle=on?'#ff9a5c':'#8fb0cc';x.fillText(r.on?(on?'Isitgich: YONIQ':'Isitgich: O‘CHIQ'):'Tizim o‘chiq',L+130,34);x.fillStyle='#8fb0cc';x.textAlign='right';x.fillText(NF(r.on?t:0,0)+' min',R,34)},r.on?NF(r.T,1)+' °C':'o‘chiq')},
 spin(V,p,r,dt){const f=V.part('iss','fan');if(f&&r.ish)f.rotation.z+=dt*14},
 mt:'datchik, taqqoslash, rele, isitgich: yopiq boshqaruv halqasi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const g=G4(p),B=[['Datchik',90,90,'#8dffb0'],['Taqqoslash',320,90,'#ffd84a'],['Rele',550,90,'#ff9a5c'],['Isitgich',550,250,r.ish&&r.on?'#ff5a3a':'#5c7da0'],['Issiqxona',250,250,'#59c7ff']];const A=[[150,90,250,90],[390,90,500,90],[550,120,550,220],[490,250,325,250],[180,250,90,250]];A.forEach(a=>MIC.arr(x,...a,'#a9c4e0',4));MIC.arr(x,90,250,90,122,'#a9c4e0',4);B.forEach(([n,X,Y,c])=>{x.fillStyle='#12243a';x.fillRect(X-66,Y-28,132,56);x.strokeStyle=c;x.lineWidth=3;x.strokeRect(X-66,Y-28,132,56);MIC.tx(x,n,X,Y,c,19)});MIC.tx(x,`T < ${NF(g.l,1)}: yoq`,320,140,'#59c7ff',17);MIC.tx(x,`T > ${NF(g.u,1)}: o‘chir`,320,164,'#ff8a7a',17);const q=(t*.5)%1;MIC.dot(x,150+100*q,90,7,'#fff');MIC.cap(x,w,h,'Natija yana datchikka qaytadi: bu teskari bog‘lanish')},
 demo:[{t:'Issiqxona ichida <b>harorat datchigi</b>, tashqarida 5 °C. Plata datchik signalini berilgan 22 °C bilan solishtiradi.',p:{T0:22,h:2,To:5},on:false,f:['iss','rel']},
 {t:'Tizimni yoqdik. Harorat 21 °C dan past bo‘lsa, rele isitgichni <b>yoqadi</b>, 23 °C dan oshsa, <b>o‘chiradi</b>.',on:true,run:22,f:['iss','mon']},
 {t:'Uch soatlik grafik: harorat ikki chegara orasida <b>tebranadi</b>.',time:180,f:'mon'},
 {t:'Bu <b>teskari bog‘lanish</b>: datchik natijani ko‘radi va tizim o‘zini to‘g‘rilaydi.',mic:1,f:null},
 {t:'Oraliqni 0,5 °C qildik. Harorat aniqroq, lekin rele soatiga <b>52 marta</b> yoqilyapti (avval 13 marta edi). U tez ishdan chiqadi.',mic:0,p:{h:.5},time:180,f:'mon'},
 {t:'Berilgan haroratni 26 °C qilsak, o‘rtacha quvvat 0,97 dan <b>1,20 kW</b> ga ko‘tarildi. Har gradus pul turadi.',p:{h:2,T0:26},time:180,f:'mon'},
 {t:'Pomidor uchun 18–24 °C yetarli. Eng kam energiya va eng kam yoqilish beradigan sozlamani <b>o‘zingiz toping</b>.',on:false,p:{T0:22,h:2},f:null}],
 ish:'T₀ = 22 °C da gisterezisni 0,5 dan 6 °C gacha o‘zgartirib, rele yoqilishlari sonini yozing. Keyin berilgan haroratni 18–26 °C oralig‘ida o‘zgartirib, quvvatni solishtiring.',
 hyp:{a:'yoqish va o‘chirish oralig‘i 2 marta kengaysa',b:'rele yoqilishlari soni',o:['taxminan 2 marta kamayadi','2 marta ortadi','o‘zgarmaydi']},
 q:[{t:'T₀ = 22 °C, h = 4 °C, tashqarida 5 °C. Rele soatiga necha marta yoqiladi?',u:'marta',a:G4({T0:22,h:4,To:5}).N,e:.04,s:'Isish va sovish vaqtlarining yig‘indisi bir sikl.',h:'O‘lchab ko‘ring.'},{t:'Shu holatda bir kunda necha kWh sarflanadi?',u:'kWh',a:G4({T0:22,h:4,To:5}).D*48,e:.04,s:'O‘rtacha quvvat · 24 soat.',h:'Hisob ustuniga qarang.'},{t:'T₀ ni 26 dan 22 °C ga tushirsak (h = 2), kunlik energiya necha foizga kamayadi?',u:'%',a:(1-G4({T0:22,h:2,To:5}).D/G4({T0:26,h:2,To:5}).D)*100,e:.08,s:'Ichki va tashqi harorat farqiga proporsional.',h:'(E₂₆ − E₂₂)/E₂₆.'}],
 xul:'Gisterezis 1 dan 2 °C ga kengayganda rele yoqilishlari soni taxminan 2 marta kamaydi, o‘rtacha quvvat esa deyarli o‘zgarmadi. Berilgan harorat 26 dan 22 °C ga tushirilganda energiya 19 foizga tejaldi. Demak, aniqlik, asbobning umri va tejamkorlik orasida muvozanat tanlash kerak.',
 lim:'Issiqxona bitta issiqlik sig‘imiga ega, vaqt doimiysi 20 min, isitgich to‘liq yonganda haroratni tashqaridan 35 °C yuqori ushlay oladi. Quyosh nuri, shamol va o‘simliklar bug‘latishi hisobga olinmagan.',
 shot:{p:{},t:100},test:[[{T0:22,h:2,To:5},'N',G4({T0:22,h:2,To:5}).N],[{T0:22,h:2,To:5},'E',2*G4({T0:22,h:2,To:5}).D],[{T0:22,h:2,To:5},'T',21,0]]};
})();
})();
(()=>{(()=>{
const TH=.56,C=Math.cos(TH),S=Math.sin(TH),X0=.25,Z0=-.45; // optik reyka yo'nalishi
const at=(s,y=1.35,o=0)=>[X0+s*C+o*S,y,Z0-s*S+o*C]; // s – reyka bo'ylab, o – ko'ndalang (kuzatuvchi tomonga)
const DEG=TH*180/Math.PI,EY=-(90-DEG);
const E=(id,m,s,yaw=DEG,y=.0)=>{const p=at(s);return[id,m,+p[0].toFixed(3),+p[2].toFixed(3),yaw,y]};
const put=(V,id,s)=>{const p=at(s);V.o[id].position.x=p[0];V.o[id].position.z=p[2]};
const RG={405:'#7a3cff',450:'#2f6bff',532:'#22ff55',650:'#ff2a1f'},HX={405:0x7a3cff,450:0x2f6bff,532:0x22ff55,650:0xff2a1f};
const RGB=l=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;const k=l<420?.35+.65*(l-380)/40:l>700?.3+.7*(760-l)/60:1;return[r,g,b].map(v=>Math.round(255*Math.pow(Math.max(0,v*k),.8)))};
window.F11RGB=RGB;
const LZ={t:'Lazer rangi (to‘lqin uzunligi)',o:[['qizil, 650 nm',650],['yashil, 532 nm',532],['binafsha, 405 nm',405]],v:650};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
// ekranga intensivlik chizish: I(mm) 0..1, W – ko'rinadigan kenglik (mm)
const EK=(V,on,W,I,col,txt,mark)=>V.paint('ek',(x,w,h)=>{x.fillStyle='#e9e8e2';x.fillRect(0,0,w,h);x.fillStyle='#14161a';x.fillRect(0,h*.16,w,h*.6);if(on){const c=hex(col),im=x.createImageData(w,1);for(let i=0;i<w;i++){const v=Math.pow(Math.min(1,Math.max(0,I((i+.5-w/2)/w*W))),.6);for(let j=0;j<3;j++)im.data[i*4+j]=Math.min(255,20*(1-v)+c[j]*v+v*v*v*70);im.data[i*4+3]=255}const y0=Math.round(h*.22),y1=Math.round(h*.7);for(let y=y0;y<y1;y++)x.putImageData(im,0,y)}
 x.strokeStyle='#111';x.fillStyle='#111';x.font='600 17px Inter,Arial';x.textAlign='center';const st=W>150?10:W>70?5:1,lb=W>150?50:W>70?10:10;for(let m=-Math.floor(W/2/st)*st;m<=W/2;m+=st){const X=w/2+m/W*w,l=m%lb===0?16:m%(lb/2)===0?11:7;x.lineWidth=m%lb===0?2:1;x.beginPath();x.moveTo(X,h*.78);x.lineTo(X,h*.78+l);x.stroke();if(m%lb===0&&Math.abs(X-w/2)<w*.46)x.fillText(Math.abs(m),X,h*.97)}x.textAlign='left';x.fillText('mm',6,h*.12);if(on&&mark)mark(x,w,h,m=>w/2+m/W*w)},txt);
const las=(V,p,r,l)=>{const o=r.on;V.color('lz','nuqta',o?HX[l]:0x222222,{e:HX[l],i:o?4:0})};
const sinc=u=>u===0?1:Math.sin(u)/u;
const BENCH=el=>[E('rl','rail',0),E('lz','laserm',-3.0),E('to',el,-1.6),E('ek','ekran',3.0,EY)];
const CAM=[.1,3.5,8.6,.1,1.2,-.2];
// ---------------- 6.1 ----------------
const DX=p=>p.la*1e-9*p.L*.01/(p.d*1e-3)*1e3; // mm
LABS['6-1']={t:'Yung tajribasi: ikki tirqish',maq:'Lazer nurini ikki ingichka tirqishdan o‘tkazib, ekrandagi yorug‘ yo‘llar orasini o‘lchaymiz va yorug‘lik to‘lqinining uzunligini topamiz.',nur:.42,
 sav:'Yorug‘likka yorug‘lik qo‘shilganda qorong‘ilik paydo bo‘lishi mumkinmi?',
 eq:BENCH('slit2'),w:[],cam:CAM,nm:{rl:'Optik reyka',lz:'Lazer',to:'Ikki tirqishli to‘siq',ek:'Ekran (mm shkala)'},eye:['ek'],place:'to',
 p:{d:{t:'Tirqishlar orasi d',u:'mm',a:.05,b:.3,s:.05,v:.1},L:{t:'Ekrangacha masofa L',u:'cm',a:20,b:50,s:5,v:50},la:LZ},
 f:p=>({y:10*DX(p)}),rd:{y:['10 ta yo‘l oralig‘i','mm',1]},nz:{y:.006},rec:['y'],calc:[['Δx','mm',r=>r.y/10,'D'],['λ = Δx·d/L','nm',r=>r.y/10*1e-3*r.d*1e-3/(r.L*.01)*1e9,'l']],g:['L','y'],ser:'la',ind:'L',min:6,th:(L,p)=>10*DX({...p,L}),
 v:['L, d yoki lazer rangi','yo‘llar orasidagi masofa','tirqish kengligi 0,02 mm'],
 up(V,p,r){las(V,p,r,p.la);put(V,'ek',-1.6+p.L/10);const dx=DX(p),b=p.la*1e-9*p.L*.01/2e-5*1e3;EK(V,r.on,44,m=>Math.cos(Math.PI*m/dx)**2*sinc(Math.PI*m/b)**2,RG[p.la],`yo‘llar orasi ${NF(dx)} mm`,(x,w,h,X)=>{x.strokeStyle='#ffe14a';x.lineWidth=2;for(const m of[-5*dx,5*dx])if(Math.abs(m)<22){x.beginPath();x.moveTo(X(m),h*.17);x.lineTo(X(m),h*.76);x.stroke()}});const s1=-1.6+p.L/10;if(r.on){V.ray('a',[at(-2.18),at(-1.62)],.022,HX[p.la],.95);for(const q of[-1,0,1])V.ray('b'+q,[at(-1.58),at(s1-.03,1.35,q*.42)],.014,HX[p.la],.4)}else for(const k of['a','b-1','b0','b1'])V.ray(k)},
 mt:'ikki tirqishdan chiqqan to‘lqinlar qo‘shiladi',
 mic(x,w,h,t,p,r){const c=hex(RG[p.la]),q=4,W=Math.ceil(w/q),H=Math.ceil(h/q),im=x.createImageData(W,H),k=2*Math.PI/(p.la/650*26),D=26+p.d*200,cy=h/2-14;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=i*q,Y=j*q;let v;if(X<110)v=.5+.5*Math.sin(k*X-t*6);else{const a=Math.hypot(X-110,Y-cy+D/2),b=Math.hypot(X-110,Y-cy-D/2),s=(Math.sin(k*a-t*6)+Math.sin(k*b-t*6))/2;v=.5+.5*s}const n=(j*W+i)*4;for(let z=0;z<3;z++)im.data[n+z]=11+c[z]*v*v*.85;im.data[n+3]=255}const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').putImageData(im,0,0);x.imageSmoothingEnabled=true;x.drawImage(cv,0,0,w,h);x.fillStyle='#dfe6ee';const g=5;x.fillRect(106,0,8,cy-D/2-g);x.fillRect(106,cy-D/2+g,8,D-2*g);x.fillRect(106,cy+D/2+g,8,h);MIC.cap(x,w,h,'Do‘ng do‘ngga to‘g‘ri kelgan yo‘nalishlarda yorug‘, do‘ng chuqurga tushganda qorong‘i')},
 demo:[{t:'Lazer bir xil to‘lqinli, <b>kogerent</b> nur beradi. Yo‘lda orasi 0,1 mm bo‘lgan ikki tirqish turibdi.',p:{d:.1,L:50,la:650},on:false,f:['lz','to']},
 {t:'Yoqdik. Ekranda ikkita dog‘ emas, <b>ko‘plab yo‘llar</b> paydo bo‘ldi: yorug‘, qorong‘i, yorug‘ …',on:true,f:'ek'},
 {t:'Sababi: tirqishlardan chiqqan to‘lqinlar qo‘shiladi. Qorong‘i joyda ular bir-birini <b>so‘ndiradi</b>.',mic:1,f:null},
 {t:'10 ta yo‘l oralig‘i 32,5 mm. Demak, Δx = 3,25 mm va λ = Δx·d/L = <b>650 nm</b>.',mic:0,f:'ek'},
 {t:'Yashil lazerda yo‘llar <b>zichlashdi</b>: 26,6 mm. To‘lqin qisqaroq.',p:{la:532},f:['lz','ek']},
 {t:'Tirqishlar orasini 2 marta oshirsak, yo‘llar <b>2 marta</b> yaqinlashadi.',p:{la:650,d:.2},f:['to','ek']},
 {t:'L ni o‘zgartirib grafik chizing va uchala rangning to‘lqin uzunligini <b>o‘zingiz toping</b>.',p:{d:.1,L:20},f:null}],
 ish:'d = 0,1 mm da L ni 20 dan 50 cm gacha o‘zgartirib, 10 ta yo‘l oralig‘ini yozing. Boshqa rang va boshqa d bilan takrorlang.',
 hyp:{a:'tirqishlar bir-biriga 2 marta yaqinlashtirilsa',b:'yo‘llar orasidagi masofa',o:['2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'Binafsha lazer uchun d = 0,1 mm, L = 50 cm da bitta yo‘l kengligini toping.',u:'mm',a:2.025,e:.03,s:'Δx = λL/d.',h:'10 ta oraliqni 10 ga bo‘ling.'},{t:'O‘lchovlaringizdan qizil nurning to‘lqin uzunligini toping.',u:'nm',a:650,e:.03,s:'λ = Δx·d/L.',h:'Hisob ustunidagi qiymatlarni o‘rtachalang.'},{t:'d = 0,15 mm, L = 40 cm, qizil nur. 10 ta yo‘l oralig‘i necha mm?',u:'mm',a:17.33,e:.03,s:'650·10⁻⁹·0,4/1,5·10⁻⁴·10.',h:'O‘lchab tekshiring.'}],
 xul:'Yo‘llar orasi ekran masofasiga to‘g‘ri, tirqishlar orasiga teskari proporsional chiqdi: Δx = λL/d. Qizil nurda 3,25 mm, yashilda 2,66 mm, binafshada 2,03 mm. Shu yo‘l bilan millimetrdan 1500 marta kichik uzunlik oddiy shkala yordamida o‘lchandi.',
 lim:'Lazer nuri ideal bir rangli, tirqishlar bir xil deb olingan. Reyka bo‘ylab masofalar haqiqiy masshtabda, ekrandagi manzara esa 5,9 marta kattalashtirilgan: shkalaga qarab o‘lchang.',
 shot:{p:{d:.1,L:50}},test:[[{d:.1,L:50,la:650},'y',32.5],[{d:.2,L:50,la:650},'y',16.25],[{d:.1,L:50,la:532},'y',26.6],[{d:.3,L:20,la:405},'y',2.7]]};
// ---------------- 6.2 ----------------
const WD=p=>2*p.la*1e-9*p.L*.01/(p.a*1e-6)*1e3;
LABS['6-2']={t:'Bitta tirqishda difraksiya',maq:'Tirqishni toraytirib, nurning ekrandagi izi qanday o‘zgarishini kuzatamiz va markaziy yo‘l kengligidan to‘lqin uzunligini topamiz.',nur:.42,
 sav:'Tirqishni toraytirsak, ekrandagi yorug‘ iz ham torayadimi?',
 eq:BENCH('slit1'),w:[],cam:CAM,nm:{rl:'Optik reyka',lz:'Lazer',to:'Sozlanadigan tirqish',ek:'Ekran (mm shkala)'},eye:['ek'],place:'to',
 p:{a:{t:'Tirqish kengligi a',u:'µm',a:20,b:200,s:5,v:50},L:{t:'Ekrangacha masofa L',u:'cm',a:20,b:50,s:5,v:50},la:LZ},
 f:p=>({w:WD(p)}),rd:{w:['Markaziy yo‘l kengligi','mm',2]},nz:{w:.01},rec:['w'],calc:[['1/a','1/mm',r=>1000/r.a,'o'],['λ = w·a/2L','nm',r=>r.w*1e-3*r.a*1e-6/(2*r.L*.01)*1e9,'l']],g:['a','w'],ser:'la',ind:'a',min:7,th:(a,p)=>WD({...p,a}),
 v:['tirqish kengligi a','markaziy yo‘l kengligi w','ekran masofasi, lazer rangi'],
 up(V,p,r){las(V,p,r,p.la);put(V,'ek',-1.6+p.L/10);const w0=WD(p)/2;EK(V,r.on,80,m=>{const q=sinc(Math.PI*m/w0);return q*q},RG[p.la],`markaziy yo‘l ${NF(2*w0)} mm`,(x,w,h,X)=>{x.strokeStyle='#ffe14a';x.lineWidth=2;for(const m of[-w0,w0]){x.beginPath();x.moveTo(X(m),h*.17);x.lineTo(X(m),h*.76);x.stroke()}});const s1=-1.6+p.L/10;if(r.on){V.ray('a',[at(-2.18),at(-1.62)],.022,HX[p.la],.95);for(const q of[-1,1])V.ray('b'+q,[at(-1.58),at(s1-.03,1.35,q*Math.min(1.2,w0/80*2.6))],.013,HX[p.la],.45)}else for(const k of['a','b-1','b1'])V.ray(k)},
 mt:'tirqishning har bir nuqtasi yangi to‘lqin tarqatadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const c=RG[p.la],G=14+p.a*.75,cy=h/2-16,l=p.la/650*22,th=Math.min(1.25,Math.asin(Math.min(.98,l/G)));x.strokeStyle=c;x.lineWidth=3;const f=(t*30)%l;for(let X=f-l;X<130;X+=l){x.beginPath();x.moveTo(X,14);x.lineTo(X,h-60);x.stroke()}for(let R=f;R<470;R+=l){const k=Math.max(.08,1-R/520);for(let a=-1.45;a<1.45;a+=.06){const u=Math.PI*G/l*Math.sin(a),I=Math.abs(sinc(u));x.globalAlpha=k*Math.min(1,I*1.15);x.beginPath();x.arc(134,cy,R+4,a,a+.065);x.stroke()}}x.globalAlpha=1;x.fillStyle='#dfe6ee';x.fillRect(130,0,8,cy-G/2);x.fillRect(130,cy+G/2,8,h);x.setLineDash([8,7]);for(const s of[-1,1])MIC.line(x,[[138,cy],[138+430*Math.cos(th),cy+s*430*Math.sin(th)]],'#ffe14a',2);x.setLineDash([]);MIC.cap(x,w,h,`Tirqish ${p.a} µm, to‘lqindan ${NF(p.a*1000/p.la,0)} marta keng`)},
 demo:[{t:'Tirqish kengligi 200 µm, sochning ikki-uch barobari. Lazer to‘g‘ri uning o‘rtasiga tushadi.',p:{a:200,L:50,la:650},on:true,f:['to','ek']},
 {t:'Ekrandagi iz ingichka: markaziy yo‘l atigi <b>3,25 mm</b>.',f:'ek'},
 {t:'Tirqishni 4 marta toraytirdik: 50 µm. Iz esa <b>kengaydi</b>: 13 mm!',p:{a:50},f:['to','ek']},
 {t:'Tirqishning har nuqtasi yangi to‘lqin tarqatadi. Tirqish tor bo‘lsa, to‘lqin <b>yon tomonga</b> ko‘proq buriladi.',mic:1,f:null},
 {t:'Markaziy yo‘l kengligi w = 2λL/a. Bundan λ = 13 · 10⁻³ · 50 · 10⁻⁶ / (2 · 0,5) = <b>650 nm</b>.',mic:0,f:'ek'},
 {t:'Binafsha nur kamroq buriladi: kengligi <b>8,1 mm</b>. Mikroskopda mayda narsalar shu sabab ko‘k nurda aniqroq.',p:{la:405},f:'ek'},
 {t:'Endi tirqishni o‘zgartirib, w(a) grafigini <b>o‘zingiz quring</b>.',p:{la:650,a:200},f:null}],
 ish:'L = 50 cm da tirqishni 200 dan 20 µm gacha toraytirib, markaziy yo‘l kengligini yozing. Boshqa rang bilan takrorlang.',
 hyp:{a:'tirqish 2 marta toraytirilsa',b:'markaziy yo‘l',o:['2 marta torayadi','2 marta kengayadi','o‘zgarmaydi']},
 q:[{t:'a = 40 µm, qizil nur, L = 50 cm. Markaziy yo‘l kengligi?',u:'mm',a:16.25,e:.03,s:'2λL/a.',h:'O‘lchab ko‘ring.'},{t:'Noma’lum soch lazer nuriga qo‘yildi: L = 50 cm, 650 nm, markaziy yo‘l 8,1 mm. Soch qalinligi necha µm?',u:'µm',a:80.2,e:.03,s:'a = 2λL/w. To‘siq ham shu kenglikdagi tirqish kabi manzara beradi.',h:'Formuladan a ni ifodalang.'},{t:'Yashil nurda a = 50 µm, L = 40 cm da w ni toping.',u:'mm',a:8.512,e:.03,s:'2·532·10⁻⁹·0,4/5·10⁻⁵.',h:'Rang va masofani tanlang.'}],
 xul:'Tirqish 200 dan 50 µm ga toraytirilganda markaziy yo‘l 3,25 dan 13 mm gacha kengaydi: w = 2λL/a. Bu to‘g‘ri chiziqli tarqalishga zid va yorug‘likning to‘lqin ekanini ko‘rsatadi. Uzun to‘lqin ko‘proq buriladi.',
 lim:'Tirqish qirralari ideal tekis, nur unga tik tushadi. Ekrandagi manzara 3,3 marta kattalashtirilgan, shkala bo‘yicha o‘lchang. Juda keng tirqishda formula markaziy iz uchun taxminiy bo‘lib qoladi.',
 shot:{p:{a:50}},test:[[{a:200,L:50,la:650},'w',3.25],[{a:50,L:50,la:650},'w',13],[{a:50,L:50,la:405},'w',8.1],[{a:20,L:50,la:650},'w',32.5]]};
// ---------------- 6.3 ----------------
const Y1=p=>{const s=p.la*1e-9*p.N*1e3;return p.L*10*Math.tan(Math.asin(s))};
LABS['6-3']={t:'Difraksion panjara bilan to‘lqin uzunligini o‘lchash',maq:'Laboratoriya ishi: panjara, chizg‘ich va ekran yordamida uch xil lazer nurining to‘lqin uzunligini 1–2 % aniqlikda o‘lchaymiz.',nur:.42,
 sav:'Millimetrning mingdan biridan kichik uzunlikni oddiy chizg‘ich bilan qanday aniqlikda o‘lchaymiz?',
 eq:BENCH('panj'),w:[],cam:CAM,nm:{rl:'Optik reyka',lz:'Lazer',to:'Difraksion panjara',ek:'Ekran (mm shkala)'},eye:['ek'],place:'to',
 p:{L:{t:'Panjaradan ekrangacha L',u:'cm',a:10,b:35,s:1,v:20},N:{t:'1 mm dagi chiziqlar',o:[['100',100],['300',300],['600',600]],v:300},la:{t:'Lazer',o:[['A (qizil)',650],['B (yashil)',532],['D (binafsha)',405]],v:650}},
 f:p=>({y:Y1(p)}),rd:{y:['Markazdan 1-maksimumgacha y₁','mm',1]},nz:{y:.006},rec:['y'],calc:[['sin φ','',r=>Math.sin(Math.atan(r.y/(r.L*10))),'s'],['λ = d·sin φ','nm',r=>Math.sin(Math.atan(r.y/(r.L*10)))/r.N*1e6,'l']],g:['L','y'],ser:'la',ind:'L',min:8,th:(L,p)=>Y1({...p,L}),
 v:['L, panjara yoki lazer','y₁ masofa','nur panjaraga tik tushadi'],
 up(V,p,r){las(V,p,r,p.la);const s0=-1.6+p.L/10;put(V,'ek',s0);const K=[];for(let k=-9;k<=9;k++){const s=k*p.la*1e-6*p.N;if(Math.abs(s)<.95){const y=p.L*10*Math.tan(Math.asin(s));if(Math.abs(y)<128)K.push([k,y])}}EK(V,r.on,260,m=>{let v=0;for(const [k,y] of K)v+=(k?.8/(1+.25*k*k):1.3)*Math.exp(-(((m-y)/2.2)**2));return v},RG[p.la],`y₁ = ${NF(r.y,1)} mm`,(x,w,h,X)=>{x.fillStyle='#ffe14a';x.font='700 19px Inter,Arial';x.textAlign='center';for(const [k,y] of K)if(Math.abs(k)<=3)x.fillText(k,X(y),h*.3)});for(let k=-3;k<=3;k++){const q=K.find(z=>z[0]===k);if(r.on&&q)V.ray('b'+k,[at(-1.58),at(s0-.03,1.35,q[1]/100)],k?.01:.016,HX[p.la],k?.55:.85);else V.ray('b'+k)}V.ray('a',r.on?[at(-2.18),at(-1.62)]:null,.022,HX[p.la],.95)},
 mt:'qo‘shni tirqishlardan kelgan nurlarning yo‘l farqi bitta λ',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const s=p.la*1e-6*p.N,a=Math.asin(s),D=92,X0=150,c=RG[p.la];x.fillStyle='#dfe6ee';for(let i=-1;i<4;i++)x.fillRect(X0-4,28+i*D-28+18,8,D-36);const Y=[82,82+D,82+2*D];for(const y0 of Y){MIC.line(x,[[20,y0-22],[X0-6,y0-22]],c,3);const L=360;MIC.line(x,[[X0,y0-22],[X0+L*Math.cos(a),y0-22-L*Math.sin(a)]],c,3)}const y0=Y[1]-22,d=D*Math.sin(a);MIC.line(x,[[X0,y0-D],[X0+d*Math.cos(a),y0-d*Math.sin(a)]],'#ffe14a',2);MIC.line(x,[[X0,y0],[X0+d*Math.cos(a),y0-d*Math.sin(a)]],'#ffffff',7);MIC.tx(x,'d',X0-26,y0-D/2,'#e8f1ff',22);MIC.tx(x,'d·sin φ = λ',X0+d+70,y0+16,'#fff',20);MIC.tx(x,'φ = '+NF(a*180/Math.PI,1)+'°',500,60,'#ffe14a',20);MIC.cap(x,w,h,'Yo‘l farqi bir to‘lqin bo‘lsa, barcha tirqishlarning nuri kuchayadi')},
 demo:[{t:'Panjarada 1 mm ga <b>300 ta</b> chiziq chizilgan: d = 3,33 µm. Ekran undan 20 cm narida.',p:{L:20,N:300,la:650},on:false,f:['to','ek']},
 {t:'Nur bir nechta dog‘ga bo‘lindi. O‘rtadagisi 0-tartib, yonidagilar <b>1-tartibli</b> maksimumlar.',on:true,f:'ek'},
 {t:'Markazdan birinchi dog‘gacha y₁ = <b>39,8 mm</b>. Aniqroq bo‘lishi uchun chap va o‘ng dog‘lar orasini o‘lchab, 2 ga bo‘lamiz.',f:'ek'},
 {t:'tg φ = 39,8 / 200, φ = 11,2°. Shu burchakda qo‘shni nurlarning yo‘l farqi roppa-rosa <b>bitta λ</b>.',mic:1,f:null},
 {t:'λ = d · sin φ = 3333 nm · 0,195 = <b>650 nm</b>.',mic:0,f:'ek'},
 {t:'600 chiziqli panjarada dog‘lar uzoqroq: 84,7 mm. Katta masofani <b>aniqroq</b> o‘lchash mumkin.',p:{N:600},f:['to','ek']},
 {t:'Endi A, B, D lazerlarning to‘lqin uzunligini <b>o‘zingiz o‘lchang</b> va xatolikni baholang.',p:{N:300,L:12},f:null}],
 ish:'Har lazer uchun kamida uch xil L da y₁ ni o‘lchang. λ ning o‘rtachasini va eng katta chetlanishni hisoblang. Panjarani almashtirib, natija o‘zgarmasligini tekshiring.',
 hyp:{a:'panjarada chiziqlar zichroq bo‘lsa',b:'birinchi maksimum',o:['markazdan uzoqlashadi','markazga yaqinlashadi','joyida qoladi']},
 q:[{t:'B lazerning to‘lqin uzunligi necha nm?',u:'nm',a:532,e:.025,s:'λ = d·sin(arctg(y₁/L)).',h:'Kamida uch o‘lchov o‘rtachasini oling.'},{t:'D lazer, N = 600, L = 20 cm. y₁ necha mm?',u:'mm',a:50.09,e:.03,s:'sin φ = 0,243, tg φ = 0,2505.',h:'O‘lchang.'},{t:'300 chiziqli panjaraning doimiysi necha µm?',u:'µm',a:3.333,e:.02,s:'d = 1/300 mm.',h:'1 mm ni chiziqlar soniga bo‘ling.'}],
 xul:'Uch lazer uchun λ ≈ 650, 532 va 405 nm chiqdi. Natija panjara va masofaga bog‘liq bo‘lmadi, demak, o‘lchanayotgan kattalik nurning o‘ziga tegishli. Zich panjara va katta L nisbiy xatoni kamaytiradi.',
 lim:'Lazer nuri panjaraga aniq tik tushadi, ekran tekis. Dog‘ markazini topishdagi xato 0,6 % deb olingan. Katta burchakda sin φ ≈ tg φ deb bo‘lmaydi, shuning uchun hisobda aniq formula ishlatiladi.',
 shot:{p:{L:20,N:300}},test:[[{L:20,N:300,la:650},'y',39.76],[{L:20,N:600,la:650},'y',84.75],[{L:20,N:600,la:405},'y',50.09],[{L:10,N:100,la:532},'y',5.328]]};
// ---------------- 6.4 ----------------
const SP={H:[[656.3,1],[486.1,.6],[434,.35],[410.2,.2]],He:[[447.1,.35],[471.3,.15],[492.2,.2],[501.6,.4],[587.6,1],[667.8,.55]],Na:[[498.3,.08],[568.8,.12],[589.3,1],[615.8,.1]],Hg:[[404.7,.4],[435.8,.75],[546.1,1],[578,.8]],Ne:[[585.2,.7],[594.5,.4],[609.6,.45],[614.3,.6],[633.4,.65],[640.2,1],[650.6,.6],[667.8,.3]]};
SP.X=[...SP.H.map(q=>[q[0],q[1]*.9]),...SP.He.map(q=>[q[0],q[1]*.6])];
const TC={H:0xff5a8c,He:0xffb46a,Na:0xffb300,Hg:0x9fc4ff,Ne:0xff4a22,X:0xff8a7a};
const IS=(p,l=p.l)=>{let v=.4;for(const [a,b] of SP[p.g])v+=100*b*Math.exp(-(((l-a)/2)**2));return v};
LABS['6-4']={t:'Spektroskop: moddaning barmoq izi',maq:'Gaz razryad naychasining nurini prizmali spektrometrda yoyib, chiziqlar joyini o‘lchaymiz va noma’lum gaz tarkibini topamiz.',nur:.5,
 sav:'Yulduzga bormasdan uning nimadan tuzilganini qanday bilamiz?',
 eq:[['hv','hv',-4.4,-1.2,14,0,.8],['nay','gastube',-2.35,.55,0,0,.72],['sp','spektr',.65,.35,0,0,.86],['mon','monitor',3.7,-1.2,-16,0,.95]],
 w:[['hv.T1','nay.T1','r',{air:1,up:.2,z:.5}],['hv.T2','nay.T2','b',{f:.8}],['sp.T1','mon.T1','b',{f:.5}]],
 cam:[-.1,3.6,10.2,-.05,1.1,-.2],nm:{hv:'Yuqori kuchlanish manbai',nay:'Gaz razryad naychasi',sp:'Prizmali spektrometr',mon:'Spektr ekrani'},eye:['mon'],place:'sp',
 p:{g:{t:'Naychadagi gaz',o:[['vodorod H','H'],['geliy He','He'],['natriy Na','Na'],['simob Hg','Hg'],['neon Ne','Ne'],['noma’lum yulduz','X']],v:'H'},l:{t:'O‘lchash chizig‘i (to‘lqin uzunligi)',u:'nm',a:400,b:700,s:1,v:550}},
 f:p=>({I:IS(p)}),rd:{I:['Yorug‘lik kuchi','nisb. birlik',1]},nz:{I:.01},rec:['I'],calc:[['ν = c/λ','10¹⁴ Hz',r=>2997.92/r.l,'n']],g:['l','I'],ser:'g',ind:'l',min:8,th:(l,p)=>IS({...p,l}),
 v:['gaz turi, o‘lchash chizig‘i','yorug‘lik kuchi','kollimator tirqishi, kuchlanish'],
 up(V,p,r){const o=r.on,c=TC[p.g];V.color('nay','plazma',c,{e:c,i:o?2.6:0,o:o?.75:.03});if(o)V.lamp('nay',c,3,5);else V.lamp('nay',c,0);V.lcd('hv',[['U',o?'4,0':'0,0','kV']],'r');V.ray('n',o?[[-1.2,1.16,.35],[.62,1.16,.35]]:null,.014,c,.8);if(o){const L=SP[p.g];L.slice(0,6).forEach((q,i)=>{const k=(q[0]-550)/150,a=.55-.16*k;V.ray('m'+i,[[.68,1.16,.35],[.68+1.75*Math.cos(a),1.16,.35+1.75*Math.sin(a)]],.008,parseInt(RGB(q[0]).map(v=>v.toString(16).padStart(2,'0')).join(''),16),.75)});for(let i=L.length;i<6;i++)V.ray('m'+i)}else for(let i=0;i<6;i++)V.ray('m'+i);
 V.paint('mon',(x,w,h)=>{x.fillStyle='#06090e';x.fillRect(0,0,w,h);const X=l=>24+(w-48)*(l-390)/320,Y0=62,Y1=170,B=h-52;x.fillStyle='#cfe0f0';x.font='700 22px Inter,Arial';x.textAlign='left';x.fillText({H:'Vodorod',He:'Geliy',Na:'Natriy bug‘i',Hg:'Simob bug‘i',Ne:'Neon',X:'Noma’lum yulduz'}[p.g],24,38);x.textAlign='right';x.fillStyle='#ffe14a';x.fillText('λ = '+p.l+' nm',w-24,38);x.fillStyle='#000';x.fillRect(24,Y0,w-48,Y1-Y0);if(o)for(let i=24;i<w-24;i++){const l=390+(i-24)/(w-48)*320,v=Math.min(1,IS(p,l)/60);if(v>.03){const c=RGB(l);x.fillStyle=`rgba(${c},${Math.pow(v,.55)})`;x.fillRect(i,Y0,1.2,Y1-Y0)}}x.strokeStyle='#22384f';x.fillStyle='#8fb0cc';x.font='600 16px Inter,Arial';x.textAlign='center';x.lineWidth=1;for(let l=400;l<=700;l+=50){x.beginPath();x.moveTo(X(l),Y1);x.lineTo(X(l),B);x.stroke();x.fillText(l,X(l),h-24)}if(o){x.strokeStyle='#8dffb0';x.lineWidth=2.5;x.beginPath();for(let l=390;l<=710;l+=.7){const y=B-(B-Y1-14)*Math.min(1.05,IS(p,l)/100);l===390?x.moveTo(X(l),y):x.lineTo(X(l),y)}x.stroke()}x.strokeStyle='#ffe14a';x.lineWidth=2;x.setLineDash([7,5]);x.beginPath();x.moveTo(X(p.l),Y0-8);x.lineTo(X(p.l),B);x.stroke();x.setLineDash([])},'spektr, λ = '+p.l+' nm')},
 mt:'elektron yuqori sathdan pastga tushib, foton chiqaradi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const L=SP[p.g],i=Math.floor(t/1.6)%L.length,q=L[i],u=(t/1.6)%1,c=`rgb(${RGB(q[0])})`,E=1240/q[0],Y=[290,110];MIC.line(x,[[60,Y[0]],[290,Y[0]]],'#a9c4e0',4);const yt=Y[0]-E*62;MIC.line(x,[[60,yt],[290,yt]],'#a9c4e0',4);MIC.tx(x,'quyi sath',110,Y[0]+22,'#a9c4e0',16);MIC.tx(x,'yuqori sath',116,yt-18,'#a9c4e0',16);const y=u<.35?yt:yt+(Y[0]-yt)*Math.min(1,(u-.35)/.15);MIC.dot(x,200,y,11,'#59c7ff');if(u>.45){const X=230+(u-.45)*620,P=[];for(let k=0;k<70;k++)P.push([X+k*1.6,(yt+Y[0])/2-16*Math.sin(k*1.6/(q[0]/46))*Math.sin(Math.PI*k/70)]);MIC.line(x,P,c,4)}MIC.tx(x,`λ = ${NF(q[0],1)} nm`,470,70,c,24);MIC.tx(x,`E = ${NF(E)} eV`,470,104,'#e8f1ff',20);MIC.cap(x,w,h,'Har chiziq atomdagi bitta sakrashga mos keladi')},
 demo:[{t:'Naychada siyrak <b>vodorod</b>. 4 kV kuchlanish berilsa, gaz nur chiqaradi.',p:{g:'H',l:656},on:false,f:['hv','nay']},
 {t:'Pushti nur prizmaga tushib, bir nechta <b>rangli chiziqqa</b> ajraldi. Kamalak kabi tutash emas!',on:true,f:['sp','mon']},
 {t:'O‘lchash chizig‘ini qizil chiziqqa qo‘ydik: <b>656 nm</b>. Bu vodorodning eng yorqin belgisi.',f:'mon'},
 {t:'Har chiziq atom ichidagi <b>bitta sakrash</b>. Atomlar har xil, sakrashlar ham har xil.',mic:1,f:null},
 {t:'Geliyda manzara butunlay boshqa: eng yorqini sariq, <b>588 nm</b>. Uni avval Quyoshda, keyin Yerda topishgan.',mic:0,p:{g:'He',l:588},f:['nay','mon']},
 {t:'Mana <b>noma’lum yulduz</b> nuri. Unda bir nechta gaz bor.',p:{g:'X',l:550},f:'mon'},
 {t:'Chiziqlarning joyini o‘lchab, yulduz tarkibini <b>o‘zingiz aniqlang</b>.',p:{g:'H',l:500},f:null}],
 ish:'Vodorod, geliy va yana ikki gazning eng yorqin chiziqlari joyini yozing. Keyin «noma’lum yulduz» chiziqlarini shu ro‘yxat bilan solishtiring.',
 hyp:{a:'naychadagi gaz almashtirilsa',b:'spektr chiziqlarining',o:['joyi o‘zgaradi','faqat yorqinligi o‘zgaradi','hech narsasi o‘zgarmaydi']},
 q:[{t:'Natriyning eng yorqin chizig‘i qayerda?',u:'nm',a:589.3,e:.005,s:'Ko‘cha natriy lampalari shu rangda.',h:'Chiziqni eng baland cho‘qqiga keltiring.'},{t:'Vodorodning ko‘k-yashil chizig‘i qayerda?',u:'nm',a:486.1,e:.006,s:'486 nm, vodorodning ikkinchi chizig‘i.',h:'480 va 495 nm orasini qarang.'},{t:'«Noma’lum yulduz»da nechta gaz bor?',u:'',a:2,e:.01,s:'Vodorod (656, 486, 434, 410) va geliy (588, 668, 502 …).',h:'Har chiziqni ro‘yxatdan qidiring.'}],
 xul:'Har gaz o‘ziga xos chiziqlar berdi: vodorod 656, 486, 434, 410 nm, geliy 588, 668, 502 nm. «Noma’lum yulduz» spektrida ikkalasining chiziqlari bor, demak, u vodorod va geliydan iborat. Quyosh ham asosan shu ikki gazdan tuzilgan.',
 lim:'Chiziqlar kengligi asbob aniqligi bilan (taxminan 3 nm) berilgan. Yorqinliklar nisbati taxminiy: u bosim va tokka bog‘liq. Natriy va simob naychalari haqiqatda avval qizdiriladi.',
 shot:{p:{g:'H',l:656}},test:[[{g:'H',l:656},'I',98.2,.02],[{g:'Na',l:589},'I',98.2,.02],[{g:'H',l:550},'I',.4,.02],[{g:'X',l:588},'I',58,.03]]};
// ---------------- 6.5 ----------------
const ML=p=>{const c=a=>Math.cos(a*Math.PI/180)**2;return 400*(p.m==='yoq'?c(p.a):c(45)*c(p.a-45))+1};
LABS['6-5']={t:'Malyus qonuni',maq:'Ikki polyaroid orasidagi burchakni o‘zgartirib, o‘tgan yorug‘likni o‘lchaymiz. Keyin oraga uchinchisini qo‘yib, hayratlanarli natijani tekshiramiz.',nur:.42,
 sav:'Ikki shaffof plyonka birga nega butunlay qorong‘i bo‘lib qoladi?',
 eq:[E('rl','rail',0),E('lp','spot',-3.1),E('p1','polar',-1.3),E('p3','polar',.2),E('p2','polar',1.6),E('dt','fsens',3.0),['am','lyuks',3.45,1.15,-16]],w:[['dt.T1','am.T1','s',{f:.2}]],
 cam:CAM,nm:{rl:'Optik reyka',lp:'Tabiiy yorug‘lik manbai',p1:'Polyarizator',p2:'Analizator',p3:'Uchinchi polyaroid (45°)',dt:'Yorug‘lik datchigi',am:'Lyuksmetr'},eye:['am'],place:'dt',
 p:{a:{t:'Analizator burchagi α',u:'°',a:0,b:180,s:5,v:0},m:{t:'Oradagi uchinchi polyaroid (45°)',o:[['yo‘q','yoq'],['bor','bor']],v:'yoq'}},
 f:p=>({E:ML(p)}),rd:{E:['Yoritilganlik','lx',0]},nz:{E:.006},rec:['E'],calc:[['cos²α','',r=>Math.cos(r.a*Math.PI/180)**2,'c']],g:['a','E'],ser:'m',ind:'a',min:10,th:(a,p)=>ML({...p,a}),
 v:['burchak α','yoritilganlik E','lampa, masofalar'],
 up(V,p,r){const o=r.on;V.o.p3.visible=p.m==='bor'||!!V.nw;const R=(id,a)=>{const g=V.part(id,'rot');if(g)g.rotation.x=a*Math.PI/180};R('p1',0);R('p2',p.a);R('p3',45);V.color('lp','kolba',0xfff6e0,{e:0xffe2b0,i:o?5:0});V.lcd('am',[['E',o?NF(r.E,0):'0','lx']],'g');const i1=.5,m=p.m==='bor',i2=m?.25:.5,i3=(r.E||0)/800;V.ray('a',o?[at(-2.8),at(-1.35)]:null,.05,0xfff0c8,.8);V.ray('b',o?[at(-1.25),at(m?.15:1.55)]:null,.04,0xfff0c8,.45);V.ray('d',o&&m?[at(.25),at(1.55)]:null,.035,0xfff0c8,.28);V.ray('c',o&&i3>.004?[at(1.65),at(2.84)]:null,.035,0xfff0c8,Math.min(.45,.08+i3*.8))},
 mt:'polyaroid faqat o‘z o‘qi bo‘ylab tebranishni o‘tkazadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const cy=160,P=(X,a,n)=>{x.strokeStyle='#a9c4e0';x.lineWidth=3;x.beginPath();x.ellipse(X,cy,30,86,0,0,7);x.stroke();const s=Math.sin(a),c=Math.cos(a);MIC.line(x,[[X-26*s,cy+80*c],[X+26*s,cy-80*c]],'#ff8a7a',4);MIC.tx(x,n,X,cy+112,'#a9c4e0',17)};const V=(X,a,A,col)=>{const s=Math.sin(a),c=Math.cos(a),q=A*Math.sin(t*5);MIC.line(x,[[X-24*s*A,cy+70*c*A],[X+24*s*A,cy-70*c*A]],'#38506f',2);MIC.dot(x,X+24*s*q,cy-70*c*q,7,col)};const a=p.a*Math.PI/180;for(let k=0;k<6;k++)MIC.line(x,[[60-14*Math.sin(k*.52),cy-60*Math.cos(k*.52)],[60+14*Math.sin(k*.52),cy+60*Math.cos(k*.52)]],'#ffe9a8',2);const m=p.m==='bor';P(150,0,'0°');V(m?230:270,0,1,'#ffe14a');let A=Math.cos(a);if(m){P(310,Math.PI/4,'45°');V(370,Math.PI/4,.707,'#ffe14a');A=.707*Math.cos(a-Math.PI/4)}P(m?440:400,a,p.a+'°');V(540,a,Math.abs(A),'#8dffb0');MIC.cap(x,w,h,`O‘tgan tebranish amplitudasi ${NF(Math.abs(A))}, energiyasi ${NF(A*A)} qismi`)},
 demo:[{t:'Lampa nurida elektr maydon <b>hamma yo‘nalishda</b> tebranadi. Birinchi polyaroid faqat vertikal tebranishni o‘tkazadi.',p:{a:0,m:'yoq'},on:true,f:['lp','p1']},
 {t:'Ikkinchisi parallel (0°): nur bemalol o‘tdi. Lyuksmetr <b>401 lx</b> ko‘rsatyapti.',f:['p2','am']},
 {t:'60° ga burdik: <b>101 lx</b>. Burchak uchdan ikki, yorug‘lik esa 4 marta kamaydi.',p:{a:60},f:['p2','am']},
 {t:'O‘qlar 90° bo‘lsa, deyarli <b>qorong‘i</b>: 1 lx.',p:{a:90},f:['p2','am']},
 {t:'Polyaroid tebranishning faqat o‘z o‘qi bo‘yicha qismini, ya’ni E·cos α ni o‘tkazadi. Energiya esa <b>cos²α</b> ga proporsional.',mic:1,f:null},
 {t:'Hayratli joyi: oraga yana bitta polyaroid qo‘ysak, yorug‘lik <b>ko‘payadi</b>! 1 dan 101 lx gacha.',mic:0,p:{m:'bor'},f:['p3','am']},
 {t:'Burchakni 0 dan 180° gacha o‘zgartirib, qonunni <b>o‘zingiz tekshiring</b>. Uchinchi polyaroid sirini ham oching.',p:{a:0,m:'yoq'},f:null}],
 ish:'Uchinchi polyaroidsiz α ni 0 dan 180° gacha 15–20° qadam bilan o‘zgartirib, E ni yozing. Keyin uchinchisini qo‘yib, takrorlang.',
 hyp:{a:'o‘qlar orasidagi burchak 0 dan 60° ga o‘zgarsa',b:'o‘tgan yorug‘lik',o:['2 marta kamayadi','4 marta kamayadi','butunlay yo‘qoladi']},
 q:[{t:'α = 30° da E necha lx?',u:'lx',a:301,e:.03,s:'400·cos²30° + 1.',h:'O‘lchang.'},{t:'Yorug‘lik roppa-rosa 2 marta kamayadigan burchak (0–90°)?',u:'°',a:45,e:.03,s:'cos²45° = 0,5.',h:'200 lx atrofini qidiring.'},{t:'Uchinchi polyaroid bor. E eng katta bo‘lgan α (0–90°) qaysi?',u:'°',a:45,e:.03,s:'Analizator oradagisi bilan parallel bo‘lganda.',h:'g‘ grafigidagi cho‘qqini toping.'.replace('g‘ grafigidagi','Grafikdagi')}],
 xul:'E(α) grafigi cos²α shaklida chiqdi: 0° da 401, 45° da 201, 60° da 101, 90° da 1 lx. Oraga 45° li polyaroid qo‘yilganda 90° da ham 101 lx o‘tdi, chunki u tebranish yo‘nalishini burib beradi. Faqat ko‘ndalang to‘lqin shunday qutblanadi.',
 lim:'Polyaroidlar ideal, qoldiq yorug‘lik 1 lx (xonadagi fon). Haqiqiy plyonka parallel holatda ham nurning bir qismini yutadi. Lampa uzluksiz bir xil yonadi.',
 shot:{p:{a:60}},test:[[{a:0,m:'yoq'},'E',401],[{a:60,m:'yoq'},'E',101],[{a:90,m:'yoq'},'E',1],[{a:90,m:'bor'},'E',101]]};
// ---------------- 6.6 ----------------
const EM={qora:.95,oq:.92,xira:.35,yalt:.05},RT={qora:-90,oq:180,xira:90,yalt:0};
const RL=p=>EM[p.y]*5.67e-8*((p.T+273.15)**4-293.15**4);
LABS['6-6']={t:'Lesli kubi va termovizor',maq:'Bir xil haroratli kubning to‘rt xil yuzi qancha infraqizil nur chiqarishini datchik va termovizor bilan o‘lchaymiz.',
 sav:'Bir xil issiq ikki yuzadan biri nega ikkinchisidan 19 marta ko‘p nur chiqaradi?',
 eq:[['kub','leslie',-.9,.1],['ir','irsens',1.35,.1,0,.0],['am','dmm',3.0,.35,-14],['psu','psu',-4.1,-1,12],['mon','monitor',1.1,-1.9,-4,0,.95]],
 w:[['psu.T1','kub.T1','r',{f:.6}],['psu.T2','kub.T2','b',{f:.8}],['ir.T1','am.T1','s',{f:.5}]],
 cam:[-.3,3.5,9,-.3,1.15,-.2],nm:{kub:'Lesli kubi (to‘rt xil yuzli)',ir:'Infraqizil datchik',am:'O‘lchagich',psu:'Isitgich manbai',mon:'Termovizor ekrani'},eye:['mon','am'],place:'ir',
 p:{y:{t:'Datchikka qaragan yuz',o:[['qora bo‘yoq','qora'],['oq bo‘yoq','oq'],['xira metall','xira'],['yaltiroq metall','yalt']],v:'qora'},T:{t:'Kub harorati',u:'°C',a:30,b:100,s:5,v:90}},
 f:p=>({M:RL(p)}),rd:{M:['Sof nurlanish','W/m²',1]},nz:{M:.01},rec:['M'],calc:[['T⁴','10⁹ K⁴',r=>(r.T+273.15)**4/1e9,'q'],['λ_max = b/T','µm',r=>2898/(r.T+273.15),'w']],g:['T','M'],ser:'y',ind:'T',min:7,th:(T,p)=>RL({...p,T}),
 v:['yuza turi yoki harorat T','nurlanish M','masofa, xona harorati 20 °C'],
 up(V,p,r){const g=V.part('kub','rot');if(g)g.rotation.y=-RT[p.y]*Math.PI/180;V.lcd('am',[['M',r.on?NF(r.M,0):'0','W/m²']],'g');V.lcd('psu',[['T',r.on?p.T:'20','°C']],'r');const k=r.on?Math.min(1,r.M/650):0;V.ray('n',k>.004?[[-.2,.9,.1],[1.0,.9,.1]]:null,.02+.05*k,0xff5a2a,.15+.55*k);
 V.paint('mon',(x,w,h)=>{const J=v=>{v=Math.max(0,Math.min(1,v));const S=[[10,8,40],[70,15,110],[170,30,100],[235,95,40],[250,190,60],[255,250,220]],i=Math.min(4,Math.floor(v*5)),f=v*5-i;return S[i].map((a,j)=>Math.round(a+(S[i+1][j]-a)*f))};x.fillStyle=`rgb(${J(.06)})`;x.fillRect(0,0,w,h);const app=y=>{const W=EM[y]*(p.T+273.15)**4+(1-EM[y])*293.15**4;return Math.pow(W,.25)-273.15};const T0=20,T1=100,N=y=>.06+.9*(app(y)-T0)/(T1-T0),o=r.on,F=['qora','oq','xira','yalt'],nn={qora:'qora',oq:'oq',xira:'xira',yalt:'yaltiroq'};F.forEach((y,i)=>{const X=30+i*128,c=o?J(N(y)):J(.07);x.fillStyle=`rgb(${c})`;x.fillRect(X,86,116,150);x.fillStyle='#fff';x.font='700 22px Inter,Arial';x.textAlign='center';x.fillText(o?NF(app(y),0)+'°':'20°',X+58,170);x.font='600 18px Inter,Arial';x.fillText(nn[y],X+58,262);if(y===p.y){x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(X-4,82,124,158)}});x.textAlign='left';x.font='700 22px Inter,Arial';x.fillText('Termovizor ko‘rsatgan harorat',30,46);for(let i=0;i<220;i++){x.fillStyle=`rgb(${J(1-i/220)})`;x.fillRect(w-66,70+i,26,1.5)}x.font='600 15px Inter,Arial';x.fillText('100°',w-72,60);x.fillText('20°',w-66,310);x.font='600 18px Inter,Arial';x.fillText('Kubning haqiqiy harorati: '+(o?p.T:20)+' °C, hamma yuzda bir xil',30,330)},'termovizor')},
 mt:'qizigan jism zarralari infraqizil to‘lqin tarqatadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const e=EM[p.y],T=p.T,c={qora:'#1c1c1e',oq:'#f1f0ea',xira:'#8d949b',yalt:'#dfe6ea'}[p.y];x.fillStyle='#7a3b22';x.fillRect(0,0,170,h);x.fillStyle=c;x.fillRect(170,0,26,h);for(let i=0;i<5;i++)for(let j=0;j<8;j++){const k=T/38;MIC.dot(x,22+i*33+Math.sin(t*9+i*3+j)*k,24+j*42+Math.cos(t*8+j*2+i)*k,9,'#ff9a5c')}const n=Math.max(1,Math.round(e*7));for(let i=0;i<n;i++){const y=34+i*(250/Math.max(1,n-1)||0)+(n===1?120:0),P=[];for(let k=0;k<=150;k++){const X=k*2.4;P.push([206+X,y+11*Math.sin(X/16-t*6)*Math.min(1,k/12)])}MIC.line(x,P,'#ff6a3a',2+T/50)}MIC.cap(x,w,h,`Bu yuza qora jism nurining ${NF(e*100,0)} foizini chiqaradi`)},
 demo:[{t:'Kub ichidan bir tekis isitiladi. Uning to‘rt yuzi har xil: <b>qora, oq, xira va yaltiroq</b>.',p:{y:'qora',T:90},on:false,f:['kub','psu']},
 {t:'Kub 90 °C. Datchik qora yuzga qaragan: <b>539 W/m²</b>.',on:true,f:['ir','am']},
 {t:'Oq yuz: <b>522 W/m²</b>. Ko‘zga qora va oq keskin farq qiladi, infraqizilda esa deyarli bir xil!',p:{y:'oq'},f:['am','mon']},
 {t:'Yaltiroq yuz atigi <b>28 W/m²</b> beradi. Termovizor uni deyarli sovuq deb o‘ylaydi, qo‘l tekkizsangiz esa kuyasiz.',p:{y:'yalt'},f:['am','mon']},
 {t:'Harorat hamma yuzda teng. Farq yuzaning <b>nur chiqarish qobiliyatida</b>.',mic:1,f:null},
 {t:'Shuning uchun termosning ichi yaltiroq, sovitgich radiatori esa <b>qora</b> bo‘ladi.',mic:0,p:{y:'qora'},f:'mon'},
 {t:'Haroratni o‘zgartirib, nurlanish T⁴ ga bog‘liqligini <b>o‘zingiz tekshiring</b>.',p:{T:40},f:null}],
 ish:'Qora yuzda haroratni 30 dan 100 °C gacha oshirib, M ni yozing. Keyin 90 °C da to‘rt yuzni solishtiring.',
 hyp:{a:'harorat 40 dan 80 °C ga ko‘tarilsa',b:'nurlanish',o:['2 marta ortadi','2 martadan ko‘p ortadi','o‘zgarmaydi']},
 q:[{t:'100 °C da qora yuzning sof nurlanishini toping.',u:'W/m²',a:RL({y:'qora',T:100}),e:.03,s:'εσ(T⁴ − T₀⁴).',h:'O‘lchang.'},{t:'90 °C da qora yuz yaltirog‘idan necha marta ko‘p nur chiqaradi?',u:'marta',a:19,e:.05,s:'0,95/0,05.',h:'Ikki ko‘rsatkichni bo‘ling.'},{t:'90 °C li jism nurining eng kuchli to‘lqin uzunligi necha µm?',u:'µm',a:7.98,e:.03,s:'Vin qonuni: 2898/363.',h:'Hisob ustuniga qarang.'}],
 xul:'Bir xil haroratda qora yuz 539, oq yuz 522, yaltiroq yuz 28 W/m² chiqardi. Demak, infraqizil nurlanish ko‘zga ko‘ringan rangga emas, yuzaning turiga bog‘liq. Harorat ortganda nurlanish T⁴ bo‘yicha tez o‘sadi.',
 lim:'Yuzalar nur chiqarish koeffitsiyenti haroratga bog‘liq emas deb olingan: 0,95; 0,92; 0,35; 0,05. Havo konveksiyasi datchikka ta’sir qilmaydi. Termovizor oynasida yuzlar tushunarli bo‘lishi uchun yonma-yon ko‘rsatilgan.',
 shot:{p:{y:'qora',T:90}},test:[[{y:'qora',T:90},'M',538.9],[{y:'yalt',T:90},'M',28.36],[{y:'oq',T:90},'M',521.9],[{y:'qora',T:30},'M',57.1,.01]]};
// ---------------- 6.7 ----------------
const LX=p=>p.I*Math.cos(p.f*Math.PI/180)/(p.R*.01)**2;
LABS['6-7']={t:'Yoritilganlik qonuni',maq:'Lampadan har xil masofada va burchakda yoritilganlikni lyuksmetr bilan o‘lchaymiz.',nur:.42,
 sav:'Stol lampasini ikki baravar yaqinlashtirsak, kitob necha marta yorug‘ bo‘ladi?',
 eq:[E('rl','rail',0),E('lp','bulb',-3.0),E('dt','fsens',1),['am','lyuks',3.45,1.15,-16]],w:[['dt.T1','am.T1','s',{f:.3}]],
 cam:CAM,nm:{rl:'Optik reyka',lp:'Sinov lampasi',dt:'Yorug‘lik datchigi',am:'Lyuksmetr'},eye:['am'],place:'dt',
 p:{R:{t:'Masofa R',u:'cm',a:20,b:65,s:5,v:40},f:{t:'Datchik burilish burchagi φ',u:'°',a:0,b:80,s:5,v:0},I:{t:'Yorug‘lik kuchi I',u:'cd',a:10,b:60,s:10,v:40}},
 f:p=>({E:LX(p)}),rd:{E:['Yoritilganlik','lx',0]},nz:{E:.01},rec:['E'],calc:[['1/R²','1/m²',r=>1e4/r.R**2,'q'],['I = E·R²/cos φ','cd',r=>r.E*(r.R*.01)**2/Math.cos(r.f*Math.PI/180),'i']],g:['R','E'],ind:'R',min:8,th:(R,p)=>LX({...p,R}),
 v:['masofa R, burchak φ yoki yorug‘lik kuchi I','yoritilganlik E','xona qorong‘iligi'],
 up(V,p,r){const o=r.on,s=-3+p.R/10+.17;put(V,'dt',s);V.o.dt.rotation.y=TH+p.f*Math.PI/180;V.wdirty=1;V.color('lp','kolba',0xf6f4ec,{e:0xffdca0,i:o?1+p.I/12:0});V.lamp('lp',0xffdca0,o?p.I*.35:0,9);V.lcd('am',[['E',o?NF(r.E,0):'0','lx']],'g');for(const q of[-1,0,1])V.ray('r'+q,o?[at(-2.72,1.45,q*.05),at(s-.2,1.35+q*.0,q*.14)]:null,.008,0xffe2a0,.45)},
 mt:'bir xil oqim tobora katta yuzaga taqsimlanadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const X0=60,cy=160,S=q=>X0+q*4.4*2;x.fillStyle='#ffe9a822';x.beginPath();x.moveTo(X0,cy);x.lineTo(S(62),cy-124);x.lineTo(S(62),cy+124);x.fill();MIC.dot(x,X0,cy,15,'#ffe14a');[[20,1],[40,2],[60,3]].forEach(([q,n])=>{const X=S(q),k=40*n;x.strokeStyle='#ffe14a';x.lineWidth=2;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(X-8+i*16/n,cy-k+0);x.lineTo(X-8+i*16/n,cy+k);x.stroke();x.beginPath();x.moveTo(X-8,cy-k+i*2*k/n);x.lineTo(X+8,cy-k+i*2*k/n);x.stroke()}MIC.tx(x,`${q} cm: ${n*n} yuza`,X-10,cy+k+20>h-60?h-62:cy+k+20,'#a9c4e0',16)});MIC.cap(x,w,h,'Masofa 3 marta ortsa, yuza 9 marta, yoritilganlik 9 marta kam')},
 demo:[{t:'Lampaning yorug‘lik kuchi 40 cd. Datchik undan 20 cm narida: <b>1000 lx</b>.',p:{R:20,f:0,I:40},on:true,f:['lp','dt','am']},
 {t:'40 cm ga surdik: <b>250 lx</b>. Masofa 2 marta ortdi, yorug‘lik 4 marta kamaydi.',p:{R:40},f:['dt','am']},
 {t:'Bir xil yorug‘lik oqimi uzoqda <b>kattaroq yuzaga</b> yoyiladi: 2² = 4, 3² = 9.',mic:1,f:null},
 {t:'Endi datchikni 60° ga burdik: <b>125 lx</b>. Nur qiya tushsa, yana kengroq yoyiladi: E ∝ cos φ.',mic:0,p:{f:60},f:['dt','am']},
 {t:'Shuning uchun qishda Quyosh past turganda yer <b>kam isiydi</b>.',f:'dt'},
 {t:'Stol lampasi kitobga tik va yaqin tushsa, kamroq quvvat bilan <b>300 lx</b> me’yorga erishasiz.',p:{f:0,R:35},f:'am'},
 {t:'E(R) grafigini quring va lampaning yorug‘lik kuchini <b>o‘zingiz tekshiring</b>.',p:{R:20},f:null}],
 ish:'φ = 0 da masofani 20 dan 65 cm gacha oshirib, E ni yozing. Keyin R = 40 cm da burchakni o‘zgartiring. E·R² doimiymi?',
 hyp:{a:'masofa 3 marta ortsa',b:'yoritilganlik',o:['3 marta kamayadi','9 marta kamayadi','6 marta kamayadi']},
 q:[{t:'I = 40 cd, R = 50 cm, φ = 0. E necha lx?',u:'lx',a:160,e:.03,s:'40/0,25.',h:'O‘lchang.'},{t:'Yoritilganlik 2 marta kamayadigan burchak qancha?',u:'°',a:60,e:.03,s:'cos 60° = 0,5.',h:'Burchakni oshirib boring.'},{t:'60 cd li lampa kitobga 300 lx berishi uchun necha cm da tursin?',u:'cm',a:44.7,e:.04,s:'R = √(I/E).',h:'60/R² = 300.'}],
 xul:'Masofa 20 dan 40 cm ga ortganda E 1000 dan 250 lx ga tushdi, E·R² ko‘paytmasi esa doim 40 cd ga teng chiqdi. Burchak 60° bo‘lganda yoritilganlik 2 marta kamaydi. Demak, E = I cos φ / R².',
 lim:'Lampa nuqtaviy manba deb olingan. 20 cm dan yaqinda bu taxmin buziladi, chunki kolba o‘lchami masofaga yaqinlashadi. Devorlardan qaytgan yorug‘lik hisobga olinmagan.',
 shot:{p:{R:40}},test:[[{R:20,f:0,I:40},'E',1000],[{R:40,f:0,I:40},'E',250],[{R:40,f:60,I:40},'E',125],[{R:50,f:0,I:10},'E',40]]};
})();
})();
(()=>{(()=>{
const G=b=>1/Math.sqrt(1-b*b);
// ---------------- 7.1 ----------------
LABS['7-1']={t:'Yorug‘lik soati: vaqtning sekinlashishi',maq:'Kompyuter modeli yordamida raketadagi va Yerdagi soatni solishtirib, vaqt necha marta sekinlashishini tezlikka bog‘lab o‘lchaymiz.',
 sav:'Raketadagi 1 soat Yerda 7 soat bo‘lishi mumkinmi?',
 eq:[['mon','monitor',0,-.9,0,0,1.15],['r','kristall',-3.3,.2,16],['y','kristall',3.3,.2,-16]],
 w:[['r.T1','mon.T1','b',{f:-.3}],['y.T1','mon.T1','b',{f:-.4}]],
 cam:[0,2.9,8.8,0,1.45,-.3],nm:{mon:'Model ekrani',r:'Raketa soati',y:'Yer soati'},eye:['mon','r','y'],place:'y',
 p:{b:{t:'Raketa tezligi (c ulushida)',u:'c',a:0,b:.99,s:.01,v:.6},t0:{t:'Raketa soatida o‘tgan vaqt τ₀',u:'s',a:1,b:20,s:1,v:10}},
 f:p=>({T:p.t0*G(p.b)}),rd:{T:['Yer soatida o‘tgan vaqt τ','s',2]},nz:{T:.003},rec:['T'],calc:[['γ = τ/τ₀','marta',r=>r.T/r.t0,'g'],['√(1−β²)','',r=>Math.sqrt(1-r.b*r.b),'s']],g:['b','T'],ind:'b',min:8,th:(b,p)=>p.t0*G(b),
 v:['raketa tezligi β','Yer soatidagi vaqt τ','raketa soatidagi vaqt τ₀'],
 up(V,p,r){V.p7=[p,r];V.lcd('r',[['τ₀',r.on?NF(p.t0,2):'0,00','s']],'b');V.lcd('y',[['τ',r.on?NF(r.T,2):'0,00','s']],'g');this.dr(V)},
 dr(V){const [p,r]=V.p7,t=V.t7||0;V.paint('mon',(x,w,h)=>{x.fillStyle='#070d18';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle='#ffffff'+['30','60','99'][i%3];x.fillRect((i*97)%w,(i*61)%h,2,2)}x.fillStyle='#cfe0f0';x.font='700 20px Inter,Arial';x.textAlign='center';x.fillText('Kosmonavt ko‘radi',130,34);x.fillText('Yerdagi kuzatuvchi ko‘radi',430,34);const Y0=80,Y1=290,H=Y1-Y0;const mir=X=>{x.fillStyle='#a9c4e0';x.fillRect(X-34,Y0-10,68,8);x.fillRect(X-34,Y1+2,68,8)};const tri=q=>{q=q%2;return q<1?q:2-q};mir(130);const g=G(p.b),T=r.on?t*.9:0,a=T*1.0,u=Y1-H*tri(a);x.strokeStyle='#ffe14a88';x.lineWidth=3;x.beginPath();x.moveTo(130,Y0);x.lineTo(130,Y1);x.stroke();x.fillStyle='#ffe14a';x.beginPath();x.arc(130,u,9,0,7);x.fill();const q=(T/g)%4,sx=Math.min(75,H*p.b*g*.5)*1.0,X=k=>270+sx*k;mir(X(q));x.beginPath();x.moveTo(X(0),Y1);for(let k=1;k<=Math.floor(q);k++)x.lineTo(X(k),k%2?Y0:Y1);x.lineTo(X(q),Y1-H*tri(q));x.stroke();x.beginPath();x.arc(X(q),Y1-H*tri(q),9,0,7);x.fill();x.fillStyle='#8dffb0';x.font='700 22px Inter,Arial';x.fillText('β = '+NF(p.b)+'   γ = '+NF(g),w/2,h-28)},'γ = '+NF(G(p.b)))},
 spin(V,p,r,dt){V.t7=(V.t7||0)+dt;V.k7=(V.k7||0)+dt;if(r.on&&V.k7>.06){V.k7=0;this.dr(V)}},
 mt:'nur qiya yo‘lda uzunroq masofa bosadi, tezligi esa o‘zgarmaydi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const X=70,Y=270,H=200,b=p.b,L=Math.min(440,H*b*G(b)),k=L/(H*b*G(b)||1);MIC.line(x,[[X,Y],[X,Y-H]],'#59c7ff',4);MIC.line(x,[[X,Y-H],[X+L,Y-H]],'#ff9a5c',4);MIC.line(x,[[X,Y],[X+L,Y-H]],'#ffe14a',5);MIC.tx(x,'c·τ₀',X-30,Y-H/2,'#59c7ff',20);MIC.tx(x,'υ·τ',X+L/2+10,Y-H-20,'#ff9a5c',20);MIC.tx(x,'c·τ',X+L/2+44,Y-H/2+24,'#ffe14a',22);MIC.tx(x,'(cτ)² = (cτ₀)² + (υτ)²',430,236,'#e8f1ff',21);const u=(t*.4)%1;MIC.dot(x,X+L*u,Y-H*u,9,'#fff');MIC.cap(x,w,h,'Pifagor teoremasidan: τ = τ₀ / √(1 − β²)')},
 demo:[{t:'<b>Yorug‘lik soati</b>: ikki ko‘zgu orasida nur yuradi, har borib-qaytish bitta «tiq». Raketa hozir tinch turibdi.',p:{b:0,t0:10},on:true,f:['mon']},
 {t:'Tinch turganda ikki soat bir xil: <b>10,00 s</b> va 10,00 s.',f:['r','y']},
 {t:'Raketa 0,6c bilan uchdi. Kosmonavt nurni tik yuradi deydi, Yerdan qaraganda esa u <b>qiya va uzunroq</b> yo‘lda.',p:{b:.6},f:'mon'},
 {t:'Nur tezligi hamma uchun bir xil. Demak, uzunroq yo‘lga ko‘proq vaqt ketadi: Yerda <b>12,50 s</b>.',mic:1,f:null},
 {t:'0,87c da Yer soati <b>20,28 s</b> ko‘rsatdi: raketadagi vaqt 2 marta sekin.',mic:0,p:{b:.87},f:['r','y']},
 {t:'0,99c da farq <b>7 marta</b>. Tezlatkichdagi zarralarda bu har kuni kuzatiladi.',p:{b:.99},f:['r','y']},
 {t:'Tezlikni o‘zgartirib, γ(β) grafigini <b>o‘zingiz quring</b>. Qaysi tezlikdan boshlab ta’sir sezilarli?',p:{b:0},f:null}],
 ish:'τ₀ = 10 s da β ni 0 dan 0,99 gacha o‘zgartirib, Yer vaqtini yozing. 0,8 dan keyin qadamni maydalashtiring.',
 hyp:{a:'raketa tezligi 0,5c dan 0,99c ga ortsa',b:'Yer soatidagi vaqt',o:['taxminan 2 marta ortadi','taxminan 6 marta ortadi','o‘zgarmaydi']},
 q:[{t:'β = 0,8 da γ nechaga teng?',u:'marta',a:1.6667,e:.02,s:'1/√(1 − 0,64) = 1/0,6.',h:'Hisob ustuniga qarang.'},{t:'Raketada 20 s o‘tdi, β = 0,95. Yerda necha soniya?',u:'s',a:64.05,e:.02,s:'20 · 3,203.',h:'τ₀ ni 20 s qiling.'},{t:'γ = 2 bo‘ladigan β ni toping.',u:'',a:.866,e:.015,s:'√(1 − 1/4).',h:'0,86 va 0,87 ni solishtiring.'}],
 xul:'0,1c da farq atigi 0,5 %, 0,6c da 25 %, 0,99c da esa 7 marta chiqdi. Yer soatidagi vaqt τ = τ₀/√(1 − β²) qonuni bilan ortadi. Kundalik tezliklarda ta’sir sezilmaydi, lekin sun’iy yo‘ldosh soatlarida hisobga olinadi.',
 lim:'Bu haqiqiy raketa emas, nisbiylik formulasiga asoslangan kompyuter modeli. Raketa to‘g‘ri chiziqli tekis uchadi, gravitatsiya hisobga olinmagan. Ekranda masshtab shartli.',
 shot:{p:{b:.6}},test:[[{b:0,t0:10},'T',10],[{b:.6,t0:10},'T',12.5],[{b:.8,t0:3},'T',5],[{b:.99,t0:10},'T',70.888]]};
// ---------------- 7.2 ----------------
const BE=K=>Math.sqrt(1-1/(1+K/.511)**2),TB=p=>8.4/(BE(p.K)*.299792458);
LABS['7-2']={t:'Tezlik chegarasi: Bertotssi tajribasi',maq:'Elektronlarga tobora ko‘p energiya berib, 8,4 m yo‘lni bosish vaqtini o‘lchaymiz va Nyuton formulasi bilan solishtiramiz.',
 sav:'Zarraga cheksiz energiya bersak, uning tezligi ham cheksiz ortadimi?',
 eq:[['tz','vakt',-1.2,-.5],['psu','psu',-3.9,1.35,20,0,.75],['osc','scope',2.8,-.9,-14]],
 w:[['psu.T1','tz.T3','r',{f:.2}],['tz.T1','osc.T1','y',{air:1,up:.5}],['tz.T2','osc.T2','b',{f:.2}]],
 cam:[-.2,3.3,9.4,-.2,1.05,-.1],nm:{tz:'Elektron tezlatkich va uchish nayi',psu:'Tezlatkich boshqaruvi',osc:'Ossillograf'},eye:['osc','psu'],place:'osc',
 p:{K:{t:'Elektron kinetik energiyasi',u:'MeV',a:.1,b:15,s:.1,v:.5}},
 f:p=>({t:TB(p)}),rd:{t:['Uchish vaqti','ns',2]},nz:{t:.006},rec:['t'],calc:[['υ/c (o‘lchov)','',r=>8.4/r.t/.299792458,'v'],['υ/c (Nyuton)','',r=>Math.sqrt(2*r.K/.511),'n']],g:['K','v'],ind:'K',min:8,th:K=>BE(K),
 v:['kinetik energiya','uchish vaqti','yo‘l uzunligi 8,4 m'],
 up(V,p,r){const o=r.on;V.lcd('psu',[['K',o?NF(p.K,1):'0,0','MeV']],'b');const G=(u,c,A)=>A*Math.exp(-(((u-c)/.1)**2));V.scope('osc',{tr:o?[['#ffd84a',u=>.8+G(u,1,2.2)],['#59c7ff',u=>-2.4+G(u,1+r.t/7,2.2)]]:[['#ffd84a',u=>.8],['#59c7ff',u=>-2.4]],tx:[['#ffd84a',o?'Δt = '+NF(r.t,1)+' ns':'kutish'],['#e8f1ff','7 ns/kat']]})},
 mt:'energiya ortgani sari tezlik c ga yaqinlashadi, lekin undan oshmaydi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const X=k=>70+k/8*500,Y=v=>285-v/2.2*240,P=[],Q=[];MIC.line(x,[[70,30],[70,285],[590,285]],'#5c7da0',3);for(let k=0;k<=8;k+=.05){P.push([X(k),Y(k?BE(k*.511):0)]);const n=Math.sqrt(2*k);if(n<2.15)Q.push([X(k),Y(n)])}MIC.line(x,[[70,Y(1)],[590,Y(1)]],'#ff8a7a',2,[8,6]);MIC.line(x,Q,'#a9c4e0',3,[4,6]);MIC.line(x,P,'#ffe14a',4);MIC.tx(x,'υ = c',560,Y(1)-14,'#ff8a7a',18);MIC.tx(x,'Nyuton',X(2.2)+46,Y(2.05),'#a9c4e0',18);const k=Math.min(8,p.K/.511);MIC.dot(x,X(k),Y(BE(p.K)),9+2*Math.sin(t*5),'#8dffb0');MIC.tx(x,'energiya, m₀c² birligida',330,306,'#a9c4e0',15);MIC.cap(x,w,h,`K = ${NF(p.K,1)} MeV: υ = ${NF(BE(p.K),3)} c`)},
 demo:[{t:'Tezlatkich elektronlarga energiya beradi. Ular uzun vakuum naydan uchib o‘tadi, boshida va oxirida <b>datchik</b> bor.',p:{K:.5},on:false,f:['tz','psu']},
 {t:'0,5 MeV: ikki signal orasi <b>32,5 ns</b>. Yo‘l 8,4 m, demak, tezlik 0,86c.',on:true,f:'osc'},
 {t:'Energiyani 2 marta oshirdik: 1 MeV. Nyutonga ko‘ra tezlik 1,4 marta ortib, c dan o‘tib ketishi kerak edi. Chiqqani <b>0,94c</b>.',p:{K:1},f:'osc'},
 {t:'15 MeV: energiya 15 marta ko‘p, vaqt esa <b>28,0 ns</b>. Tezlik deyarli o‘zgarmadi: 0,999c.',p:{K:15},f:['osc','psu']},
 {t:'Sariq chiziq o‘lchovlar, punktir Nyuton hisobi. Berilgan energiya tezlikka emas, <b>impuls va to‘la energiyaga</b> ketadi.',mic:1,f:null},
 {t:'V. Bertotssi bu tajribani 1964-yilda o‘tkazgan. U energiyani alohida <b>issiqlik bo‘yicha</b> ham tekshirgan.',mic:0,f:'tz'},
 {t:'υ(K) grafigini <b>o‘zingiz quring</b> va Nyuton formulasi qayerdan yaramay qolishini toping.',p:{K:.1},f:null}],
 ish:'Energiyani 0,1 dan 15 MeV gacha o‘zgartirib, vaqtni yozing. 2 MeV gacha qadamni mayda oling. Hisob ustunidagi ikki tezlikni solishtiring.',
 hyp:{a:'kinetik energiya 1 MeV dan 10 MeV ga ortsa',b:'elektron tezligi',o:['10 marta ortadi','3 marta ortadi','bir necha foiz ortadi']},
 q:[{t:'K = 2 MeV da tezlik c ning qanday qismi?',u:'c',a:BE(2),e:.015,s:'β = √(1 − 1/γ²), γ = 4,91.',h:'8,4/(t·0,2998).'},{t:'Nyuton formulasi bo‘yicha υ = c bo‘ladigan energiya necha MeV?',u:'MeV',a:.2555,e:.03,s:'mυ²/2 = m₀c²/2 = 0,511/2.',h:'Hisob ustunida 1 ga yaqin joyni toping.'},{t:'Yorug‘lik 8,4 m ni necha ns da bosadi?',u:'ns',a:28.02,e:.01,s:'8,4/0,2998.',h:'Eng kichik o‘lchangan vaqtga yaqin.'}],
 xul:'0,1 MeV da tezlik 0,55c, 1 MeV da 0,94c, 15 MeV da 0,999c. Vaqt 28,0 ns dan kamaymadi: bu yorug‘likning uchish vaqti. Demak, massali zarra c ga yetolmaydi, Nyuton formulasi esa faqat kichik energiyada yaraydi.',
 lim:'Nay stolga sig‘ishi uchun qisqartirib ko‘rsatilgan, hisobda haqiqiy 8,4 m olingan. Elektronlar vakuumda to‘g‘ri uchadi, energiyasi bir xil. Vaqt o‘lchash xatosi 0,6 % bo‘lgani uchun 0,99c va 0,999c ni ajratish qiyin.',
 shot:{p:{K:.5}},test:[[{K:.511},'t',32.354],[{K:15},'t',28.034],[{K:.1},'t',51.107]]};
// ---------------- 7.3 ----------------
const WL=T=>2898/T,PL=(l,T)=>1/(l**5*(Math.exp(14388/(l*T))-1)),PM=PL(WL(3000),3000);
const TC=T=>{const k=T/100;const g=99.47*Math.log(k)-161.12,b=k<=19?0:138.52*Math.log(k-10)-305.04;return[255,Math.max(0,Math.min(255,g)),Math.max(0,Math.min(255,b))].map(Math.round)};
LABS['7-3']={t:'Qizigan spiral spektri',maq:'Lampa spiralining haroratini oshirib, nurlanish spektrining cho‘qqisi qayerga siljishini spektrometrda o‘lchaymiz.',nur:.6,
 sav:'Nega jism avval qizil, keyin sariq, so‘ng oq bo‘lib yorug‘lanadi?',
 eq:[['psu','psu',-3.8,-.9,14],['lm','spir',-1.1,.1,0,0,1.25],['ir','irsens',.95,.1,0,.35],['mon','monitor',3.0,-1.0,-14,0,1.05]],
 w:[['psu.T1','lm.T1','r',{f:.6}],['psu.T2','lm.T2','b',{f:.9}],['ir.T1','mon.T1','s',{f:.4}]],
 cam:[-.1,3.1,9.1,-.05,1.2,-.2],nm:{psu:'Tok manbai',lm:'Volfram spiralli lampa',ir:'Spektrometr datchigi',mon:'Spektrometr ekrani'},eye:['mon','psu'],place:'ir',
 p:{T:{t:'Spiral harorati',u:'K',a:1000,b:3000,s:100,v:2000}},
 f:p=>({l:WL(p.T),M:5.67e-8*p.T**4/1e4*.35}),rd:{l:['Cho‘qqi to‘lqin uzunligi','µm',3],M:['Nurlanish quvvati','W/cm²',1]},nz:{l:.008,M:.01},rec:['l','M'],calc:[['λₘ·T','µm·K',r=>r.l*r.T,'b'],['1000/T','1/K',r=>1000/r.T,'o']],g:['T','l'],ind:'T',min:8,th:T=>WL(T),
 v:['spiral harorati','cho‘qqi to‘lqin uzunligi','spiral yuzi, masofa'],
 up(V,p,r){const o=r.on,c=TC(p.T),hx=(c[0]<<16)|(c[1]<<8)|c[2],k=o?Math.pow(p.T/3000,4):0;V.color('lm','spir',o?hx:0x8a8278,{e:hx,i:o?.6+7*k:0});V.lamp('lm',hx,k*14,8);V.lcd('psu',[['U',o?NF(12*Math.pow(p.T/2800,2.6),1):'0,0','V'],['T',o?p.T:'293','K']],'r');
 V.paint('mon',(x,w,h)=>{x.fillStyle='#070d16';x.fillRect(0,0,w,h);const L=60,R=w-20,Y0=46,B=h-52,X=l=>L+(R-L)*l/4,Y=v=>B-(B-Y0)*v;const g=x.createLinearGradient(X(.38),0,X(.76),0);['#5a1aff','#1a5aff','#18c060','#ffe11a','#ff5a1a','#a00000'].forEach((q,i)=>g.addColorStop(i/5,q));x.globalAlpha=.55;x.fillStyle=g;x.fillRect(X(.38),Y0,X(.76)-X(.38),B-Y0);x.globalAlpha=1;x.strokeStyle='#22384f';x.fillStyle='#8fb0cc';x.font='600 17px Inter,Arial';x.textAlign='center';for(let l=0;l<=4;l++){x.beginPath();x.moveTo(X(l),Y0);x.lineTo(X(l),B);x.stroke();x.fillText(l,X(l),h-28)}x.fillText('λ, µm',w/2,h-6);if(o){const n=PL(WL(p.T),p.T);x.strokeStyle='#8dffb0';x.lineWidth=4;x.beginPath();for(let l=.15;l<=4;l+=.03){const y=Y(PL(l,p.T)/n*.92);l<.16?x.moveTo(X(l),y):x.lineTo(X(l),y)}x.stroke();x.strokeStyle='#ffe14a';x.setLineDash([7,5]);x.lineWidth=2;x.beginPath();x.moveTo(X(WL(p.T)),Y0);x.lineTo(X(WL(p.T)),B);x.stroke();x.setLineDash([]);x.fillStyle='#ffe14a';x.font='700 22px Inter,Arial';x.textAlign='left';x.fillText('λₘ = '+NF(r.l,2)+' µm',L+8,30);x.textAlign='right';x.fillStyle='#8dffb0';x.fillText('×'+NF(PM/n,PM/n<10?1:0)+' kattalashtirilgan',R,30)}},o?'λm = '+NF(r.l,3)+' µm':'signal yo‘q')},
 mt:'har rangdagi energiya butun kvantlar bilan chiqadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const kT=p.T/11604;MIC.tx(x,`Atomning o‘rtacha issiqlik energiyasi: ${NF(kT)} eV`,320,30,'#a9c4e0',18);[[1.6,'infraqizil','#b03020'],[.65,'qizil','#ff3a2a'],[.55,'yashil','#2adf5a'],[.42,'binafsha','#8a4aff']].forEach(([l,n,c],i)=>{const E=1.24/l,X=90+i*150,H=E*62,pr=Math.exp(-E/kT);x.fillStyle=c;x.globalAlpha=.9;x.fillRect(X-28,250-H,56,H);x.globalAlpha=1;MIC.tx(x,NF(E)+' eV',X,238-H,'#e8f1ff',18);MIC.tx(x,n,X,268,c,17);const m=pr>.0001?1:0;const rate=Math.min(3,pr*400);if(m){const u=(t*Math.max(.15,rate))%1;MIC.dot(x,X,245-H-u*70-18,7,c)}});MIC.cap(x,w,h,'Katta kvantni chiqarish uchun atom qattiqroq tebranishi kerak')},
 demo:[{t:'Volfram spiralidan tok o‘tkazib, uni qizdiramiz. Spektrometr har to‘lqin uzunligidagi nurlanishni o‘lchaydi.',p:{T:1000},on:true,f:['psu','lm']},
 {t:'1000 K: spiral to‘q qizil. Cho‘qqi <b>2,90 µm</b> da, ko‘rinadigan sohadan ancha uzoqda.',f:'mon'},
 {t:'2000 K: zarg‘aldoq. Cho‘qqi <b>1,45 µm</b> ga siljidi, quvvat esa 16 marta ortdi.',p:{T:2000},f:['lm','mon']},
 {t:'3000 K: deyarli oq. Cho‘qqi <b>0,97 µm</b>. Shunda ham nurning ko‘p qismi issiqlik.',p:{T:3000},f:['lm','mon']},
 {t:'Plank taxmini: energiya <b>butun kvantlar</b> bilan chiqadi. Ko‘k kvant katta, uni chiqarishga sovuq atomning kuchi yetmaydi.',mic:1,f:null},
 {t:'λₘ·T ko‘paytmasi doim 2900 atrofida. Shu qonun bilan yulduzlar harorati o‘lchanadi.',mic:0,f:'mon'},
 {t:'Haroratni o‘zgartirib, Vin doimiysini <b>o‘zingiz toping</b>.',p:{T:1200},f:null}],
 ish:'Haroratni 1000 dan 3000 K gacha oshirib, cho‘qqi joyi va quvvatni yozing. λₘ·T ustunini kuzating.',
 hyp:{a:'harorat 1500 dan 3000 K ga ortsa',b:'cho‘qqi to‘lqin uzunligi',o:['2 marta kamayadi','2 marta ortadi','o‘zgarmaydi']},
 q:[{t:'Vin doimiysini toping.',u:'µm·K',a:2898,e:.02,s:'λₘ·T.',h:'Hisob ustunini o‘rtachalang.'},{t:'2500 K da cho‘qqi qayerda?',u:'µm',a:1.159,e:.025,s:'2898/2500.',h:'O‘lchang.'},{t:'Harorat 1500 dan 3000 K ga ortsa, quvvat necha marta ortadi?',u:'marta',a:16,e:.05,s:'2⁴.',h:'Ikki o‘lchovni bo‘ling.'}],
 xul:'Cho‘qqi 1000 K da 2,90, 2000 K da 1,45, 3000 K da 0,97 µm: λₘ·T ≈ 2900 µm·K. Quvvat T⁴ bo‘yicha ortdi. Spektr shaklini faqat energiya kvantlar bilan chiqadi degan taxmin tushuntiradi.',
 lim:'Spiral ideal qora jismga o‘xshash spektr beradi, volfram uchun nur chiqarish koeffitsiyenti 0,35 deb olingan. Haqiqiy shisha kolba 3 µm dan uzun nurni yutadi.',
 shot:{p:{T:2400}},test:[[{T:1000},'l',2.898],[{T:3000},'l',.966],[{T:2000},'M',31.75]]};
// ---------------- 7.4 ----------------
const LL={365:0x7a5cff,405:0x7a3cff,450:0x2f6bff,520:0x22ff55,590:0xffb020,650:0xff2a1f},US=p=>1239.84/p.la-1.95;
const FI=p=>{const s=US(p);if(s<=0)return 0;const u=Math.max(0,1-p.U/s);return p.J*.6*u*u};
LABS['7-4']={t:'Fotoeffekt va yopuvchi kuchlanish',maq:'Fotoelementni turli rangdagi nur bilan yoritib, fototokni to‘xtatadigan kuchlanishni topamiz va Plank doimiysini hisoblaymiz.',nur:.6,
 sav:'Xira ko‘k nur elektronni urib chiqaradi, kuchli qizil nur esa yo‘q. Nega?',
 eq:[['nur','lednur',-2.3,.1],['fe','fotoel',-.3,.1],['na','dmm',2.0,-.4,-8],['psu','psu',-4.2,-1.2,14],['vm','dmm',3.7,-.4,-14]],
 w:[['fe.T1','na.T1','r',{f:.4}],['na.T2','vm.T2','b',{f:.3}],['fe.T2','vm.T1','y',{f:1.2}]],
 cam:[-.2,3,8.8,-.2,1.05,-.1],nm:{nur:'LED nur manbai',fe:'Fotoelement (seziyli katod, A = 1,95 eV)',na:'Nanoampermetr',psu:'Tormozlovchi kuchlanish manbai',vm:'Voltmetr'},eye:['na','vm'],place:'fe',
 p:{la:{t:'Nur to‘lqin uzunligi',o:[['365 nm (UB)',365],['405 nm (binafsha)',405],['450 nm (ko‘k)',450],['520 nm (yashil)',520],['590 nm (sariq)',590],['650 nm (qizil)',650]],v:405},U:{t:'Tormozlovchi kuchlanish',u:'V',a:0,b:2,s:.02,v:0},J:{t:'Nur intensivligi',u:'%',a:20,b:100,s:10,v:100}},
 f:p=>({I:FI(p)}),rd:{I:['Fototok','nA',2]},nz:{I:.01},rec:['I'],calc:[['ν','10¹⁴ Hz',r=>2997.92/r.la,'n'],['hν','eV',r=>1239.84/r.la,'e']],g:['U','I'],ser:'la',ind:'U',min:8,th:(U,p)=>FI({...p,U}),
 v:['tormozlovchi kuchlanish, nur rangi','fototok I','katod materiali'],
 up(V,p,r){const o=r.on,c=LL[p.la],k=p.J/100;V.color('nur','kolba',c,{e:c,i:o?1+3*k:.02});V.lamp('nur',c,o?1.6*k:0,4);V.ray('n',o?[[-1.85,1.25,.1],[.02,1.25,.1]]:null,.05+.05*k,c,.2+.35*k);V.lcd('na',[['I',o?NF(r.I):'0,00','nA']],'g');V.lcd('vm',[['U',o&&p.U?'−'+NF(p.U):'0,00','V']],'g');V.lcd('psu',[['U',o&&p.U?'−'+NF(p.U):'0,00','V']],'b')},
 mt:'bitta foton bitta elektronga butun energiyasini beradi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const c='#'+LL[p.la].toString(16).padStart(6,'0'),s=US(p),n=Math.max(2,Math.round(p.J/20));x.fillStyle='#8a7448';x.fillRect(0,0,120,h);x.fillStyle='#ff8a7a';x.fillRect(560,0,12,h);MIC.tx(x,'−',552,26,'#ff8a7a',26);MIC.tx(x,'katod',60,24,'#fff',17);for(let i=0;i<n;i++){const u=(t*.32+i/n)%1,y=70+i*(200/n);if(u<.45){const X=520-(400*u/.45),P=[];for(let k=0;k<40;k++)P.push([X+k*1.5,y-30+8*Math.sin(k*1.5/(p.la/130))*Math.sin(Math.PI*k/40)]);MIC.line(x,P,c,3)}else if(s>0){const q=(u-.45)/.55,L=440*Math.min(1,s/(p.U||.001)),v=L>=440?440*q:4*L*q*(1-q);MIC.dot(x,120+v,y,7,'#59c7ff')}else MIC.dot(x,96+5*Math.sin(t*9+i),y,7,'#59c7ff')}MIC.tx(x,`hν = ${NF(1239.84/p.la)} eV`,330,30,c,20);MIC.tx(x,s>0?`elektronga qoladi: ${NF(s)} eV`:'A = 1,95 eV: yetmaydi',330,286,'#e8f1ff',18);MIC.cap(x,w,h,s<=0?'Foton kichik: elektron katoddan chiqa olmaydi':p.U>=s?'Barcha elektronlar orqaga qaytmoqda: tok yo‘q':'Elektronlar anodga yetib bormoqda: tok bor')},
 demo:[{t:'Seziyli katodga <b>qizil</b> nur tushiramiz, intensivlik to‘liq 100 %.',p:{la:650,U:0,J:100},on:true,f:['nur','fe']},
 {t:'Fotokatod qimir etmadi, tok <b>nol</b>. Nurni kuchaytirish foydasiz.',f:'na'},
 {t:'Endi <b>binafsha</b> nur, atigi 20 % intensivlik. Tok darhol paydo bo‘ldi: 12 nA.',p:{la:405,J:20},f:['nur','na']},
 {t:'Har foton energiyasini <b>bitta elektronga</b> butunlay beradi. Qizil foton 1,91 eV, chiqish ishi esa 1,95 eV: elektron chiqa olmaydi.',mic:1,f:null},
 {t:'Tormozlovchi kuchlanish beramiz. 1,12 V da tok <b>to‘xtadi</b>. Demak, eng tez elektronlarning energiyasi 1,11 eV atrofida.',mic:0,p:{J:100,U:1.12},f:['na','vm']},
 {t:'Ko‘k nurda 0,81 V yetadi. Uyop <b>rangga</b> bog‘liq, intensivlikka esa yo‘q.',p:{la:450,U:.82},f:['na','vm']},
 {t:'Har rang uchun yopuvchi kuchlanishni <b>o‘zingiz toping</b> va h ni hisoblang.',p:{la:365,U:0},f:null}],
 ish:'365, 405, 450, 520 nm uchun U ni oshirib, tok nolga tushgan qiymatni yozing. Bitta rangda intensivlikni o‘zgartirib, U(yop) o‘zgarmasligini tekshiring.',
 hyp:{a:'nur intensivligi 2 marta oshirilsa',b:'yopuvchi kuchlanish',o:['2 marta ortadi','o‘zgarmaydi','2 marta kamayadi']},
 q:[{t:'365 nm uchun yopuvchi kuchlanishni toping.',u:'V',a:1.447,e:.03,s:'1240/365 − 1,95.',h:'Tok nol bo‘lguncha U ni oshiring.'},{t:'Shu katodning qizil chegarasi necha nm?',u:'nm',a:635.8,e:.02,s:'λ₀ = hc/A = 1240/1,95.',h:'A = 1,95 eV.'},{t:'365 va 520 nm natijalaridan h ni toping. Javobni 10⁻³⁴ J·s da yozing.',u:'10⁻³⁴ J·s',a:6.626,e:.06,s:'h = e·ΔU/Δν = 1,6·10⁻¹⁹·1,01/(2,45·10¹⁴).',h:'U(yop) farqini chastota farqiga bo‘ling.'}],
 xul:'Yopuvchi kuchlanish 365 nm da 1,45 V, 405 nm da 1,11 V, 450 nm da 0,81 V, 520 nm da 0,43 V. U faqat chastotaga bog‘liq, intensivlik esa tokni o‘zgartiradi. ν ga bog‘liqlik to‘g‘ri chiziq bo‘lib, qiyaligi h/e ni beradi. Bu yorug‘likning ulushlardan, ya’ni fotonlardan iboratligini tasdiqlaydi.',
 lim:'Tok kuchlanishga kvadratik kamayadi deb olingan. Kontakt potensiallar farqi va qorong‘ilik toki hisobga olinmagan. 650 nm li foton energiyasi 1,91 eV, chiqish ishidan kam.',
 shot:{p:{la:405,J:100}},test:[[{la:405,U:0,J:100},'I',60],[{la:405,U:1.2,J:100},'I',0],[{la:650,U:0,J:100},'I',0],[{la:590,U:0,J:100},'I',60]]};
// ---------------- 7.5 ----------------
const FP=p=>(p.y==='kz'?1.98:1)*p.P/.299792458;
LABS['7-5']={t:'Yorug‘lik bosimini o‘lchash',maq:'Vakuum qalpog‘i ostidagi juda sezgir buralma tarozi yordamida lazer nurining itarish kuchini o‘lchaymiz.',nur:.6,
 sav:'Massasi yo‘q yorug‘lik jismni itara oladimi?',
 eq:[['lz','lazstol',-2.7,.55,8],['tr','yelkan',.25,.15],['mon','monitor',3.1,-1.1,-14,0,.95],['ps','psu',-4.2,-1.4,14,0,.8]],
 w:[['ps.T1','lz.T1','r',{f:.6}],['tr.x','mon.T1','b']].slice(0,1),
 cam:[-.1,3.1,8.9,0,1.2,-.1],nm:{lz:'Lazer (532 nm)',tr:'Vakuumdagi buralma tarozi',mon:'Burilishni kuzatish ekrani',ps:'Lazer quvvat boshqaruvi'},eye:['mon','ps'],place:'lz',
 p:{P:{t:'Lazer quvvati',u:'W',a:0,b:3,s:.1,v:1},y:{t:'Nur tushayotgan qanot',o:[['ko‘zgu (qaytaradi)','kz'],['qora (yutadi)','qora']],v:'kz'}},
 f:p=>({F:FP(p)}),rd:{F:['Yorug‘lik kuchi F','nN',2]},nz:{F:.015},rec:['F'],calc:[['P/c','nN',r=>r.P/.299792458,'q'],['F·c/P','marta',r=>r.P?r.F*.299792458/r.P:NaN,'k']],g:['P','F'],ser:'y',ind:'P',min:7,th:(P,p)=>FP({...p,P}),
 v:['lazer quvvati, qanot turi','kuch F','vakuum, osma ip'],
 up(V,p,r){const o=r.on&&p.P>0,k=p.y==='kz',a=o?r.F*.018:0;V.color('lz','nuqta',o?0x22ff55:0x222222,{e:0x22ff55,i:o?4:0});V.lcd('ps',[['P',r.on?NF(p.P,1):'0,0','W']],'g');const g=V.part('tr','rot');const b=Math.PI/2*0;if(g){g.rotation.y=(k?Math.PI:0)-.95+a}const an=-.95+a;const tx=.25-.5*Math.cos(an),tz=.15+.5*Math.sin(an);V.ray('n',o?[[-1.76,1.15,.42],[tx,1.15,tz]]:null,.012+.006*p.P,0x22ff55,.85);V.ray('q',o&&k?[[tx,1.15,tz],[tx-.9,1.15,tz+1.5]]:null,.012,0x22ff55,.4);
 V.paint('mon',(x,w,h)=>{x.fillStyle='#070d16';x.fillRect(0,0,w,h);x.fillStyle='#cfe0f0';x.font='700 22px Inter,Arial';x.textAlign='left';x.fillText('Shkaladagi nur dog‘i',28,40);const X=m=>40+m/22*(w-80),Y=200;x.strokeStyle='#8fb0cc';x.fillStyle='#8fb0cc';x.font='600 17px Inter,Arial';x.textAlign='center';x.lineWidth=2;for(let m=0;m<=22;m++){x.beginPath();x.moveTo(X(m),Y);x.lineTo(X(m),Y-(m%5?14:28));x.stroke();if(m%5===0)x.fillText(m,X(m),Y+24)}x.fillText('kuch, nN',w/2,Y+50);const f=r.on?r.F:0,G=x.createRadialGradient(X(f),130,2,X(f),130,30);G.addColorStop(0,'#fff');G.addColorStop(.3,'#5aff8a');G.addColorStop(1,'#5aff8a00');x.fillStyle=G;x.fillRect(X(f)-32,96,64,68);x.fillStyle='#8dffb0';x.font='700 30px Inter,Arial';x.fillText('F = '+NF(f)+' nN',w/2,h-40)},'F = '+NF(r.on?r.F:0)+' nN')},
 mt:'har foton sirtga impuls beradi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const k=p.y==='kz';x.fillStyle=k?'#d5e4ee':'#17181b';x.fillRect(430,30,24,250);x.strokeStyle='#a9c4e0';x.strokeRect(430,30,24,250);const n=Math.round(2+p.P*2);for(let i=0;i<n;i++){const u=(t*.5+i*.37)%1,y=60+((i*83)%190);const wv=(X,c)=>{const P=[];for(let j=0;j<36;j++)P.push([X+j*1.4,y+8*Math.sin(j*.7)*Math.sin(Math.PI*j/36)]);MIC.line(x,P,c,3)};if(u<.5)wv(30+u*2*345,'#5aff8a');else if(k)wv(375-(u-.5)*2*345,'#ffd24a')}MIC.arr(x,462,155,462+34*(k?2:1)*Math.min(2,.4+p.P/2),155,'#ff8a7a',7);MIC.tx(x,k?'impuls o‘zgarishi: 2p':'impuls o‘zgarishi: p',540,110,'#ff8a7a',18);MIC.cap(x,w,h,k?'Qaytgan foton ikki marta kuchli turtadi':'Yutilgan foton impulsini bir marta beradi')},
 demo:[{t:'Ingichka ipga osilgan yengil tayoqchaning bir uchida <b>ko‘zgu</b>, ikkinchisida <b>qora plastinka</b>. Qalpoq ostidan havo so‘rib olingan.',p:{P:0,y:'kz'},on:true,f:['tr']},
 {t:'Ko‘zguga 1 W li lazer nurini tushiramiz. Tarozi buraldi: kuch <b>6,60 nN</b>.',p:{P:1},f:['lz','tr','mon']},
 {t:'Bu bitta chumoli og‘irligidan minglab marta kichik. Lekin u <b>haqiqiy</b>.',f:'mon'},
 {t:'Har fotonda impuls bor: p = h/λ. Ko‘zgu fotonni qaytargani uchun <b>ikki marta</b> kuchli turtiladi.',mic:1,f:null},
 {t:'Nurni qora qanotga tushirsak, kuch 2 marta kam: <b>3,34 nN</b> = P/c.',mic:0,p:{y:'qora'},f:['tr','mon']},
 {t:'Kosmosda tortishadigan havo yo‘q. Katta ko‘zgu yelkan shu kuch bilan <b>yillar davomida</b> tezlashaveradi.',p:{y:'kz',P:3},f:'mon'},
 {t:'Quvvatni o‘zgartirib, ikkala qanot uchun F(P) grafigini <b>o‘zingiz quring</b>.',p:{P:.5},f:null}],
 ish:'Har ikki qanot uchun quvvatni 0,5 dan 3 W gacha oshirib, kuchni yozing. Grafiklar qiyaligini solishtiring.',
 hyp:{a:'qora qanot o‘rniga ko‘zgu qo‘yilsa',b:'yorug‘lik kuchi',o:['taxminan 2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'2 W nur qora qanotga tushsa, kuch necha nN?',u:'nN',a:6.671,e:.03,s:'P/c = 2/3·10⁸.',h:'O‘lchang.'},{t:'Yer yonida Quyosh nuri 1361 W/m². 80 m² li ko‘zgu yelkanga kuch necha µN?',u:'µN',a:726,e:.03,s:'2IS/c.',h:'P = I·S, ko‘zgu uchun 2 ga ko‘paytiring.'},{t:'532 nm li foton impulsini 10⁻²⁷ kg·m/s da toping.',u:'10⁻²⁷ kg·m/s',a:1.2455,e:.02,s:'h/λ = 6,626·10⁻³⁴/5,32·10⁻⁷.',h:'p = h/λ.'}],
 xul:'Kuch lazer quvvatiga proporsional chiqdi: qora qanotda P/c, ya’ni har vattga 3,34 nN, ko‘zguda deyarli 2 marta ko‘p. Demak, massasiz fotonlar ham impuls olib yuradi. P. N. Lebedev buni 1900-yilda birinchi bo‘lib o‘lchagan.',
 lim:'Vakuum ideal, qanot nurdan qizib, atrofidagi gazni harakatga keltirmaydi deb olingan (haqiqiy tajribadagi asosiy qiyinchilik shu). Ko‘zgu nurning 98 % ini qaytaradi. Tarozi burilishi ko‘rinishi uchun kattalashtirilgan.',
 shot:{p:{P:1.5}},test:[[{P:1,y:'qora'},'F',3.3356],[{P:1,y:'kz'},'F',6.6046],[{P:0,y:'kz'},'F',0],[{P:3,y:'qora'},'F',10.007]]};
// ---------------- 7.6 ----------------
const DB=U=>1226.43/Math.sqrt(U*1000)/Math.sqrt(1+U*1000*9.785e-7),DR=(p,d)=>2*135*Math.tan(2*Math.asin(DB(p.U)/2/d));
LABS['7-6']={t:'Elektron difraksiyasi',maq:'Tezlashtirilgan elektronlarni yupqa grafit qatlamidan o‘tkazib, ekrandagi halqalar bo‘yicha elektronning to‘lqin uzunligini topamiz.',nur:.42,
 sav:'Elektron zarra bo‘lsa, ekranda nega nuqta emas, halqalar paydo bo‘ladi?',
 eq:[['hv','hv',-4.0,-1.1,14,0,.9],['tk','ediff',-.7,.25],['ek','dscr',2.7,-.3,-14,0,1.15]],
 w:[['hv.T1','tk.T1','r',{air:1,up:.3,z:.6}],['hv.T2','tk.T2','b',{f:.9}]],
 cam:[-.3,3,8.9,-.3,1.25,-.2],nm:{hv:'Yuqori kuchlanish manbai',tk:'Elektron difraksiya trubkasi',ek:'Ekranning old ko‘rinishi'},eye:['ek','hv'],place:'ek',
 p:{U:{t:'Tezlashtiruvchi kuchlanish',u:'kV',a:2,b:6,s:.2,v:4}},
 f:p=>({D1:DR(p,213),D2:DR(p,123)}),rd:{D1:['Ichki halqa diametri D₁','mm',1],D2:['Tashqi halqa diametri D₂','mm',1]},nz:{D1:.008,D2:.008},rec:['D1','D2'],calc:[['λ (halqadan)','pm',r=>2*213*Math.sin(Math.atan(r.D1/270)/2),'l'],['λ (de Broyl)','pm',r=>DB(r.U),'b']],g:['U','D1'],ind:'U',min:7,th:U=>DR({U},213),
 v:['tezlashtiruvchi kuchlanish','halqalar diametri','grafit, ekran masofasi 135 mm'],
 up(V,p,r){const o=r.on;V.lcd('hv',[['U',o?NF(p.U,1):'0,0','kV']],'r');V.paint('ek',(x,w,h)=>{x.fillStyle='#04120a';x.fillRect(0,0,w,h);const c=w/2,k=w/75;x.save();x.beginPath();x.arc(c,c,w*.49,0,7);x.clip();x.fillStyle='#071c10';x.fillRect(0,0,w,h);if(o){x.globalCompositeOperation='lighter';for(const [D,a] of[[r.D1||0,.75],[r.D2||0,.5]]){const R=D/2*k,g=x.createRadialGradient(c,c,Math.max(0,R-16),c,c,R+16);g.addColorStop(0,'rgba(60,255,130,0)');g.addColorStop(.5,`rgba(110,255,160,${a})`);g.addColorStop(1,'rgba(60,255,130,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}const g=x.createRadialGradient(c,c,2,c,c,46);g.addColorStop(0,'#eafff0');g.addColorStop(.35,'rgba(120,255,170,.8)');g.addColorStop(1,'rgba(60,255,130,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}x.restore();x.strokeStyle='#cfeedd';x.fillStyle='#cfeedd';x.lineWidth=2;x.font='600 19px Inter,Arial';x.textAlign='center';for(let m=-30;m<=30;m+=5){const X=c+m*k;x.beginPath();x.moveTo(X,h*.83);x.lineTo(X,h*.83+(m%10?8:16));x.stroke();if(m%10===0)x.fillText(Math.abs(m),X,h*.83+36)}x.fillText('mm',c,h*.95)},'halqalar '+NF(r.D1||0,1)+' va '+NF(r.D2||0,1)+' mm');
 if(o){V.ray('e',[[-2.1,1.35,.25],[-1.28,1.35,.25]],.012,0x59c7ff,.9);for(let i=0;i<8;i++){const a=i*Math.PI/4,q=(r.D2||0)/200*1.0;V.ray('d'+i,[[-1.28,1.35,.25],[.5,1.35+q*1.35*Math.sin(a),.25+q*1.35*Math.cos(a)]],.006,0x59ffa0,.5)}}else{V.ray('e');for(let i=0;i<8;i++)V.ray('d'+i)}},
 mt:'elektron to‘lqini atomlar qatorida difraksiyalanadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const l=DB(p.U),k=l*1.15;for(let i=0;i<7;i++)for(let j=0;j<3;j++)MIC.dot(x,250+j*26,30+i*40,8,'#a9c4e0');x.strokeStyle='#59c7ff';x.lineWidth=2;const f=(t*30)%k;for(let X=f;X<240;X+=k){x.beginPath();x.moveTo(X,20);x.lineTo(X,280);x.stroke()}const a=Math.min(.5,2*Math.asin(l/2/123)*3.2);[-1,0,1].forEach(s=>{x.save();x.translate(310,150);x.rotate(s*a);x.globalAlpha=s?.75:1;for(let X=f;X<290;X+=k){x.beginPath();x.moveTo(X,-46);x.lineTo(X,46);x.stroke()}x.restore()});x.globalAlpha=1;MIC.tx(x,`λ = h/p = ${NF(l,1)} pm`,500,28,'#ffe14a',20);MIC.cap(x,w,h,'Atomlar orasi 123 va 213 pm, elektron to‘lqini 16–27 pm')},
 demo:[{t:'Trubkada katoddan chiqqan elektronlar tezlashib, juda yupqa <b>grafit</b>ga uriladi. Ekran elektron tushgan joyda yashil yonadi.',p:{U:4},on:false,f:['hv','tk']},
 {t:'4 kV. Elektronlar oddiy sharchalar bo‘lsa, bitta dog‘ chiqardi. Biz esa <b>ikkita halqa</b> ko‘ryapmiz!',on:true,f:'ek'},
 {t:'Bu difraksiya manzarasi. Elektron <b>to‘lqin</b> kabi atomlar panjarasidan o‘tdi.',mic:1,f:null},
 {t:'Ichki halqa diametri 24,6 mm. Undan λ = <b>19,4 pm</b> chiqadi. De Broyl formulasi h/p ham xuddi shuni beradi.',mic:0,f:['ek']},
 {t:'Kuchlanishni 6 kV ga oshirdik: elektron tezlashdi, to‘lqini qisqardi, halqalar <b>toraydi</b>.',p:{U:6},f:['hv','ek']},
 {t:'2 kV da esa halqalar keng: λ = 27,4 pm.',p:{U:2},f:['hv','ek']},
 {t:'Kuchlanishni o‘zgartirib, λ ning ikki ustunini <b>o‘zingiz solishtiring</b>.',p:{U:3},f:null}],
 ish:'Kuchlanishni 2 dan 6 kV gacha o‘zgartirib, ikkala halqa diametrini yozing. Halqadan topilgan λ ni de Broyl formulasi bilan solishtiring.',
 hyp:{a:'tezlashtiruvchi kuchlanish oshirilsa',b:'halqalar',o:['kichrayadi','kattalashadi','o‘zgarmaydi']},
 q:[{t:'3 kV da elektron to‘lqin uzunligi necha pm?',u:'pm',a:DB(3),e:.03,s:'1226/√U = 1226/54,8.',h:'Hisob ustuniga qarang.'},{t:'Kuchlanish 4 marta ortsa, λ necha marta kamayadi?',u:'marta',a:2,e:.03,s:'λ ∝ 1/√U.',h:'Formulaga qarang.'},{t:'5 kV da D₂/D₁ nisbati qancha?',u:'marta',a:DR({U:5},123)/DR({U:5},213),e:.03,s:'213/123 = 1,73 ga yaqin.',h:'Ikki diametrni bo‘ling.'}],
 xul:'Halqalardan topilgan to‘lqin uzunligi 2 kV da 27,4, 4 kV da 19,4, 6 kV da 15,8 pm. U de Broyl formulasi λ = h/p bilan mos keldi. Demak, elektron ham zarra, ham to‘lqin xossasiga ega.',
 lim:'Grafitning faqat ikki qatlamlararo masofasi (213 va 123 pm) olingan. Nurning chetlashish burchagi 3D manzarada ko‘rinishi uchun kattalashtirilgan, ekrandagi mm shkala esa aniq.',
 shot:{p:{U:4}},test:[[{U:4},'D1',DR({U:4},213)],[{U:2},'D2',DR({U:2},123)],[{U:6},'D1',20.09,.01]]};
// ---------------- 7.7 ----------------
const PV=p=>{const J=p.G/1000*Math.cos(p.a*Math.PI/180),I0=Math.exp(-16);let a=0,b=6;for(let i=0;i<60;i++){const m=(a+b)/2;J-I0*(Math.exp(m/.3)-1)>m/p.R?a=m:b=m}return{U:a,I:a/p.R}};
LABS['7-7']={t:'Quyosh elementi: eng katta quvvatni topish',maq:'Quyosh panelini yoritib, yuklama qarshiligini o‘zgartiramiz va eng ko‘p quvvat olinadigan nuqtani topamiz.',
 sav:'Bir xil yorug‘likda paneldan olinadigan quvvat nimaga bog‘liq?',
 eq:[['pn','qpanel',-.6,-.4,0,0,1.15],['lp','spot',-3.7,1.4,48],['rz','rezb',2.3,.9,-6,0,.9],['am','dmm',2.2,-1.0,-6],['vm','dmm',3.8,-.8,-14]],
 w:[['pn.T1','am.T1','r',{f:.3}],['am.T2','rz.T1','y',{f:.3}],['rz.T2','pn.T2','b',{f:.6}],['vm.T1','rz.T1','g',{f:.7}],['vm.T2','rz.T2','s',{f:.9}]],
 cam:[-.1,3.4,9,-.1,1.05,0],nm:{pn:'Quyosh paneli (18,5 × 13 cm)',lp:'Quyosh nuri lampasi',rz:'O‘zgaruvchan qarshilik',am:'Ampermetr',vm:'Voltmetr'},eye:['am','vm'],place:'pn',
 p:{R:{t:'Yuklama qarshiligi',u:'Ω',a:1,b:30,s:.5,v:4},G:{t:'Yoritilish',u:'W/m²',a:200,b:1000,s:100,v:1000},a:{t:'Nur tushish burchagi',u:'°',a:0,b:80,s:10,v:0}},
 f:p=>PV(p),rd:{U:['Kuchlanish','V',2],I:['Tok kuchi','A',3]},nz:{U:.004,I:.004},rec:['U','I'],calc:[['P = UI','W',r=>r.U*r.I,'P'],['FIK','%',r=>r.U*r.I/(r.G*Math.cos(r.a*Math.PI/180)*.02405)*100,'e']],g:['R','P'],ind:'R',min:10,th:(R,p)=>{const q=PV({...p,R});return q.U*q.I},
 v:['yuklama qarshiligi, yoritilish, burchak','kuchlanish va tok','panel yuzi 240 cm², harorat 25 °C'],
 up(V,p,r){const o=r.on,g=V.part('pn','rot');if(g)g.rotation.x=-.5-p.a*Math.PI/180*.75;const a=V.part('rz','arm');if(a){}V.color('lp','kolba',0xfff6e0,{e:0xffe6b0,i:o?1+p.G/200:0});V.lamp('lp',0xffe6b0,o?p.G/160:0,9);for(let i=-1;i<=1;i++)V.ray('n'+i,o?[[-3.25,1.42,1.0+i*.05],[-.7+i*.5,1.25,-.3]]:null,.012,0xffe9b0,.12+p.G/5000);V.lcd('am',[['I',o?NF(r.I,3):'0,000','A']],'g');V.lcd('vm',[['U',o?NF(r.U):'0,00','V']],'g')},
 mt:'foton elektron-kovak juftini hosil qiladi, p–n o‘tish ularni ajratadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);x.fillStyle='#234a86';x.fillRect(40,60,470,85);x.fillStyle='#7a3340';x.fillRect(40,165,470,95);x.fillStyle='#4a4a5a';x.fillRect(40,145,470,20);MIC.tx(x,'n soha',86,80,'#fff',17);MIC.tx(x,'p soha',86,244,'#fff',17);MIC.tx(x,'p–n o‘tish',455,155,'#ffe14a',15);const n=Math.max(1,Math.round(p.G*Math.cos(p.a*Math.PI/180)/170));for(let i=0;i<n;i++){const u=(t*.4+i/n)%1,X=130+((i*67)%340);if(u<.35){MIC.line(x,[[X,8+u/.35*140],[X,30+u/.35*140-6]],'#ffe14a',4)}else{const q=(u-.35)/.65;MIC.dot(x,X-6,155-q*80,7,'#59c7ff');MIC.dot(x,X+6,155+q*85,7,'#ff8a7a')}}MIC.line(x,[[510,75],[575,75],[575,130]],'#a9c4e0',4);MIC.line(x,[[575,190],[575,245],[510,245]],'#a9c4e0',4);x.fillStyle='#ffd24a';x.fillRect(560,130,30,60);MIC.tx(x,'R',575,160,'#111',18);MIC.cap(x,w,h,`Tok ${NF(r.I||0)} A, kuchlanish ${NF(r.U||0)} V`)},
 demo:[{t:'Panelga 1000 W/m² yorug‘lik tushyapti: bu yozgi tushki Quyoshga teng.',p:{R:1,G:1000,a:0},on:true,f:['lp','pn']},
 {t:'Yuklama 1 Ω: tok katta, kuchlanish kichik. Quvvat faqat <b>1,0 W</b>.',f:['am','vm']},
 {t:'Yuklama 30 Ω: kuchlanish katta, tok kichik. Quvvat yana <b>0,7 W</b>.',p:{R:30},f:['am','vm']},
 {t:'O‘rtada, 4 Ω da esa <b>3,7 W</b>! Har panelning o‘z «eng yaxshi» yuklamasi bor.',p:{R:4},f:['rz','am','vm']},
 {t:'Foton elektronni atomdan ajratadi, p–n o‘tish esa uni <b>bir tomonga</b> yo‘naltiradi. Shu tok hosil qiladi.',mic:1,f:null},
 {t:'Nur 60° qiya tushsa, panelga <b>2 marta kam</b> energiya yetadi va quvvat ham keskin tushadi.',mic:0,p:{a:60},f:['pn','am']},
 {t:'P(R) grafigining cho‘qqisini <b>o‘zingiz toping</b> va FIK ni hisoblang.',p:{a:0,R:2},f:null}],
 ish:'1000 W/m² da R ni 1 dan 30 Ω gacha o‘zgartirib, U va I ni yozing. P(R) cho‘qqisini toping. Keyin 500 W/m² da takrorlang.',
 hyp:{a:'yoritilish 2 marta kamaysa',b:'eng katta quvvat',o:['taxminan 2 marta kamayadi','o‘zgarmaydi','2 marta ortadi']},
 q:[{t:'1000 W/m² da eng katta quvvat necha vatt?',u:'W',a:Math.max(...Array.from({length:59},(_,i)=>{const q=PV({R:1+i*.5,G:1000,a:0});return q.U*q.I})),e:.04,s:'R ≈ 4 Ω da.',h:'4 Ω atrofini mayda qadam bilan tekshiring.'},{t:'Shu nuqtada FIK necha foiz?',u:'%',a:Math.max(...Array.from({length:59},(_,i)=>{const q=PV({R:1+i*.5,G:1000,a:0});return q.U*q.I}))/24.05*100,e:.05,s:'P/(G·S) = 3,7/24,05.',h:'Panelga 24,05 W tushyapti.'},{t:'Nur burchagi 60° bo‘lsa, panelga tushadigan quvvat necha W?',u:'W',a:12.03,e:.03,s:'24,05·cos 60°.',h:'G·S·cos α.'}],
 xul:'Eng katta quvvat 1000 W/m² da R ≈ 4 Ω bo‘lganda olindi, FIK 15 % atrofida. Yuklama juda kichik yoki juda katta bo‘lsa, quvvat keskin kamayadi. Shuning uchun haqiqiy stansiyalarda maxsus elektron qurilma eng yaxshi nuqtani uzluksiz qidirib turadi.',
 lim:'Panel 8 ta ketma-ket kremniy elementdan iborat ideal diod modeli bilan hisoblangan, harorat 25 °C da doimiy. Haqiqiy panel qizisa, har gradusda quvvati 0,3–0,4 % kamayadi.',
 shot:{p:{R:4}},test:[[{R:1,G:1000,a:0},'I',1.0,.01],[{R:30,G:1000,a:0},'U',4.74,.01],[{R:4,G:200,a:0},'U',.8,.01],[{R:4,G:1000,a:60},'I',.5,.01]]};
})();
})();
(()=>{(()=>{
const hs=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return(h>>>0)/4294967296};
const PO=(m,k)=>{const g=Math.sqrt(-2*Math.log(hs(k+'a')+1e-9))*Math.cos(2*Math.PI*hs(k+'b'));return Math.max(0,Math.round(m+Math.sqrt(m)*Math.max(-2,Math.min(2,g))))};
const RGB=l=>window.F11RGB(l),CS=l=>`rgb(${RGB(l).map(v=>Math.round(v*.72+72))})`,HX=l=>{const c=RGB(l);return c[0]*65536+c[1]*256+c[2]};
const F=(x,s,X,Y,c='#e8f1ff',z=18,a='left')=>{x.fillStyle=c;x.font=`600 ${z}px Inter,Arial`;x.textAlign=a;x.fillText(s,X,Y)};
const SC=(x,w,h)=>{x.fillStyle='#07101a';x.fillRect(0,0,w,h)};
// ---------------- 8.1 ----------------
const EN=n=>-13.6/(n*n),LM=(k,m)=>m>k?91.127/(1/(k*k)-1/(m*m)):0,KN={1:'Layman',2:'Balmer',3:'Pashen'};
LABS['8-1']={t:'Vodorod atomining energiya sathlari',maq:'Vodorod naychasi nurini spektrometrda yoyib, har bir chiziqning to‘lqin uzunligini o‘lchaymiz va atom energiya sathlarini qayta tiklaymiz.',nur:.5,
 sav:'Atom ichini ko‘rmasdan, uning energiya «zinapoyasi»ni chizish mumkinmi?',
 eq:[['hv','hv',-4.4,-1.2,14,0,.8],['nay','gastube',-2.35,.55,0,0,.72],['sp','spektr',.65,.35,0,0,.86],['mon','monitor',3.7,-1.2,-16,0,.95]],
 w:[['hv.T1','nay.T1','r',{air:1,up:.2,z:.5}],['hv.T2','nay.T2','b',{f:.8}],['sp.T1','mon.T1','b',{f:.5}]],
 cam:[-.1,3.6,10.2,-.05,1.1,-.2],nm:{hv:'Yuqori kuchlanish manbai',nay:'Vodorod naychasi',sp:'Spektrometr',mon:'Spektr va sathlar ekrani'},eye:['mon'],place:'sp',
 p:{m:{t:'Yuqori sath n (elektron shu yerdan tushadi)',u:'',a:2,b:8,s:1,v:3},k:{t:'Quyi sath (seriya)',o:[['1: Layman',1],['2: Balmer',2],['3: Pashen',3]],v:2}},
 f:p=>({la:LM(p.k,p.m)}),rd:{la:['To‘lqin uzunligi','nm',1]},nz:{la:.0008},rec:['la'],calc:[['E = 1240/λ','eV',r=>r.la?1239.84/r.la:0,'E'],['1/k² − 1/n²','',r=>Math.max(0,1/(r.k*r.k)-1/(r.m*r.m)),'q']],g:['m','E'],ser:'k',ind:'m',min:7,th:(m,p)=>m>p.k?EN(m)-EN(p.k):0,
 v:['yuqori va quyi sath raqami','chiziqning to‘lqin uzunligi','gaz turi: vodorod'],
 up(V,p,r){const o=r.on;V.color('nay','plazma',0xff5a8a,{e:0xff4f86,i:o?2.6:0,o:o?.75:.03});V.lamp('nay',0xff5a8a,o?3:0,5);V.lcd('hv',[['U',o?'4,0':'0,0','kV']],'r');V.ray('n',o?[[-1.2,1.16,.35],[.62,1.16,.35]]:null,.014,0xff7aa0,.8);[656.3,486.1,434,410.2].forEach((l,i)=>{const a=.55-.16*(l-550)/150;V.ray('m'+i,o?[[.68,1.16,.35],[.68+1.75*Math.cos(a),1.16,.35+1.75*Math.sin(a)]]:null,.009,HX(l),.8)});
 const L=LM(p.k,p.m);V.paint('mon',(x,w,h)=>{SC(x,w,h);F(x,`${KN[p.k]} seriyasi`,22,34,'#cfe0f0',22);F(x,o?(L?`λ = ${NF(r.la,1)} nm`:'bunday o‘tishda nur chiqmaydi'):'kutish',w-22,34,'#ffe14a',20,'right');const Y=E=>62+(-E)/13.6*(h*.50),X0=40,X1=w*.52;for(let n=1;n<=8;n++){const y=Y(EN(n));x.strokeStyle=n===p.m||n===p.k?'#8dffb0':'#5c7da0';x.lineWidth=n===p.m||n===p.k?3:1.4;x.beginPath();x.moveTo(X0,y);x.lineTo(X1,y);x.stroke();if(n<4)F(x,`n = ${n}`,X1+10,y+6,'#a9c4e0',16)}F(x,'n = 4…8',X1+80,Y(EN(5))+2,'#a9c4e0',14);
 if(o&&L){const c=L>=390&&L<=720?CS(L):L<390?'#b58cff':'#d07a5a';x.strokeStyle=c;x.fillStyle=c;x.lineWidth=4;const X=(X0+X1)/2,a=Y(EN(p.m)),b=Y(EN(p.k));x.beginPath();x.moveTo(X,a);x.lineTo(X,b);x.stroke();x.beginPath();x.moveTo(X-8,b-12);x.lineTo(X+8,b-12);x.lineTo(X,b);x.fill();F(x,L<390?'ultrabinafsha':L>720?'infraqizil':'ko‘rinadigan',w-22,h*.36,c,18,'right')}
 const R={1:[90,125],2:[380,680],3:[850,1950]}[p.k],y0=h*.70,y1=h*.86;x.fillStyle='#000';x.fillRect(20,y0,w-40,y1-y0);const PX=l=>20+(w-40)*(l-R[0])/(R[1]-R[0]);if(o)for(let n=p.k+1;n<=9;n++){const l=LM(p.k,n),v=n===p.m;x.fillStyle=l>=390&&l<=720?CS(l):p.k===1?'#a98cff':'#c8745a';x.globalAlpha=v?1:.55;x.fillRect(PX(l)-(v?2.5:1.2),y0,v?5:2.4,y1-y0)}x.globalAlpha=1;for(let i=0;i<=5;i++){const l=R[0]+(R[1]-R[0])*i/5;F(x,Math.round(l),PX(l),h-12,'#8fb0cc',15,i===0?'left':i===5?'right':'center')}},`λ = ${NF(r.la,1)} nm`)},
 mt:'elektron pastki orbitaga sakrab, foton chiqaradi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const cx=250,cy=165,R=n=>18+n*n*(p.m>5?2.1:4.4);const u=(t/2.2)%1,L=LM(p.k,p.m),ok=L>0;for(let n=1;n<=Math.max(p.m,p.k,4);n++){const r=R(n);x.strokeStyle=n===p.m||n===p.k?'#8dffb0':'#38506f';x.lineWidth=2;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}MIC.dot(x,cx,cy,10,'#ff8a7a');const n=ok?(u<.5?p.m:p.k):p.m,a=t*2.2/n;MIC.dot(x,cx+R(n)*Math.cos(a),cy+R(n)*Math.sin(a),9,'#59c7ff');const c=L>=390&&L<=720?CS(L):L<390?'#b58cff':'#e08a68';if(ok&&u>.5){const X=330+(u-.5)*460,P=[];for(let k=0;k<80;k++)P.push([X+k*1.5,cy-30-14*Math.sin(k*1.5/(L<390?3:L>720?14:L/65))*Math.sin(Math.PI*k/80)]);MIC.line(x,P,c,4)}MIC.tx(x,ok?`E = ${NF(1239.84/L)} eV`:'nur yo‘q',540,60,c,24);MIC.cap(x,w,h,ok?`${p.m}-orbitadan ${p.k}-orbitaga sakrash. Masshtab shartli`:'Elektron yuqoriroq sathda bo‘lishi kerak')},
 demo:[{t:'Naychada siyrak vodorod. 4 kV kuchlanishda atomlar <b>uyg‘onadi</b> va nur chiqaradi.',p:{m:3,k:2},on:false,f:['hv','nay']},
 {t:'Qizil chiziq: <b>656 nm</b>. Bu 3-sathdan 2-sathga sakrash, energiyasi 1,89 eV.',on:true,f:'mon'},
 {t:'Elektron yuqori orbitadan pastga tushadi, energiya farqi <b>bitta foton</b> bo‘lib chiqadi.',mic:1,f:null},
 {t:'4-sathdan tushsa, ko‘k-yashil: 486 nm. 5-sathdan: 434 nm. Chiziqlar tobora <b>zichlashadi</b>.',mic:0,p:{m:5},f:'mon'},
 {t:'Yerdagi sathga (1) tushsa, foton juda kuchli: 121,5 nm, <b>ultrabinafsha</b>.',p:{m:2,k:1},f:'mon'},
 {t:'Yuqori sath raqami quyisidan kichik yoki teng bo‘lsa, <b>nur chiqmaydi</b>.',p:{m:2,k:2},f:'mon'},
 {t:'Endi chiziqlarni o‘lchab, sathlar energiyasini <b>o‘zingiz toping</b>.',p:{m:3,k:2},f:null}],
 ish:'Balmer seriyasida n = 3 dan 8 gacha to‘lqin uzunliklarini yozing. Keyin Layman yoki Pashen seriyasida 2–3 ta chiziq o‘lchang.',
 hyp:{a:'elektron yanada yuqori sathdan 2-sathga tushsa',b:'chiqqan fotonning to‘lqin uzunligi',o:['kamayadi','ortadi','o‘zgarmaydi']},
 q:[{t:'n = 4 dan 2 ga o‘tishda foton energiyasi necha eV?',u:'eV',a:2.55,e:.01,s:'13,6·(1/4 − 1/16).',h:'486 nm chiziq energiyasini hisoblang.'},{t:'Layman seriyasining birinchi chizig‘i (2 → 1) to‘lqin uzunligi?',u:'nm',a:121.5,e:.01,s:'E = 10,2 eV.',h:'Quyi sathni 1 ga o‘tkazing.'},{t:'Balmer seriyasida n ortgan sari E qaysi qiymatga yaqinlashadi?',u:'eV',a:3.4,e:.03,s:'13,6/4 = 3,4 eV: 2-sathdan elektronni butunlay uzish energiyasi.',h:'n = 8 dagi qiymatdan biroz katta.'}],
 xul:'Balmer chiziqlari 656, 486, 434, 410 … nm chiqdi va 365 nm ga yaqinlashdi. Foton energiyasi 13,6·(1/k² − 1/n²) eV formulasiga 0,1 % aniqlikda mos keldi. Demak, atomda faqat aniq energiya sathlari bor: −13,6; −3,4; −1,51; −0,85 eV.',
 lim:'Layman chiziqlari ultrabinafsha, Pashen chiziqlari infraqizil: haqiqiy laboratoriyada ular uchun vakuumli va infraqizil spektrometr kerak, modelda bitta ekran ishlatilgan. To‘lqin uzunliklari vakuum uchun berilgan.',
 shot:{p:{m:3,k:2}},test:[[{m:3,k:2},'la',656.1,.002],[{m:4,k:2},'la',486,.002],[{m:2,k:1},'la',121.5,.002],[{m:2,k:3},'la',0]]};
// ---------------- 8.2 ----------------
const IT=T=>18*Math.exp((T-20)/60),PL=(I,T)=>{const i=IT(T);return I<i?.004*I:.004*i+.25*(I-i)};
const TH=.56,X0=.25,Z0=-.45,at=(s,y=1.35,o=0)=>[X0+s*Math.cos(TH)+o*Math.sin(TH),y,Z0-s*Math.sin(TH)+o*Math.cos(TH)],E=(id,m,s,yaw=TH*180/Math.PI)=>{const p=at(s);return[id,m,+p[0].toFixed(3),+p[2].toFixed(3),yaw,0]};
LABS['8-2']={t:'Lazer diodning «tug‘ilish» nuqtasi',maq:'Lazer dioddan o‘tayotgan tokni sekin oshirib, nur quvvatini o‘lchaymiz va lazer nurlanishi boshlanadigan bo‘sag‘a tokini topamiz.',nur:.45,
 sav:'Oddiy yorug‘lik qaysi lahzada lazer nuriga aylanadi?',
 eq:[E('rl','rail',0),E('ld','ldiod',-2.4),E('dt','fsens',2.2),['psu','psu',-3.9,-1.6,18,0,.75],['am','dmm',-.7,1.75,-2],['wm','lyuks',3.35,1.05,-16]],
 w:[['psu.T1','am.T1','r',{f:.6}],['am.T2','ld.T1','y',{f:.2}],['ld.T2','psu.T2','b',{f:.5}],['dt.T1','wm.T1','s',{f:.2}]],
 cam:[0,3.6,9,0,1.1,-.1],nm:{rl:'Optik reyka',ld:'Lazer diod (radiatorda)',dt:'Fotodatchik',psu:'Tok manbai',am:'Milliampermetr',wm:'Nur quvvati o‘lchagichi'},eye:['am','wm'],place:'dt',
 p:{I:{t:'Diod toki',u:'mA',a:0,b:40,s:1,v:10},T:{t:'Diod harorati',o:[['10 °C',10],['20 °C',20],['40 °C',40]],v:20}},
 f:p=>({P:PL(p.I,p.T)}),rd:{P:['Nur quvvati','mW',2]},nz:{P:.01},rec:['P'],calc:[['P/I','mW/mA',r=>r.I?r.P/r.I:0,'n']],g:['I','P'],ser:'T',ind:'I',min:10,th:(I,p)=>PL(I,p.T),
 v:['diod toki, harorat','nur quvvati','diod turi: qizil, 650 nm'],
 up(V,p,r){const o=r.on,I=o?p.I:0,q=I/IT(p.T),l=q>1;V.lcd('psu',[['U',I?NF(1.7+.012*I+(I>2?.1:0)):'0,00','V'],['T',p.T,'°C']],'b');V.lcd('am',[['I',NF(I,1),'mA']],'g');V.lcd('wm',[['P',o?NF(r.P):'0,00','mW']],'r');V.color('ld','kolba',0x551515,{e:0xff2a1f,i:I?(l?6:.3+q):0});V.lamp('ld',0xff3020,I?(l?1.4:.35*q):0,3);if(l)V.ray('a',[at(-2.03),at(2.03)],.02,0xff2a1f,Math.min(.95,.45+(q-1)*.6));else V.ray('a');for(let i=0;i<5;i++)V.ray('s'+i,I&&!l?[at(-2.0),at(-1.1,1.35+(i-2)*.22,(i%2?.25:-.2))]:null,.008,0xff5040,.15+.3*q)},
 mt:'uyg‘ongan elektronlar ko‘payganda majburiy nurlanish ustun keladi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const q=p.I/IT(p.T),l=q>1;x.fillStyle='#1b3350';x.fillRect(70,60,430,190);x.fillStyle='#d5dbe2';x.fillRect(58,60,12,190);x.fillStyle='#9fb0c2';x.fillRect(500,60,12,190);MIC.tx(x,'ko‘zgu',64,270,'#a9c4e0',15);MIC.tx(x,'yarim shaffof ko‘zgu',500,270,'#a9c4e0',15);for(let i=0;i<40;i++){const X=95+(i%10)*42,Y=85+Math.floor(i/10)*46,e=hs(i+'x'+Math.floor(t*1.5+i*.3))<Math.min(.85,q*.5);MIC.dot(x,X,Y,8,e?'#ffd84a':'#3d5f86')}const c='#ff5040';if(l)for(let k=0;k<4;k++){const P=[];for(let X=70;X<630;X+=4)P.push([X,100+k*38+8*Math.sin(X/9-t*9)]);MIC.line(x,P,c,3)}else for(let k=0;k<Math.round(1+q*6);k++){const a=hs('a'+k)*6.28,u=(t*.8+hs('u'+k))%1,X=120+hs('x'+k)*320,Y=90+hs('y'+k)*130,P=[];for(let j=0;j<14;j++){const s=u*120+j*3;P.push([X+s*Math.cos(a)-5*Math.sin(j)*Math.sin(a),Y+s*Math.sin(a)+5*Math.sin(j)*Math.cos(a)])}MIC.line(x,P,c,2)}MIC.cap(x,w,h,l?'Majburiy nurlanish: hamma fotonlar bir xil yo‘nalish va fazada':'O‘z-o‘zidan nurlanish: fotonlar har tomonga, tartibsiz')},
 demo:[{t:'Lazer diod radiatorga o‘rnatilgan. Datchik uning nuriga qaratilgan.',p:{I:10,T:20},on:false,f:['ld','dt']},
 {t:'10 mA: diod <b>xira</b> yonyapti, quvvat atigi 0,04 mW. Hozircha u oddiy LED.',on:true,f:['ld','wm']},
 {t:'Fotonlar har tomonga tartibsiz uchmoqda. Bu <b>o‘z-o‘zidan</b> nurlanish.',mic:1,f:null},
 {t:'Tokni 25 mA qildik. Bir zumda ingichka <b>yorqin nur</b>: 1,8 mW!',p:{I:25},f:['ld','wm']},
 {t:'18 mA dan o‘tganda uyg‘ongan elektronlar ko‘payib, bitta foton <b>nusxalarini</b> chiqara boshladi.',mic:0,f:['wm']},
 {t:'Diodni 40 °C gacha isitsak, xuddi shu tokda lazer <b>o‘chib qoladi</b>.',p:{T:40},f:['ld','wm']},
 {t:'Bo‘sag‘a tokini grafikdan <b>o‘zingiz aniqlang</b>.',p:{I:0,T:20},f:null}],
 ish:'20 °C da tokni 0 dan 40 mA gacha o‘zgartiring, 15–22 mA oralig‘ida har 1 mA da o‘lchang. Keyin 40 °C da takrorlang.',
 hyp:{a:'diod qizdirilsa',b:'lazer nurlanishi boshlanadigan tok',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'20 °C da bo‘sag‘a toki necha mA?',u:'mA',a:18,e:.06,s:'Grafikdagi tik chiziqni tok o‘qigacha davom ettiring.',h:'17 va 19 mA natijalarini solishtiring.'},{t:'Bo‘sag‘adan yuqorida tok 10 mA ortsa, quvvat necha mW ortadi (20 °C)?',u:'mW',a:2.5,e:.05,s:'Qiyalik 0,25 mW/mA.',h:'25 va 35 mA ni oling.'},{t:'40 °C da bo‘sag‘a toki necha mA?',u:'mA',a:25.1,e:.06,s:'18·e^(20/60) ≈ 25 mA.',h:'22–28 mA oralig‘ini tekshiring.'}],
 xul:'18 mA gacha quvvat deyarli ortmadi, undan keyin har 1 mA ga 0,25 mW dan ko‘paydi. Bo‘sag‘ada majburiy nurlanish yo‘qotishlardan ustun keladi va lazer ishga tushadi. 40 °C da bo‘sag‘a 25 mA ga siljidi, shuning uchun lazerlar sovitiladi.',
 lim:'Diod bir modali, datchik butun nurni yig‘adi deb olingan. Bo‘sag‘aga yaqin joyda haqiqiy egri chiziq silliqroq buriladi. Lazer nuriga ko‘z bilan qaralmaydi.',
 shot:{p:{I:30,T:20}},test:[[{I:10,T:20},'P',.04],[{I:25,T:20},'P',1.822],[{I:25,T:40},'P',.1],[{I:0,T:20},'P',0]]};
// ---------------- 8.3 ----------------
const MH=1.007825,MN=1.008665,NU={'2':['H',1,2.014102,'y2'],'4':['He',2,4.002602,'y4'],'12':['C',6,12,'y12'],'16':['O',8,15.994915,'y12'],'56':['Fe',26,55.934936,'y56'],'62':['Ni',28,61.928345,'y56'],'101':['Sn',50,100.935706,'y120'],'141':['Ba',56,140.914403,'y120'],'197':['Au',79,196.966569,'y235'],'235':['U',92,235.043930,'y235'],'238':['U',92,238.050788,'y235']};
const SUM=A=>{const q=NU[A];return q[1]*MH+(A-q[1])*MN},EB=A=>(SUM(A)-NU[A][2])*931.494;
const SEMF=A=>{if(A<2)return 0;const Z=A/(1.98+.0155*A**(2/3));return 15.75-17.8*A**(-1/3)-.711*Z*Z*A**(-4/3)-23.7*(A-2*Z)**2/A/A};
const SUP=s=>String(s).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
LABS['8-3']={t:'Yadroning «yo‘qolgan» massasi',maq:'Atom massalarini aniq o‘lchab, yadro nuklonlar yig‘indisidan qancha yengil ekanini topamiz va bog‘lanish energiyasini hisoblaymiz.',nur:.7,
 sav:'Butun narsa o‘z bo‘laklaridan yengil bo‘lishi mumkinmi?',
 eq:[['yd','yadro',-2.7,.2,0,0,1.1],['mon','monitor',1.7,-.9,-8,0,1.2]],w:[],
 cam:[-.3,3.1,8.9,-.3,1.4,-.2],nm:{yd:'Yadro modeli (kattalashtirilgan)',mon:'Mass-spektrometr ekrani'},eye:['mon'],place:'yd',
 p:{A:{t:'Atom (izotop)',o:Object.keys(NU).map(a=>[`${SUP(a)}${NU[a][0]}: Z = ${NU[a][1]}, N = ${a-NU[a][1]}`,+a]),v:4}},
 f:p=>({m:NU[p.A][2],S:SUM(p.A)}),rd:{m:['Atom massasi','m.a.b.',5],S:['Bo‘laklar massasi yig‘indisi','m.a.b.',5]},nz:{m:0,S:0},rec:['m','S'],calc:[['Δm','m.a.b.',r=>r.S-r.m,'d'],['E_b','MeV',r=>(r.S-r.m)*931.494,'E'],['E_b/A','MeV',r=>(r.S-r.m)*931.494/r.A,'e']],g:['A','e'],ind:'A',min:7,th:A=>SEMF(A),
 v:['izotop (nuklonlar soni A)','atom massasi va bo‘laklar yig‘indisi','m(H) = 1,007825; m(n) = 1,008665 m.a.b.'],
 up(V,p,r){for(const k of['y2','y4','y12','y56','y120','y235']){const g=V.part('yd',k);if(g)g.visible=k===NU[p.A][3]}const o=r.on,q=NU[p.A],d=SUM(p.A)-q[2];V.paint('mon',(x,w,h)=>{SC(x,w,h);F(x,`${SUP(p.A)}${q[0]}   Z = ${q[1]}   N = ${p.A-q[1]}`,22,38,'#cfe0f0',24);if(!o)return F(x,'O‘lchash uchun yoqing',w/2,h/2,'#8fb0cc',22,'center');const B=(y,t,v,c,s)=>{F(x,t,22,y,'#a9c4e0',17);x.fillStyle=c;x.fillRect(22,y+10,(w-44)*s,26);F(x,v,w-30,y+31,'#07101a',19,'right')};B(80,'Alohida protonlar, neytronlar va elektronlar',NF(SUM(p.A),5)+' m.a.b.','#8dffb0',1);B(150,'Tayyor atom',NF(q[2],5)+' m.a.b.','#59c7ff',1);x.fillStyle='#ff8a7a';const g=Math.min(1,d/2);x.fillRect(22,226,(w-44)*Math.max(.004,g),14);F(x,'«Yo‘qolgan» massa',22,218,'#a9c4e0',17);F(x,`Δm = ${NF(d,5)} m.a.b.`,22,282,'#ffb0a0',26);F(x,`= ${NF(d*931.494,1)} MeV`,w-22,282,'#ffe14a',26,'right');F(x,'Δm chizig‘i alohida masshtabda',22,h-16,'#6f8aa5',14)},`Δm ${NF(d,5)}`)},
 spin(V,p,r,dt){for(const k of['y2','y4','y12','y56','y120','y235']){const g=V.part('yd',k);if(g&&g.visible)g.rotation.y+=dt*.35}},
 mt:'yadro kuchlari faqat qo‘shni nuklonlarni tortadi, protonlar esa bir-birini itaradi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const q=NU[p.A],n=Math.min(30,p.A),u=(Math.sin(t*.9)+1)/2,cx=210,cy=165;for(let i=0;i<n;i++){const a=i*2.4,R=(17*Math.sqrt(i+.4))*(1+u*.75),X=cx+R*Math.cos(a)*1.15,Y=cy+R*Math.sin(a)*(1-.25*u);MIC.dot(x,X,Y,13,hs(i+'p')<q[1]/p.A?'#ff6a5a':'#8fa3b8')}const e=EB(p.A)/p.A;MIC.tx(x,u>.5?'ajratish uchun energiya beriladi':'birlashganda energiya chiqadi',470,80,'#ffe14a',17);MIC.tx(x,NF(e,2)+' MeV',470,140,'#8dffb0',30);MIC.tx(x,'har bir nuklonga',470,172,'#a9c4e0',17);MIC.cap(x,w,h,`Bog‘lanish energiyasi ${NF(EB(p.A),1)} MeV`)},
 demo:[{t:'Geliy atomi: 2 proton, 2 neytron va 2 elektron. Bo‘laklari alohida <b>4,03298</b> m.a.b. keladi.',p:{A:4},on:true,f:['yd','mon']},
 {t:'Tayyor geliy esa <b>4,00260</b>. 0,03038 birlik massa yo‘qoldi!',f:'mon'},
 {t:'U energiyaga aylanib, yadro hosil bo‘lganda chiqib ketgan: 0,03038 · 931,5 = <b>28,3 MeV</b>. Har nuklonga 7,07 MeV.',mic:1,f:null},
 {t:'Temir-56: har nuklonga <b>8,79 MeV</b>. Tabiatdagi eng mustahkam yadrolardan biri.',mic:0,p:{A:56},f:['yd','mon']},
 {t:'Uran-235 da esa 7,59 MeV: u bo‘linsa, bo‘laklari <b>mustahkamroq</b> bo‘ladi va energiya ajraladi.',p:{A:235},f:['yd','mon']},
 {t:'Izotoplarni birma-bir o‘lchab, E_b/A grafigini <b>o‘zingiz quring</b>.',p:{A:2},f:null}],
 ish:'Kamida 7 ta izotop massasini yozing. Jadvalda Δm, E_b va E_b/A hisoblanadi: bittasini qo‘lda tekshiring.',
 hyp:{a:'nuklonlar soni temirdan uranga qadar ortsa',b:'bitta nuklonga to‘g‘ri keladigan bog‘lanish energiyasi',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'Uglerod-12 ning bog‘lanish energiyasi necha MeV?',u:'MeV',a:92.16,e:.01,s:'(6·1,007825 + 6·1,008665 − 12)·931,5.',h:'Δm = 0,09894.'},{t:'Eng katta E_b/A qaysi A da (jadvaldagilardan)?',u:'',a:62,e:.001,s:'Nikel-62: 8,79 MeV, temir-56 dan bir necha keV ko‘p.',h:'56 va 62 ni solishtiring.'},{t:'Uran-235 da E_b/A necha MeV?',u:'MeV',a:7.59,e:.01,s:'1783,9/235.',h:'Jadvalning oxirgi ustuni.'}],
 xul:'Har bir yadro bo‘laklaridan yengil chiqdi. Bitta nuklonga bog‘lanish energiyasi deyteriyda 1,1, geliyda 7,1, temir va nikelda 8,8, uranda 7,6 MeV. Shuning uchun yengil yadrolar qo‘shilganda ham, og‘irlari bo‘linganda ham energiya ajraladi.',
 lim:'Massalar jadvaldagi atom massalari, qalay-101 qiymati 2025-yildagi o‘lchovdan olingan. Elektronlar massasi vodorod atomi massasi orqali hisobga olinadi. Nazariy chiziq tomchi modeli bo‘yicha: yengil yadrolarda u xato beradi. Yadro modelida sharchalar soni katta yadrolar uchun kamaytirilgan.',
 shot:{p:{A:56}},test:[[{A:4},'m',4.0026],[{A:4},'S',4.03298],[{A:56},'S',56.4634],[{A:235},'S',236.95894,.001]]};
// ---------------- 8.4 ----------------
const HV={gq:['Cs-137, γ; qo‘rg‘oshin',5.5,0x6d747c,20,1150],ga:['Cs-137, γ; alyuminiy',34,0xc9ced2,20,1150],ba:['Sr-90, β; alyuminiy',.6,0xc9ced2,4,1500],aq:['Am-241, α; qog‘oz',.01,0xf4f1e6,.05,900]},BG=20;
const CN=p=>{const q=HV[p.j];const v=q[4]*2**(-p.x/q[1]);return BG+(p.j==='ba'&&p.x>=4?2:v)};
LABS['8-4']={t:'Nurlanishni sanash va to‘sish',maq:'Geyger hisoblagichi bilan zarralarni sanab, turli to‘siqlar nurlanishni necha marta kamaytirishini o‘lchaymiz.',
 sav:'Ko‘rinmas nurdan himoyalanish uchun devor qancha qalin bo‘lishi kerak?',
 eq:[['mb','manba',-2.5,.1],['ts','toq',-.7,.1],['gm','gm',1.35,.1],['sn','timer',3.6,.5,-14,0,1.25]],
 w:[['gm.T1','sn.T1','b',{f:.4}]],
 cam:[.2,3.1,8.4,.3,.95,0],nm:{mb:'Yopiq o‘quv manbasi',ts:'To‘siq plastinkalari',gm:'Geyger–Myuller hisoblagichi',sn:'Sanagich (60 s)'},eye:['sn'],place:'gm',
 p:{x:{t:'To‘siq qalinligi',u:'mm',a:0,b:20,s:.5,v:0},j:{t:'Manba va to‘siq',o:Object.keys(HV).map(k=>[HV[k][0],k]),v:'gq'}},
 f:p=>({N:PO(CN(p),p.j+p.x)}),rd:{N:['60 s dagi sanoqlar','ta',0]},rec:['N'],calc:[['N − fon (20)','ta',r=>r.N-BG,'n'],['± √N','ta',r=>Math.sqrt(r.N),'s']],g:['x','N'],ser:'j',ind:'x',min:8,th:(x,p)=>CN({...p,x}),
 v:['to‘siq qalinligi, manba turi','60 s dagi sanoqlar soni','masofa, sanash vaqti'],
 up(V,p,r,t){const q=HV[p.j],g=V.part('ts','rot'),o=r.on;if(g){g.visible=p.x>0;g.scale.x=Math.max(.01,p.x/40)}V.color('ts','plas',q[2]);V.lcd('sn',[['60 s',o?String(r.N):'0','ta']],'r');const k=Math.max(0,(CN(p)-BG)/q[4]),c=p.j[0]==='a'?0xffd84a:p.j[0]==='b'?0x59c7ff:0x8dffb0,xl=-.7-p.x/80-.02,xr=-.7+p.x/80+.02;for(let i=0;i<5;i++){const y=1.1+(i-2)*.035,z=.1+((i*2)%5-2)*.03;V.ray('i'+i,o?[[-2.08,1.1,.1],[p.x?xl:.84,y,z]]:null,.008,c,.55);V.ray('o'+i,o&&p.x&&k>(i+.5)/5?[[xr,y,z],[.84,y,z]]:null,.008,c,.55)}},
 mt:'zarra naycha ichidagi gazni ionlab, bitta «tiq» hosil qiladi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);x.strokeStyle='#a9c4e0';x.lineWidth=4;x.strokeRect(180,70,400,180);MIC.line(x,[[180,160],[600,160]],'#ffd84a',3);MIC.tx(x,'anod ipi, +400 V',480,145,'#ffd84a',15);MIC.tx(x,'gaz',215,95,'#a9c4e0',16);const q=HV[p.j],k=(CN(p)-BG)/q[4],T=1.6,u=(t%T)/T,n=Math.floor(t/T),pass=hs('p'+n)<Math.max(.06,k);const W=Math.max(3,Math.min(46,p.x*2.3));if(p.x){x.fillStyle='#7b8289';x.fillRect(100-W/2,60,W,200)}const Y=110+hs('y'+n)*100,c=p.j[0]==='a'?'#ffd84a':p.j[0]==='b'?'#59c7ff':'#8dffb0',end=pass?420:100;const X=Math.min(end,20+u*900);MIC.dot(x,X,Y,9,c);if(pass&&X>200){for(let i=0;i<7;i++){const X1=210+i*30;if(X1<X){const f=Math.min(1,(X-X1)/160);MIC.dot(x,X1,Y+(160-Y)*f,5,'#59c7ff');MIC.dot(x,X1+8,Y+(Y>160?1:-1)*f*Math.abs((Y>160?245:75)-Y),5,'#ff8a7a')}}if(u>.6)MIC.tx(x,'TIQ!',610,60,'#ff8a7a',26)}MIC.cap(x,w,h,pass?'Zarra gazni ionladi, elektronlar ko‘chkisi ipga otildi':'To‘siq zarrani yutib qoldi')},
 demo:[{t:'Yopiq seziy-137 manbasi gamma nur chiqaradi. Hisoblagich 60 soniyada nechta zarra tushganini sanaydi.',p:{x:0,j:'gq'},on:true,f:['mb','gm','sn']},
 {t:'To‘siqsiz <b>1170 ta</b> atrofida. Manba bo‘lmasa ham 20 tacha sanaladi: bu <b>tabiiy fon</b>.',f:'sn'},
 {t:'Zarra gazni ionlab, ipga elektronlar ko‘chkisini yuboradi: bitta <b>tiq</b>.',mic:1,f:null},
 {t:'5,5 mm qo‘rg‘oshin: sanoq deyarli <b>2 marta</b> kamaydi. Yana 5,5 mm qo‘shsak, yana 2 marta.',mic:0,p:{x:5.5},f:['ts','sn']},
 {t:'Shu qalinlikdagi alyuminiy gammani deyarli <b>to‘smaydi</b>.',p:{j:'ga'},f:['ts','sn']},
 {t:'Alfa zarraga esa bitta <b>qog‘oz</b> yetadi: faqat fon qoldi.',p:{j:'aq',x:.5},f:['ts','sn']},
 {t:'Qalinlikni o‘zgartirib, yarim susayish qalinligini <b>o‘zingiz toping</b>.',p:{j:'gq',x:0},f:null}],
 ish:'Gamma va qo‘rg‘oshin uchun 0 dan 20 mm gacha 8 ta qalinlikda sanang. Keyin beta va alfa manbalarini sinab ko‘ring. Har sanoqqa fonni hisobga oling.',
 hyp:{a:'qo‘rg‘oshin qalinligi 2 marta oshirilsa (5,5 dan 11 mm ga)',b:'gamma nurlar sanog‘i (fonsiz)',o:['2 marta kamayadi','4 marta kamayadi','nolga tushadi']},
 q:[{t:'Fonni ayirib, gamma uchun qo‘rg‘oshinning yarim susayish qalinligini toping.',u:'mm',a:5.5,e:.1,s:'1150 dan 575 gacha kamayadigan qalinlik.',h:'N − 20 ustunidan foydalaning.'},{t:'22 mm qo‘rg‘oshin gammani (fonsiz) necha marta susaytiradi?',u:'marta',a:16,e:.1,s:'22/5,5 = 4 marta yarimlanish: 2⁴.',h:'O‘lchab bo‘lmaydi, qonuniyatdan hisoblang.'},{t:'400 ta sanoqning tasodifiy xatosi (√N) necha foiz?',u:'%',a:5,e:.03,s:'√400 = 20, 20/400.',h:'Ko‘proq sanasangiz, foizi kamayadi.'}],
 xul:'Gamma nur har 5,5 mm qo‘rg‘oshinda 2 marta kamaydi, butunlay to‘xtamadi. Beta zarralar 3–4 mm alyuminiyda, alfa esa qog‘ozda to‘xtadi. Takroriy sanoqlar √N ga yaqin tebranadi: bu asbob xatosi emas, yemirilishning tasodifiyligi.',
 lim:'Sanoqlarga Puasson tebranishi qo‘shilgan. Sochilgan nurlar va beta manbasining tormozlanish nurlanishi soddalashtirilgan. Haqiqiy manba bilan faqat ruxsatnomali laboratoriyada, o‘qituvchi ishlaydi.',
 shot:{p:{x:11,j:'gq'}},test:[[{x:0,j:'gq'},'N',1170,.07],[{x:5.5,j:'gq'},'N',595,.09],[{x:.5,j:'aq'},'N',20,.5],[{x:11,j:'gq'},'N',307,.12]]};
// ---------------- 8.5 ----------------
const MZ={ba:['Bariy-137m',153,900],rn:['Radon-220 (gaz)',55.6,900],x:['Noma’lum namuna',282,700]},A5=(p,t)=>MZ[p.z][2]*2**(-t/MZ[p.z][1]);
LABS['8-5']={t:'Yarim yemirilish davrini o‘lchash',maq:'Yangi ajratilgan radioaktiv namuna aktivligini vaqt bo‘yicha kuzatib, uning yarim yemirilish davrini topamiz.',
 sav:'Bitta yadro qachon yemirilishini hech kim bilmaydi. Unda milliardtasini qanday oldindan aytamiz?',
 eq:[['mb','manba',-2.3,.35],['gm','gm',-.35,.35],['mon','monitor',2.9,-1.0,-12,0,1.05],['sn','timer',1.5,1.15,-6]],
 w:[['gm.T1','sn.T1','b',{f:.3}],['sn.T2','mon.T1','b',{f:.5}]],
 cam:[.3,3.2,9,.3,1.1,-.1],nm:{mb:'Namuna (yopiq idishda)',gm:'Geyger–Myuller hisoblagichi',mon:'Yozib boruvchi ekran',sn:'Sekundomer va sanagich'},eye:['sn','mon'],place:'gm',
 p:{z:{t:'Radioaktiv namuna',o:Object.keys(MZ).map(k=>[MZ[k][0],k]),v:'ba'}},
 clock:{u:'s',rate:20,max:600,d:0,k:1},rt:30,go:'Sanashni boshlash',
 f:(p,t)=>{const T=Math.round(t/10)*10;return{t:T,N:PO(A5(p,T)+4,p.z+T)}},rd:{t:['Vaqt','s',0],N:['10 s dagi sanoqlar','ta',0]},rec:['t','N'],calc:[['N − fon (4)','ta',r=>r.N-4,'n'],['log₂(N₀/N)','',(r)=>Math.log2(MZ[r.z][2]/Math.max(1,r.N-4)),'l']],g:['t','N'],ser:'z',ind:'t',min:8,th:(t,p)=>A5(p,t)+4,
 v:['vaqt t, namuna turi','10 s dagi sanoqlar','masofa, sanash oralig‘i 10 s'],
 up(V,p,r,t){const o=r.on;V.lcd('sn',[['t',o?String(r.t):'0','s'],['N',o?String(r.N):'0','ta']],'r');const k=A5(p,t)/900;for(let i=0;i<5;i++)V.ray('i'+i,o&&k>i*.12?[[-1.88,1.1,.35],[-.86,1.1+(i-2)*.05,.35+((i*2)%5-2)*.04]]:null,.008,0x8dffb0,.2+.5*k);V.paint('mon',(x,w,h)=>{SC(x,w,h);const L=62,R=w-20,T=50,B=h-46,X=s=>L+(R-L)*s/600,Y=n=>B-(B-T)*n/1000;F(x,MZ[p.z][0],L,32,'#cfe0f0',21);F(x,'10 s dagi sanoqlar',w-20,32,'#8fb0cc',16,'right');x.strokeStyle='#22384f';x.lineWidth=1;for(let n=0;n<=1000;n+=200){x.beginPath();x.moveTo(L,Y(n));x.lineTo(R,Y(n));x.stroke();F(x,n,L-8,Y(n)+6,'#8fb0cc',15,'right')}for(let s=0;s<=600;s+=100)F(x,s,X(s),h-18,'#8fb0cc',15,'center');if(o)for(let s=0;s<=t+.01;s+=10){const n=PO(A5(p,s)+4,p.z+s);x.fillStyle='#59c7ff';x.globalAlpha=.45;x.fillRect(X(s)-3,Y(n),6,B-Y(n));x.globalAlpha=1;x.fillStyle='#ffe14a';x.beginPath();x.arc(X(s),Y(n),3.4,0,7);x.fill()}},`t ${NF(t,0)} s`)},
 mt:'har yadro tasodifiy lahzada yemiriladi, qolganlari soni esa qonunga bo‘ysunadi',
 mic(x,w,h,t,p,r){MIC.bg(x,w,h);const T=MZ[p.z][1],L=r&&r.on?r.t:0,k=2**(-L/T);let n=0;for(let i=0;i<240;i++){const X=40+(i%24)*22,Y=40+Math.floor(i/24)*22,a=hs('n'+i)<k;if(a)n++;MIC.dot(x,X,Y,8,a?'#8dffb0':'#26394f');if(a&&hs('f'+i+Math.floor(t*3))<.012)MIC.dot(x,X,Y,14,'#fff6b0')}MIC.tx(x,'240 dan',592,90,'#a9c4e0',15);MIC.tx(x,String(n),592,130,'#8dffb0',34);MIC.tx(x,'qoldi',592,160,'#a9c4e0',15);MIC.cap(x,w,h,`t = ${NF(L,0)} s, bu ${NF(L/T,1)} ta yarim yemirilish davri`)},
 demo:[{t:'Bariy-137m yangi ajratib olindi. Hisoblagich har 10 soniyada <b>sanaydi</b>.',p:{z:'ba'},on:false,tt:0,f:['mb','gm']},
 {t:'Boshlandi! Avval 900 ta atrofida, keyin tobora <b>kamayadi</b>. Vaqt 20 marta tezlashtirilgan.',on:true,f:['sn','mon']},
 {t:'Qaysi yadro yemirilishini bilib bo‘lmaydi, lekin har <b>153 soniyada</b> yarmi qoladi.',mic:1,f:null},
 {t:'Grafik hech qachon birdan nolga tushmaydi: 900, 450, 225, 112 …',mic:0,f:'mon'},
 {t:'Radon-220 da bu tezroq kechadi: davri <b>56 soniya</b>.',p:{z:'rn'},f:['mb','mon']},
 {t:'Noma’lum namunaning davrini <b>o‘zingiz toping</b>.',p:{z:'x'},f:null}],
 ish:'Sanashni boshlang, to‘xtatib-to‘xtatib kamida 8 vaqtda N ni yozing. Avval bariy, keyin noma’lum namuna.',
 hyp:{a:'ikki yarim yemirilish davri o‘tsa',b:'qolgan yadrolar',o:['chorak qismi','yarmi','hech biri qolmaydi']},
 q:[{t:'Bariy-137m ning yarim yemirilish davri necha s?',u:'s',a:153,e:.08,s:'N 900 dan 450 ga tushgan vaqt.',h:'Fonni (4) ayiring.'},{t:'Noma’lum namuna davri necha s?',u:'s',a:282,e:.1,s:'700 dan 350 ga tushish vaqti.',h:'log₂ ustuni 1 ga teng bo‘ladigan vaqtni toping.'},{t:'Bariyda 459 s dan keyin boshlang‘ich yadrolarning necha foizi qoladi?',u:'%',a:12.5,e:.03,s:'459/153 = 3 davr: 1/8.',h:'3 marta yarimlang.'}],
 xul:'Bariy-137m ning sanog‘i har 153 soniyada, radon-220 niki har 56 soniyada 2 marta kamaydi. Noma’lum namuna davri 282 s, ya’ni 4,7 daqiqa. Alohida sanoqlar √N atrofida sakraydi, lekin o‘rtacha chiziq N = N₀·2^(−t/T) ga aniq mos keladi.',
 lim:'Sanoqlarga Puasson tebranishi qo‘shilgan, fon 10 s da 4 ta. Vaqt 20 marta tezlashtirilgan. Namuna bir turdagi yadrolardan iborat deb olingan.',
 shot:{p:{z:'ba'},t:300},test:[[{z:'ba'},'N',904,.07,0],[{z:'ba'},'N',236,.13,300],[{z:'x'},'N',170,.16,570]]};
// ---------------- 8.6 ----------------
const GZ={n:'azot N₂',o:'kislorod O₂',h:'havo'},R6=p=>{const a=4000/(1+Math.exp((p.d-6.9)/.18)),q={n:1,o:0,h:.78}[p.g];return a+(p.d<40?34*q*(1-p.d/42)**.6:0)+2};
LABS['8-6']={t:'Birinchi yadro reaksiyasi: Rezerford tajribasi',maq:'Alfa zarralar bilan gazni «o‘qqa tutib», ularning yugurish yo‘lidan ancha uzoqqa yetgan yangi zarralarni qidiramiz.',nur:.55,
 sav:'Alfa zarra 7 cm da to‘xtaydi. Unda 28 cm uzoqdagi ekranda nima chaqnayapti?',
 eq:[['km','rkam',-.9,.2,0,0,1.15],['sn','timer',3.2,.7,-14,0,1.2]],w:[['km.T1','sn.T1','b',{f:.5}]],
 cam:[-.1,3.2,8.2,0,1.0,0],nm:{km:'Gazli kamera, manba va ekran',sn:'Chaqnash sanagichi (1 min)'},eye:['sn'],place:'sn',
 p:{d:{t:'Manbadan ekrangacha gaz qatlami (havoga keltirilgan)',u:'cm',a:2,b:50,s:1,v:4},g:{t:'Kameradagi gaz',o:[['azot N₂','n'],['kislorod O₂','o'],['havo','h']],v:'n'}},
 f:p=>({N:PO(R6(p),p.g+p.d)}),rd:{N:['1 min dagi chaqnashlar','ta',0]},rec:['N'],calc:[['√N','ta',r=>Math.sqrt(r.N),'s']],g:['d','N'],ser:'g',ind:'d',min:8,th:(d,p)=>R6({...p,d}),
 v:['gaz qatlami qalinligi, gaz turi','1 minutdagi chaqnashlar','manba, sanash vaqti'],
 up(V,p,r){const o=r.on,g=V.part('km','arm');if(g)g.position.x=1.45-p.d/50*2.75;V.lcd('sn',[['1 min',o?String(r.N):'0','ta']],'g');const s=V.o.km?-.9+1.15*(1.45-p.d/50*2.75):0,e=-.9+1.15*1.62,y=1.265,k=Math.min(1,6.9/p.d),x1=s+(e-s)*k;for(let i=0;i<4;i++)V.ray('a'+i,o?[[s+.06,y,.2],[x1,y+(i-1.5)*.05*Math.min(1,p.d/7),.2+((i*3)%4-1.5)*.05]]:null,.009,0xffd84a,.6);for(let i=0;i<2;i++)V.ray('p'+i,o&&p.d>8&&p.d<40&&p.g!=='o'?[[s+(x1-s)*.6,y+(i-.5)*.04,.2],[e,y+(i-.5)*.13,.2+(i-.5)*.1]]:null,.006,0xff6a5a,.7);V.color('km','zns',0xe8ecc8,{e:0x90ff90,i:o?Math.min(2,Math.log10(1+r.N)*.6):0})},
 mt:'alfa zarra azot yadrosiga urilib, proton uchib chiqadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const T=4,u=(t%T)/T,cx=300,cy=150,N=p.g!=='o',B=(X,Y,n,z,R)=>{for(let i=0;i<n;i++){const a=i*2.4,q=R*Math.sqrt(i/n);MIC.dot(x,X+q*Math.cos(a),Y+q*Math.sin(a),11,i%2===0&&i/2<z||i%2&&i<2*z-n?'#ff6a5a':'#8fa3b8')}};if(!N){B(cx,cy,16,8,42);const X=u<.5?20+u*2*220:240-(u-.5)*380,Y=u<.5?120:120-(u-.5)*160;B(X,Y,4,2,16);MIC.tx(x,'kislorod-16: deyarli reaksiyaga kirmaydi',330,250,'#a9c4e0',17)}else if(u<.45){B(cx,cy,14,7,40);B(20+u/.45*230,cy,4,2,16);MIC.tx(x,'azot-14',cx,230,'#a9c4e0',17);MIC.tx(x,'alfa',60,cy-40,'#ffd84a',17)}else{const v=(u-.45)/.55;B(cx+v*60,cy+v*25,17,8,44);MIC.dot(x,cx+40+v*330,cy-v*60,11,'#ff6a5a');MIC.tx(x,'kislorod-17',cx+v*60,cy+80,'#a9c4e0',17);MIC.tx(x,'proton',cx+40+v*300,cy-24-v*60,'#ff8a7a',17)}MIC.cap(x,w,h,N?'¹⁴N + ⁴He → ¹⁷O + ¹H':'Bunday energiyada kislorod proton chiqarmaydi')},
 demo:[{t:'Naycha ichida alfa manba, o‘ngda chaqnovchi ekran. Oraliqda <b>azot</b>.',p:{d:4,g:'n'},on:false,f:['km']},
 {t:'4 cm: alfa zarralar bemalol yetadi, minutiga <b>4000</b> ga yaqin chaqnash.',on:true,f:['km','sn']},
 {t:'9 cm: alfa zarralar 7 cm da to‘xtadi. Lekin ekranda hali ham minutiga <b>30 tacha</b> chaqnash bor!',p:{d:9},f:'sn'},
 {t:'Alfa azot yadrosiga urilib, undan <b>protonni</b> urib chiqargan. Azot kislorodga aylandi!',mic:1,f:null},
 {t:'Azotni kislorodga almashtirsak, uzoq chaqnashlar <b>yo‘qoladi</b>. Demak, sababchi azot.',mic:0,p:{g:'o'},f:['km','sn']},
 {t:'Yangi zarralarning yugurish yo‘lini <b>o‘zingiz o‘lchang</b>.',p:{g:'n',d:4},f:null}],
 ish:'Azotda 2 dan 50 cm gacha 8 ta masofada sanang (5–8 cm oralig‘ini batafsil). Kislorod bilan 4 va 15 cm da takrorlang.',
 hyp:{a:'azot o‘rniga kislorod to‘ldirilsa',b:'20 cm masofadagi chaqnashlar soni',o:['deyarli yo‘qoladi','o‘zgarmaydi','ortadi']},
 q:[{t:'Alfa zarralarning yugurish yo‘li necha cm?',u:'cm',a:7,e:.08,s:'Sanoq keskin tushadigan joy: 6,9 cm.',h:'5, 6, 7, 8 cm ni solishtiring.'},{t:'Uzoqqa uchuvchi zarralar necha cm dan keyin yo‘qoladi?',u:'cm',a:40,e:.08,s:'40 cm dan keyin faqat fon qoladi.',h:'35, 40, 45 cm.'},{t:'¹⁴N + ⁴He → X + ¹H. X ning massa soni?',u:'',a:17,e:.001,s:'14 + 4 = 17 + 1.',h:'Yuqoridagi sonlar yig‘indisi saqlanadi.'}],
 xul:'Alfa zarralar 7 cm gazda to‘xtadi. Azotda undan uzoqda ham, 40 cm gacha, minutiga 30 tacha chaqnash qoldi, kislorodda esa yo‘q. Demak, alfa zarra azot yadrosidan proton urib chiqargan: ¹⁴N + ⁴He → ¹⁷O + ¹H. Bu odam amalga oshirgan birinchi yadro reaksiyasi.',
 lim:'Sanoqlar tajriba tartibiga yaqin tanlangan, aniq tarixiy jadval emas. Haqiqatda bu reaksiya o‘n minglab alfadan bittasida ro‘y beradi. Masofa atmosfera bosimidagi havo qatlamiga keltirilgan: 50 cm ga yaqin qatlam yupqa plastinka va bosim yordamida hosil qilinadi.',
 shot:{p:{d:15,g:'n'}},test:[[{d:4,g:'n'},'N',4030,.05],[{d:20,g:'n'},'N',25,.5],[{d:50,g:'o'},'N',2,2]]};
// ---------------- 8.7 ----------------
const KE=p=>.90+.1*p.h/65-.03*p.b,R7=p=>200/(1-KE(p));
LABS['8-7']={t:'Reaktorni xavfsiz ishga tushirish',maq:'O‘quv simulyatorida boshqaruv tayoqchalarini sekin ko‘tarib, neytronlar sanog‘idan reaktor qachon kritik holatga yetishini oldindan hisoblaymiz.',nur:.6,
 sav:'Kritik holatga yetmasdan turib, u qayerda ekanini qanday bilish mumkin?',
 eq:[['rk','reaktor',-2.2,-.1,0,0,1.0],['mon','monitor',2.3,-.9,-12,0,1.15]],w:[['rk.T1','mon.T1','b',{f:.6}]],
 cam:[0,3.5,9.3,0,1.45,-.2],nm:{rk:'Reaktor maketi (kesilgan)',mon:'Boshqaruv simulyatori'},eye:['mon'],place:'mon',
 p:{h:{t:'Tayoqchalar ko‘tarilgan balandlik',u:'cm',a:0,b:60,s:5,v:0},b:{t:'Suvdagi bor kislotasi',o:[['yo‘q',0],['1 g/kg',1]],v:0}},
 f:p=>({N:R7(p)}),rd:{N:['Neytron datchigi','imp/s',0]},nz:{N:.004},rec:['N'],calc:[['10⁵/N','s',r=>1e5/r.N,'q'],['k = 1 − 200/N','',r=>1-200/r.N,'k']],g:['h','q'],ser:'b',ind:'h',min:8,th:(h,p)=>1e5/R7({...p,h}),
 v:['tayoqchalar balandligi, bor miqdori','neytron datchigi sanog‘i','neytron manbai 200 n/s'],
 up(V,p,r){const o=r.on,g=V.part('rk','rods');if(g)g.position.y=p.h/65*.95;const k=KE(p),b=Math.min(1,Math.log10(R7(p)/1500)/1.3);V.color('rk','yoq',0xc99a3a,{e:0x3a9dff,i:o?.15+Math.max(0,b)*2.2:0});V.lamp('rk.nur',0x4aa8ff,o?.4+Math.max(0,b)*3:0,4);V.paint('mon',(x,w,h)=>{SC(x,w,h);F(x,'Boshqaruv simulyatori',22,34,'#cfe0f0',21);F(x,o?'manba yoqilgan':'to‘xtatilgan',w-22,34,o?'#8dffb0':'#ff8a7a',17,'right');F(x,'Neytronlar',22,78,'#8fb0cc',16);F(x,o?NF(r.N,0):'0',22,122,'#63e6ff',42);F(x,'imp/s',22,148,'#8fb0cc',16);F(x,'Ko‘payish koeffitsiyenti',250,78,'#8fb0cc',16);F(x,o?'k = '+NF(k,4):'k = –',250,122,'#ffe14a',38);const X=250,W=w-275,Y=170;x.fillStyle='#17324a';x.fillRect(X,Y,W,22);x.fillStyle=k>.98?'#ff9a5c':'#8dffb0';x.fillRect(X,Y,W*Math.max(0,(k-.86)/.14),22);F(x,'0,86',X,Y+44,'#8fb0cc',14);F(x,'kritik holat 1',X+W,Y+44,'#ff8a7a',14,'right');F(x,`tayoqcha ${p.h} cm    bor ${p.b} g/kg`,22,h-72,'#a9c4e0',18);F(x,k>.99?'Diqqat: kritik holatga yaqin, avtomatika ko‘tarishni to‘xtatdi':'Himoya tizimi: tayyor',22,h-32,k>.99?'#ff9a5c':'#8dffb0',18)},`k ${NF(k,4)}`)},
 mt:'neytron yadroni bo‘ladi, yangi neytronlar esa keyingi yadrolarni',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const k=KE(p),T=6,u=(t%T)/T*6,G=Math.floor(u),f=u-G;const Y0=165;let n=6,c=[];for(let g=0;g<6;g++){c.push(n);n=Math.max(1,Math.round(6*k**((g+1)*5)))}for(let g=0;g<=Math.min(5,G);g++){const X=70+g*95;for(let i=0;i<c[g];i++){const Y=Y0+(i-(c[g]-1)/2)*38;const s=g<G||f>.6;MIC.dot(x,s?X-9:X,Y,13,'#c99a3a');if(s)MIC.dot(x,X+11,Y+6,11,'#a07a2c');if(g===G&&f<.6)MIC.dot(x,X-60+f*85,Y,6,'#59c7ff')}MIC.tx(x,`${c[g]}`,X,300,'#8dffb0',18)}for(let i=0;i<3;i++){x.fillStyle='#202327';const Hh=230*(1-p.h/65);x.fillRect(110+i*190,30,12,Math.max(6,Hh));x.strokeStyle='#8fa3b8';x.lineWidth=1.5;x.strokeRect(110+i*190,30,12,Math.max(6,Hh))}MIC.cap(x,w,h,`Bo‘linishlar soni so‘nib boradi: k = ${NF(k,3)} < 1. Tayoqchalar neytronni yutadi`)},
 demo:[{t:'Reaktor maketi. Qora <b>boshqaruv tayoqchalari</b> neytronlarni yutadi. Hozir ular to‘liq tushirilgan.',p:{h:0,b:0},on:true,f:['rk']},
 {t:'k = 0,90: 100 neytrondan keyingi avlodga 90 tasi yetadi. Datchik <b>2000</b> imp/s ko‘rsatyapti.',f:'mon'},
 {t:'Zanjir reaksiyasi o‘zini ushlab tura olmaydi, <b>so‘nadi</b>. Uni tashqi manba quvvatlab turibdi.',mic:1,f:null},
 {t:'Tayoqchalarni 30 cm ko‘tardik: k = 0,946, sanoq <b>3700</b>.',mic:0,p:{h:30},f:['rk','mon']},
 {t:'60 cm: k = 0,992, sanoq <b>26 000</b>! Kritik holat juda yaqin, avtomatika to‘xtatdi.',p:{h:60},f:['rk','mon']},
 {t:'Suvga bor qo‘shilsa, reaktor yana <b>uzoqlashadi</b>. Bu ikkinchi himoya.',p:{b:1},f:'mon'},
 {t:'1/N grafigini nolgacha davom ettirib, kritik balandlikni <b>o‘zingiz hisoblang</b>.',p:{h:0,b:0},f:null}],
 ish:'Borsiz holda 0 dan 60 cm gacha 7 ta balandlikda N ni yozing. 10⁵/N grafigi to‘g‘ri chiziq chiqadi: uni nolgacha davom ettiring. Bor bilan takrorlang.',
 hyp:{a:'tayoqchalar kritik holatga yaqinlashgani sari',b:'har 5 cm dan keyin sanoq',o:['bir xil miqdorda ortadi','tobora keskinroq ortadi','kamayadi']},
 q:[{t:'Borsiz suvda kritik balandlikni bashorat qiling.',u:'cm',a:65,e:.03,s:'10⁵/N = 0 bo‘ladigan joy.',h:'Chiziqni nolgacha davom ettiring.'},{t:'h = 40 cm (borsiz) da k qancha?',u:'',a:.9615,e:.004,s:'0,90 + 0,1·40/65.',h:'Hisob ustunidan o‘qing.'},{t:'Bor (1 g/kg) bilan kritik balandlik necha cm bo‘lardi?',u:'cm',a:84.5,e:.04,s:'Chiziq o‘ngga 19,5 cm siljiydi.',h:'Ikkinchi chiziqni ham davom ettiring.'}],
 xul:'Tayoqchalar ko‘tarilgan sari sanoq tobora tez o‘sdi, 1/N esa to‘g‘ri chiziq bo‘yicha kamaydi. Uni davom ettirib, kritik holat 65 cm da ekanini unga yetmasdan aniqladik. Operatorlar haqiqiy reaktorni ham aynan shunday, har qadamda bashorat qilib ishga tushiradi.',
 lim:'Bu soddalashtirilgan o‘quv simulyatori: k balandlikka chiziqli bog‘liq deb olingan (haqiqatda S shaklida), harorat ta’siri va kechikkan neytronlar kiritilmagan. Raqamlar aniq bir stansiyaga tegishli emas.',
 shot:{p:{h:45,b:0}},test:[[{h:0,b:0},'N',2000],[{h:30,b:0},'N',3714,.003],[{h:60,b:0},'N',26000,.003],[{h:0,b:1},'N',1538.5,.003]]};
// ---------------- 8.8 ----------------
const ZR={em:['elektron, 1 MeV',.511,1,-1],ep:['pozitron, 1 MeV',.511,1,1],pr:['proton, 5 MeV',938.3,5,1],al:['alfa, 5,5 MeV',3727,5.5,2],x:['noma’lum zarra',105.66,.02,-1]};
const PM=z=>{const q=ZR[z];return Math.sqrt(q[2]*q[2]+2*q[2]*q[1])},R8=p=>PM(p.z)/(299.79*p.B*1e-3*Math.abs(ZR[p.z][3]))*100;
LABS['8-8']={t:'Bulut kamerasi: zarrani izidan tanish',maq:'Magnit maydondagi bulut kamerasida zarralar izini o‘lchab, ularning zaryadi ishorasi va impulsini aniqlaymiz.',nur:.45,
 sav:'Ko‘zga ko‘rinmas zarraning kimligini uning izidan qanday bilamiz?',
 eq:[['bk','bulut',-1.5,.35,0,0,1.0],['psu','psu',-4.3,-1.5,16,0,.75],['mon','monitor',2.7,-1.1,-14,0,1.05]],
 w:[['psu.T1','bk.T1','r',{f:.6}],['psu.T2','bk.T2','b',{f:.8}]],
 cam:[-.1,4.6,8.2,-.1,.9,-.3],nm:{bk:'Bulut kamerasi va g‘altaklar',psu:'Magnit toki manbai',mon:'Kamera tasviri (yuqoridan)'},eye:['mon'],place:'mon',
 p:{B:{t:'Magnit induksiya',u:'mT',a:20,b:100,s:5,v:50},z:{t:'Zarra manbai',o:Object.keys(ZR).map(k=>[ZR[k][0],k]),v:'em'}},
 f:p=>({R:R8(p)}),rd:{R:['Iz egrilik radiusi','cm',1]},nz:{R:.012},rec:['R'],calc:[['BR','mT·m',r=>r.B*r.R/100,'b'],['p = 0,3·q·B·R','MeV/c',r=>.29979*r.B*r.R/100*Math.abs(ZR[r.z][3]),'p']],g:['B','R'],ser:'z',ind:'B',min:7,th:(B,p)=>R8({...p,B}),
 v:['magnit induksiya B, zarra turi','iz radiusi R','kamera bosimi, manba joyi'],
 up(V,p,r){const o=r.on,q=ZR[p.z],R=R8(p),s=Math.sign(q[3]),hv=p.z==='pr'||p.z==='al';V.lcd('psu',[['I',o?NF(p.B/10,1):'0,0','A'],['B',o?NF(p.B,0):'0','mT']],'b');const D=(x,w,h,sc,cx,cy,big)=>{// iz: pastdan yuqoriga
  const L=p.z==='al'?4.5:p.z==='pr'?36:60;for(let k=0;k<(big?3:3);k++){const off=(k-1)*3.2,RR=R*(1+(k-1)*.0);x.fillStyle='#eef6ff';for(let l=0;l<L;l+=hv?.05:.14){const a=l/RR,X=off+s*RR*(1-Math.cos(a)),Y=-11.5+RR*Math.sin(a);if(X*X+Y*Y>11.7*11.7&&l>2)break;if(a>5.6)break;const j=(hs(k+'j'+l.toFixed(2))-.5)*(hv?.35:.22),jy=(hs(k+'q'+l.toFixed(2))-.5)*(hv?.3:.2);x.globalAlpha=.45+.5*hs(k+'o'+l.toFixed(2));x.beginPath();x.arc(cx+(X+j)*sc,cy-(Y+jy)*sc,(hv?1.9:1.15)*(big?1:.8),0,7);x.fill()}}x.globalAlpha=1};
  V.paint('bk',(x,w,h)=>{x.fillStyle='#04070b';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'rgba(90,120,150,.28)');g.addColorStop(1,'rgba(40,60,80,.08)');x.fillStyle=g;x.fillRect(0,0,w,h);if(o)D(x,w,h,w/24,w/2,h/2,false)},'izlar');
  V.paint('mon',(x,w,h)=>{x.fillStyle='#05090e';x.fillRect(0,0,w,h);const sc=h/25,cx=h*.55,cy=h/2;x.strokeStyle='#1c3044';x.lineWidth=1;for(let c=-10;c<=10;c+=5){x.beginPath();x.moveTo(cx+c*sc,cy-11.7*sc);x.lineTo(cx+c*sc,cy+11.7*sc);x.moveTo(cx-11.7*sc,cy+c*sc);x.lineTo(cx+11.7*sc,cy+c*sc);x.stroke()}x.strokeStyle='#38506f';x.lineWidth=2;x.beginPath();x.arc(cx,cy,11.8*sc,0,7);x.stroke();if(o)D(x,w,h,sc,cx,cy,true);const X=h*1.1+6;F(x,'katak 5 cm',X,36,'#8fb0cc',16);F(x,'B ⊙ (bizga qarab)',X,64,'#8fb0cc',16);if(o){F(x,'R = '+(r.R>999?'> 1000':NF(r.R,1)),X,130,'#ffe14a',34);F(x,'cm',X,158,'#ffe14a',18);F(x,s>0?'o‘ngga egildi':'chapga egildi',X,206,'#8dffb0',19);F(x,hv?'iz qalin':'iz ingichka',X,236,'#8dffb0',19)}else F(x,'kutish',X,130,'#8fb0cc',24)},`R ${NF(r.R,1)} cm`)},
 mt:'zarra yo‘lida bug‘ tomchilarga aylanadi, magnit maydon esa yo‘lni egadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const s=Math.sign(ZR[p.z][3]),R=Math.min(2000,Math.max(120,R8(p)*16)),u=(t*.35)%1.15,hv=p.z==='pr'||p.z==='al';for(let i=0;i<90;i++)MIC.dot(x,hs('vx'+i)*w,hs('vy'+i)*290+8,2,'#26435f');for(let i=0;i<10;i++)for(let j=0;j<4;j++){if((i+j)%2)continue;const X=50+i*64,Y=40+j*78;x.strokeStyle='#38506f';x.lineWidth=1.5;x.beginPath();x.arc(X,Y,7,0,7);x.stroke();MIC.dot(x,X,Y,2,'#5c7da0')}const n=60;for(let i=0;i<n;i++){const v=i/n;if(v>u)break;const a=v*560/R,X=60+R*Math.sin(a),Y=165+s*R*(1-Math.cos(a));if(Y<5||Y>300)break;for(let k=0;k<(hv?4:2);k++)MIC.dot(x,X+(hs(i+'a'+k)-.5)*14,Y+(hs(i+'b'+k)-.5)*14,Math.min(5,1.5+(u-v)*7),'#e8f1ff')}const a=Math.min(u,1)*560/R;MIC.dot(x,60+R*Math.sin(a),165+s*R*(1-Math.cos(a)),8,s>0?'#ff6a5a':'#59c7ff');MIC.cap(x,w,h,'Ionlar atrofida tomchilar o‘sadi. Lorens kuchi yo‘lni egadi')},
 demo:[{t:'Kamera ichida o‘ta to‘yingan spirt bug‘i. Zarra o‘tgan joyda <b>tomchilar izi</b> qoladi.',p:{B:50,z:'em'},on:true,f:['bk']},
 {t:'Elektron izi chapga egildi, radiusi <b>9,5 cm</b>. Bir katak 5 cm.',f:'mon'},
 {t:'Magnit maydon zarraning yo‘lini <b>egadi</b>, tomchilar esa shu yo‘lni chizib beradi.',mic:1,f:null},
 {t:'Maydonni 100 mT qildik: iz <b>2 marta</b> kuchliroq egildi.',mic:0,p:{B:100},f:['bk','mon']},
 {t:'Mana g‘alati iz: elektronga o‘xshaydi, lekin <b>teskari</b> egilgan. Bu antizarra, pozitron!',p:{z:'ep',B:50},f:'mon'},
 {t:'Alfa zarra izi qalin, kalta va deyarli <b>to‘g‘ri</b>: u og‘ir.',p:{z:'al'},f:'mon'},
 {t:'Noma’lum zarraning impulsini <b>o‘zingiz toping</b>.',p:{z:'em',B:20},f:null}],
 ish:'Elektron uchun B ni 20 dan 100 mT gacha o‘zgartirib, R ni yozing. Keyin noma’lum zarrani 2–3 xil maydonda o‘lchang.',
 hyp:{a:'magnit induksiya 2 marta oshirilsa',b:'iz radiusi',o:['2 marta ortadi','2 marta kamayadi','o‘zgarmaydi']},
 q:[{t:'1 MeV li elektronning impulsi necha MeV/c?',u:'MeV/c',a:1.42,e:.03,s:'p = 0,3·50·0,095.',h:'Oxirgi ustun hamma B da deyarli bir xil.'},{t:'Noma’lum zarra impulsi necha MeV/c?',u:'MeV/c',a:2.06,e:.04,s:'50 mT da R = 13,7 cm.',h:'Bir necha B da o‘rtachalang.'},{t:'Elektron uchun 40 mT da R necha cm?',u:'cm',a:11.9,e:.03,s:'142/(0,3·40).',h:'O‘lchab ko‘ring.'}],
 xul:'Iz radiusi magnit maydonga teskari proporsional chiqdi: BR o‘zgarmaydi va zarra impulsini beradi. 1 MeV li elektronda p = 1,42 MeV/c. Pozitron izi xuddi shunday, faqat teskari tomonga egilgan: massasi bir xil, zaryadi qarama-qarshi. Noma’lum zarra manfiy, impulsi 2,06 MeV/c.',
 lim:'Tezlik kamerada o‘zgarmaydi deb olingan, haqiqatda elektron sekinlashib, izi spiral bo‘yicha torayadi. Izlar uchta namunaviy zarra uchun chizilgan. Kamera diametri 23,6 cm.',
 shot:{p:{B:50,z:'ep'}},test:[[{B:50,z:'em'},'R',9.48,.01],[{B:100,z:'em'},'R',4.74,.01],[{B:50,z:'x'},'R',13.7,.01],[{B:20,z:'al'},'R',1690,.02]]};
})();
})();
(()=>{(()=>{
const hs=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return(h>>>0)/4294967296};
const F=(x,s,X,Y,c='#e8f1ff',z=18,a='left')=>{x.fillStyle=c;x.font=`600 ${z}px Inter,Arial`;x.textAlign=a;x.fillText(s,X,Y)};
const SC=(x,w,h)=>{x.fillStyle='#07101a';x.fillRect(0,0,w,h)};
// ---------------- 9.1 ----------------
const TR=h=>.7**((1/Math.sin(h*Math.PI/180))**.678),IS=h=>1361*TR(h),TK=p=>20+IS(p.h)*.0095/180*2400*(1-Math.exp(-p.t*60/2400));
LABS['9-1']={t:'Quyosh quvvatini o‘lchash',maq:'Qora disk Quyoshda necha gradusga qizishini o‘lchab, avval Yerga tushayotgan nur quvvatini, keyin butun Quyosh quvvatini hisoblaymiz.',
 sav:'150 million km uzoqdagi yulduz quvvatini termometr bilan o‘lchash mumkinmi?',
 eq:[['ds','pirgel',-.9,.1,0,0,1.15],['tm','thermo',1.5,.2,-8,0,1.25],['sn','timer',3.2,.3,-14,0,1.15]],w:[['ds.T1','tm.T1','s',{air:1,up:-.3,z:-.2}]],
 cam:[.3,3.1,8.2,.4,1.25,0],nm:{ds:'Qora diskli kalorimetr',tm:'Termometr',sn:'Sekundomer'},eye:['tm','sn'],place:'tm',
 p:{t:{t:'Quyoshda turgan vaqt',u:'min',a:0,b:10,s:.5,v:0},h:{t:'Quyosh balandligi',o:[['20° (ertalab)',20],['45° (kuz, tush)',45],['72° (yoz, tush)',72]],v:45}},
 f:p=>({T:TK(p)}),rd:{T:['Disk harorati','°C',1]},nz:{T:.003},rec:['T'],calc:[['ΔT','°C',r=>r.T-20,'d'],['I = mcΔT/(αSt)','W/m²',r=>r.t?180*(r.T-20)/(.0095*r.t*60):0,'I'],['atmosferadan tashqarida','W/m²',r=>r.t?180*(r.T-20)/(.0095*r.t*60)/TR(r.h):0,'q']],g:['t','T'],ser:'h',ind:'t',min:8,th:(t,p)=>TK({...p,t}),
 v:['vaqt, Quyosh balandligi','disk harorati','disk: m = 0,2 kg, c = 900 J/(kg·K), S = 100 cm², α = 0,95'],
 up(V,p,r){const o=r.on,g=V.part('ds','rot'),a=p.h*Math.PI/180;if(g)g.rotation.x=-a;V.lcd('tm',[['T',NF(r.T,1),'°C']],'g');V.lcd('sn',[['t',NF(p.t,1),'min']],'b');const y=1.955,z=.1;for(let i=0;i<5;i++){const X=-.9+(i-2)*.2;V.ray('n'+i,o?[[X,y+4.2*Math.sin(a),z+4.2*Math.cos(a)],[X,y,z+.1]]:null,.012,0xffe9b0,.16+IS(p.h)/3200)}V.color('ds','qdisk',0x080808,{e:0xff5010,i:0})},
 mt:'Quyosh nuri diskka energiya beradi, disk esa atrofga ozgina qaytaradi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const g=x.createRadialGradient(0,150,20,0,150,150);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,'#ffd24a');g.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=g;x.fillRect(0,0,170,310);for(let k=0;k<6;k++){const R=130+((t*45+k*75)%450);x.strokeStyle=`rgba(255,215,90,${1-R/600})`;x.lineWidth=3;x.beginPath();x.arc(0,150,R,-.8,.8);x.stroke()}MIC.dot(x,560,150,13,'#4a9cff');x.strokeStyle='#a9c4e0';x.setLineDash([6,6]);x.lineWidth=2;x.beginPath();x.arc(0,150,560,-.4,.4);x.stroke();x.setLineDash([]);MIC.arr(x,150,262,540,262,'#a9c4e0',2);MIC.tx(x,'r = 1,5·10¹¹ m',350,246,'#a9c4e0',17);MIC.tx(x,'Yer',560,182,'#8fc0ff',17);MIC.cap(x,w,h,'Nur r radiusli ulkan sfera bo‘ylab tarqaladi: L = 4πr²·I')},
 demo:[{t:'Qora disk Quyoshga qaratilgan. Orqasida issiqlik izolyatsiyasi va termometr bor.',p:{t:0,h:45},on:false,f:['ds','tm']},
 {t:'Qopqoqni ochdik. 2 daqiqada disk <b>25,4 °C</b> gacha qizidi.',p:{t:2},on:true,f:['tm','sn']},
 {t:'Q = mcΔT = 0,2·900·5,4 ≈ 970 J. Bu 120 s da 95 cm² ga tushgan. Demak, <b>850 W/m²</b> atrofida.',f:'tm'},
 {t:'Quyosh bu quvvatni <b>hamma tomonga</b> sochadi. Yergacha bo‘lgan radiusda sfera yuzini hisoblash kifoya.',mic:1,f:null},
 {t:'10 daqiqada harorat 44 °C, lekin endi <b>sekinroq</b> ortyapti: disk issiqlik yo‘qotmoqda.',mic:0,p:{t:10},f:'tm'},
 {t:'Ertalab nur atmosferada uzoqroq yo‘l bosadi va <b>kuchsizroq</b>.',p:{h:20,t:5},f:['ds','tm']},
 {t:'Uch balandlik uchun o‘lchab, Quyosh quvvatini <b>o‘zingiz hisoblang</b>.',p:{h:45,t:0},f:null}],
 ish:'Bitta balandlikda t ni 0 dan 10 minutgacha o‘zgartirib, T ni yozing. I ni hisoblash uchun birinchi 2–3 minutdan foydalaning. Keyin boshqa balandlikda takrorlang.',
 hyp:{a:'Quyosh pastlasa (45° o‘rniga 20°)',b:'diskning qizish tezligi',o:['ortadi','kamayadi','o‘zgarmaydi']},
 q:[{t:'45° da nur quvvati zichligini toping (birinchi 2 minut bo‘yicha).',u:'W/m²',a:850,e:.05,s:'180·5,37/(0,0095·120) ≈ 850. Yo‘qotishsiz qiymat 867.',h:'I ustunidagi t = 1–2 min qiymati.'},{t:'Atmosferadan tashqarida nur zichligi 1361 W/m². r = 1,496·10¹¹ m da Quyosh quvvati necha 10²⁶ W?',u:'10²⁶ W',a:3.83,e:.02,s:'4π·(1,496·10¹¹)²·1361.',h:'Sfera yuzi 4πr².'},{t:'72° da t = 10 min dagi harorat necha °C?',u:'°C',a:46.4,e:.02,s:'O‘lchab yozing.',h:'Balandlikni 72° ga o‘tkazing.'}],
 xul:'Disk 45° balandlikda birinchi daqiqalarda minutiga 2,7 °C dan qizidi, bu 850–870 W/m² ga teng. Atmosfera yutilishini hisobga olsak, 1361 W/m² ga yaqin chiqadi. Uni Yer orbitasi radiusli sfera yuziga ko‘paytirib, Quyosh quvvati 3,8·10²⁶ W ekanini topdik.',
 lim:'Osmon ochiq, atmosfera o‘tkazishi soddalashtirilgan formula bilan olingan (toza havoda 0,7). Issiqlik yo‘qotish vaqti 40 minut. Quyoshga hech qachon to‘g‘ridan-to‘g‘ri qaramang.',
 shot:{p:{t:4,h:45}},test:[[{t:2,h:45},'T',25.37],[{t:10,h:45},'T',44.3],[{t:5,h:20},'T',29.7],[{t:0,h:72},'T',20]]};
// ---------------- 9.2 ----------------
const LN={a:[656.28,'Hα'],b:[486.13,'Hβ']},VG=d=>70*d+(hs('gal'+d)-.5)*600,C=299792.458,LO=p=>LN[p.l][0]*(1+VG(p.d)/C);
LABS['9-2']={t:'Koinot kengayishini o‘lchash',maq:'Turli uzoqlikdagi galaktikalar spektridagi vodorod chizig‘i qancha siljiganini o‘lchab, Habbl qonunini tekshiramiz.',nur:.3,
 sav:'Galaktikalar qayoqqa va qanday tezlikda ketmoqda?',
 eq:[['tl','teles',-2.5,.1,0,0,1.0],['mon','monitor',1.9,-.7,-10,0,1.2]],w:[['tl.T1','mon.T1','b',{f:.6}]],
 cam:[-.2,3.3,9.4,-.2,1.6,-.2],nm:{tl:'Teleskop va spektrograf',mon:'Kuzatuv ekrani'},eye:['mon'],place:'mon',
 p:{d:{t:'Galaktikagacha masofa',u:'Mpk',a:20,b:600,s:20,v:100},l:{t:'Vodorod chizig‘i',o:[['Hα, 656,3 nm','a'],['Hβ, 486,1 nm','b']],v:'a'}},
 f:p=>({la:LO(p)}),rd:{la:['Kuzatilgan to‘lqin uzunligi','nm',2]},nz:{la:.00006},rec:['la'],calc:[['z = Δλ/λ₀','',r=>r.la/LN[r.l][0]-1,'z'],['υ = cz','km/s',r=>(r.la/LN[r.l][0]-1)*C,'v'],['υ/d','km/(s·Mpk)',r=>(r.la/LN[r.l][0]-1)*C/r.d,'H']],g:['d','v'],ser:'l',ind:'d',min:8,th:d=>70*d,
 v:['galaktikagacha masofa','chiziqning kuzatilgan to‘lqin uzunligi','laboratoriyadagi λ₀'],
 up(V,p,r){const o=r.on;V.paint('mon',(x,w,h)=>{x.fillStyle='#02040a';x.fillRect(0,0,w,h);for(let i=0;i<110;i++){x.fillStyle=`rgba(255,255,255,${.2+.6*hs('sa'+i)})`;x.fillRect(hs('sx'+i)*w,hs('sy'+i)*h*.55,1.6,1.6)}const R=Math.max(5,Math.min(70,5200/(p.d+40))),gx=130,gy=h*.29,a=hs('ang'+p.d)*3;x.save();x.translate(gx,gy);x.rotate(a);x.scale(1,.45+.4*hs('inc'+p.d));const g=x.createRadialGradient(0,0,1,0,0,R*1.5);g.addColorStop(0,'rgba(255,244,214,1)');g.addColorStop(.25,'rgba(255,214,160,.75)');g.addColorStop(.6,'rgba(120,150,230,.35)');g.addColorStop(1,'rgba(90,110,220,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,R*1.5,0,7);x.fill();for(let i=0;i<150;i++){const q=hs('gi'+i+p.d),th=q*7+(i%2)*Math.PI,rr=R*1.4*q;x.fillStyle=`rgba(190,210,255,${.7*(1-q)})`;x.fillRect(rr*Math.cos(th)+(hs('jx'+i)-.5)*R*.2,rr*Math.sin(th)+(hs('jy'+i)-.5)*R*.2,1.7,1.7)}x.restore();F(x,`d = ${p.d} Mpk`,270,48,'#cfe0f0',22);F(x,`${LN[p.l][1]}: λ₀ = ${NF(LN[p.l][0],1)} nm`,270,84,'#8dffb0',19);F(x,o?`λ = ${NF(r.la,2)} nm`:'kutish',270,126,'#ffe14a',28);
 const L0=LN[p.l][0],A=L0-20,B=L0*1.15+10,X=l=>20+(w-40)*(l-A)/(B-A),Y=h-46,H=h*.36;x.strokeStyle='#22384f';x.strokeRect(20,Y-H,w-40,H);x.fillStyle='#8fb0cc';for(let l=Math.ceil(A/20)*20;l<=B;l+=20)F(x,l,X(l),h-18,'#8fb0cc',15,'center');x.setLineDash([6,5]);x.strokeStyle='#8dffb0';x.lineWidth=2;x.beginPath();x.moveTo(X(L0),Y);x.lineTo(X(L0),Y-H);x.stroke();x.setLineDash([]);if(o){x.strokeStyle='#ffcf70';x.lineWidth=2.4;x.beginPath();for(let i=20;i<w-20;i++){const l=A+(i-20)/(w-40)*(B-A),q=.16+.05*hs('n'+i+p.d)+.7*Math.exp(-(((l-LO(p))/1.1)**2));const y=Y-H*q;i===20?x.moveTo(i,y):x.lineTo(i,y)}x.stroke();const xo=X(LO(p));if(xo-X(L0)>16){x.strokeStyle='#ff6a5a';x.fillStyle='#ff6a5a';x.beginPath();x.moveTo(X(L0),Y-H+12);x.lineTo(xo-8,Y-H+12);x.stroke();x.beginPath();x.moveTo(xo,Y-H+12);x.lineTo(xo-10,Y-H+6);x.lineTo(xo-10,Y-H+18);x.fill()}}},`λ ${NF(r.la,2)} nm`)},
 mt:'fazo cho‘ziladi, yo‘ldagi yorug‘lik to‘lqini ham u bilan birga',
 mic(x,w,h,t,p){MIC.bg(x,w,h,'#050a14');const u=(t%9)/9,s=1+u*.9;for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){const X=320+i*62*s,Y=95+j*42*s;if(X>12&&X<628&&Y>0&&Y<205){const g=x.createRadialGradient(X,Y,1,X,Y,14);g.addColorStop(0,i||j?'#ffe7b8':'#8fc0ff');g.addColorStop(1,'rgba(120,140,230,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,14,0,7);x.fill()}}const P=[];for(let X=20;X<620;X+=3)P.push([X,252+16*Math.sin((X-320)/(7*s))]);const c=u<.33?'#59c7ff':u<.66?'#8dffb0':'#ff7a5a';MIC.line(x,P,c,3);MIC.cap(x,w,h,`Masofalar ${NF(s,2)} marta, to‘lqin uzunligi ham ${NF(s,2)} marta cho‘zildi`)},
 demo:[{t:'Teleskop uzoq galaktikaga qaratilgan. Yashil chiziq: vodorodning Yerdagi laboratoriyada o‘lchangan chizig‘i, <b>656,3 nm</b>.',p:{d:100,l:'a'},on:false,f:['tl','mon']},
 {t:'Galaktikada xuddi shu chiziq <b>671 nm</b> atrofida: qizil tomonga siljigan.',on:true,f:'mon'},
 {t:'z = Δλ/λ₀ ≈ 0,023. Bundan tezlik υ = cz ≈ <b>7000 km/s</b>.',f:'mon'},
 {t:'Galaktikalar fazo ichida «uchib ketmayapti». <b>Fazoning o‘zi</b> cho‘zilib, to‘lqinni ham cho‘zmoqda.',mic:1,f:null},
 {t:'5 marta uzoqdagi galaktika: siljish ham <b>5 marta</b> katta.',mic:0,p:{d:500},f:'mon'},
 {t:'Grafik chizib, Habbl doimiysini <b>o‘zingiz toping</b>.',p:{d:20},f:null}],
 ish:'20 dan 600 Mpk gacha kamida 8 ta galaktikani o‘lchang. Bitta galaktikada Hα va Hβ dan bir xil z chiqishini tekshiring.',
 hyp:{a:'galaktika 2 marta uzoqda bo‘lsa',b:'uning uzoqlashish tezligi',o:['2 marta katta','2 marta kichik','bir xil']},
 q:[{t:'Grafik qiyaligidan Habbl doimiysini toping.',u:'km/(s·Mpk)',a:70,e:.05,s:'Uzoq galaktikalarda υ/d ≈ 70.',h:'d > 300 Mpk nuqtalarini oling.'},{t:'z = 0,05 bo‘lgan galaktika necha Mpk uzoqda?',u:'Mpk',a:214,e:.05,s:'0,05·3·10⁵/70.',h:'Avval tezlikni toping.'},{t:'1/H₀ necha milliard yil? (1 Mpk = 3,086·10¹⁹ km)',u:'mlrd yil',a:14,e:.03,s:'3,086·10¹⁹/70 s = 4,4·10¹⁷ s.',h:'1 yil = 3,156·10⁷ s.'}],
 xul:'Uzoqlashish tezligi masofaga proporsional chiqdi, qiyalik 70 km/(s·Mpk) atrofida. Yaqin galaktikalarda nuqtalar ko‘proq sochildi, chunki ularning o‘z harakati bor. Bundan kengayish vaqti 14 milliard yil atrofida ekani kelib chiqadi.',
 lim:'Galaktikalar shartli, H₀ = 70 deb olingan. Fan hozir uni 67 dan 73 gacha baholaydi. υ = cz faqat kichik z da to‘g‘ri. Masofalar boshqa usul bilan (o‘ta yangi yulduzlar) o‘lchangan deb hisoblanadi.',
 shot:{p:{d:300}},test:[[{d:100,l:'a'},'la',671.6,.003],[{d:500,l:'a'},'la',732.9,.003],[{d:500,l:'b'},'la',542.9,.003]]};
// ---------------- 9.3 ----------------
const IZ={0:['izolyatsiyasiz',.9],1:['karton, 1 cm',1.5],2:['penoplast, 2 cm',2.7],3:['penoplast 2 cm + qo‘sh oyna',3.8]};
LABS['9-3']={t:'Loyiha sinovi: issiq uy modeli',maq:'Uycha modeliga turli izolyatsiya qo‘yib, bir xil haroratni ushlash uchun qancha quvvat kerakligini o‘lchaymiz va loyiha uchun eng maqbul variantni tanlaymiz.',
 sav:'Loyihangizdagi yechim haqiqatan yaxshi ekanini qanday isbotlaysiz?',
 eq:[['psu','psu',-4.1,-1.0,14,0,.8],['uy','uycha',-.6,0,0,0,1.15],['tm','thermo',2.3,.3,-10,0,1.2],['tt','thermo',3.8,.1,-16,0,1.0]],w:[['psu.T1','uy.T1','r',{f:.6}],['psu.T2','uy.T2','b',{f:.8}],['uy.T3','tm.T1','s',{air:1,up:.5}]],
 cam:[0,3.3,8.8,-.1,1.0,0],nm:{psu:'Isitgich manbai',uy:'Sinov uychasi (old devori shaffof)',tm:'Ichki harorat',tt:'Xona harorati'},eye:['psu','tm','tt'],place:'tm',
 p:{P:{t:'Isitgich quvvati',u:'W',a:0,b:10,s:.5,v:0},z:{t:'Izolyatsiya varianti',o:Object.keys(IZ).map(k=>[IZ[k][0],+k]),v:0}},
 f:p=>({T:20+p.P*IZ[p.z][1]}),rd:{T:['Ichki harorat (barqaror)','°C',1]},nz:{T:.006},rec:['T'],calc:[['ΔT','°C',r=>r.T-20,'d'],['P/ΔT (yo‘qotish)','W/°C',r=>r.T>20.5?r.P/(r.T-20):0,'k']],g:['P','T'],ser:'z',ind:'P',min:8,th:(P,p)=>20+P*IZ[p.z][1],
 v:['isitgich quvvati, izolyatsiya turi','barqaror ichki harorat','xona harorati 20 °C, uycha o‘lchami'],
 up(V,p,r){const o=r.on,P=o?p.P:0,T=o?r.T:20;V.lcd('psu',[['U',NF(Math.sqrt(P*14.4),1),'V'],['P',NF(P,1),'W']],'b');V.lcd('tm',[['ichki',NF(T,1),'°C']],'r');V.lcd('tt',[['xona','20,0','°C']],'g');const g=V.part('uy','izo');if(g)g.visible=p.z>0;if(p.z>0)V.color('uy','izol',p.z===1?0xa9814f:p.z===2?0xf4f4ee:0xf6dfe6);V.color('uy','kolba',0xf6f4ec,{e:0xffb060,i:P*.5});V.lamp('uy',0xffa860,P*.35,4);const k=P/10*(1/IZ[p.z][1]);for(let i=0;i<4;i++){const X=-1.55+i*.62;V.ray('q'+i,P>0?[0,1,2,3,4,5,6].map(j=>[X+.07*Math.sin(j*1.6),2.15+Math.abs(X+.6)*-.12+j*.13,.15]):null,.014,0xff7a40,Math.min(.75,.12+k*.75))}},
 mt:'barqaror holatda isitgich bergan issiqlik devordan chiqib ketgan issiqlikka teng',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const W=30+p.z*55,L=220,k=1/IZ[p.z][1],T=p.P*IZ[p.z][1];x.fillStyle=`rgba(255,110,50,${.1+Math.min(.5,T/60)})`;x.fillRect(0,0,L,300);x.fillStyle='rgba(60,130,220,.18)';x.fillRect(L+W,0,w,300);x.fillStyle=['#e9dcc3','#a9814f','#e8e8df','#f0d8e0'][p.z];x.fillRect(L,0,W,300);MIC.tx(x,`${NF(20+T,0)} °C`,90,40,'#ffd0a0',26);MIC.tx(x,'20 °C',540,40,'#a9d4ff',26);const n=Math.round(1+p.P);for(let i=0;i<n;i++){const u=(t*.25*(.4+k)+hs('i'+i))%1,X=L-60+u*(W+170),Y=80+i*(200/Math.max(1,n));MIC.arr(x,X,Y,X+34,Y,'#ff8a5a',5)}for(let i=0;i<26;i++){const v=2+Math.min(9,T*.25);MIC.dot(x,20+hs('x'+i)*185+Math.sin(t*v+i)*7,70+hs('y'+i)*220+Math.cos(t*v*1.2+i)*7,4,'#ffb080')}MIC.cap(x,w,h,`Yo‘qotish ${NF(k,2)} W har gradusga: ${IZ[p.z][0]}`)},
 demo:[{t:'Loyiha savoli: qaysi izolyatsiya arzon va yetarli? Uycha ichida lampa-isitgich bor.',p:{P:0,z:0},on:true,f:['uy']},
 {t:'5 W berdik. Harorat ko‘tarilib, <b>24,5 °C</b> da to‘xtadi: kirgan issiqlik chiqqaniga tenglashdi.',p:{P:5},f:['uy','tm']},
 {t:'Harorat barqaror bo‘lsa, isitgich quvvati <b>yo‘qotishga teng</b>.',mic:1,f:null},
 {t:'Penoplast qo‘ydik, quvvat o‘sha 5 W: <b>33,5 °C</b>.',mic:0,p:{z:2},f:['uy','tm']},
 {t:'Bitta o‘zgaruvchini almashtirdik, qolgani <b>bir xil</b>. Mana shu halol sinov.',f:null},
 {t:'To‘rt variantni sinab, tanlovingizni <b>raqam bilan asoslang</b>.',p:{P:0,z:0},f:null}],
 ish:'Kamida ikki variantda 4 tadan quvvatda haroratni yozing. Har variant uchun P/ΔT ni o‘rtachalang.',
 hyp:{a:'penoplast qo‘yilsa, quvvat esa o‘sha 5 W bo‘lsa',b:'xonadan farq ΔT',o:['taxminan 3 marta ortadi','o‘zgarmaydi','3 marta kamayadi']},
 q:[{t:'Izolyatsiyasiz uychada ΔT = 9 °C uchun necha W kerak?',u:'W',a:10,e:.03,s:'9/0,9.',h:'P/ΔT ≈ 1,11 W/°C.'},{t:'Penoplastli uychada shu ΔT = 9 °C uchun necha W kerak?',u:'W',a:3.33,e:.04,s:'9/2,7.',h:'Yo‘qotish 0,37 W/°C.'},{t:'Penoplast energiya sarfini necha foiz kamaytirdi?',u:'%',a:66.7,e:.03,s:'1 − 0,9/2,7.',h:'10 W va 3,33 W ni solishtiring.'}],
 xul:'Yo‘qotish izolyatsiyasiz 1,11, kartonda 0,67, penoplastda 0,37, qo‘sh oyna bilan 0,26 W/°C chiqdi. Penoplast sarfni 67 % kamaytirdi, qo‘sh oyna yana 10 foiz birligi qo‘shdi. Demak, birinchi qadam izolyatsiya, qo‘sh oyna esa mablag‘ bo‘lsa qo‘shiladi.',
 lim:'Harorat barqarorlashgandan keyingi qiymatlar darrov ko‘rsatiladi, haqiqatda 30–60 minut kutiladi. Isitish xavfsizligi uchun 12 V li lampa ishlatiladi, uycha qarovsiz qoldirilmaydi. Qiymatlar model uychaga tegishli.',
 shot:{p:{P:6,z:2}},test:[[{P:5,z:0},'T',24.5],[{P:5,z:2},'T',33.5],[{P:10,z:3},'T',58],[{P:0,z:1},'T',20]]};
// ---------------- 9.4 ----------------
const RL=E=>150*E**-.75,U4=p=>{const r=RL(p.E);return 5*r/(r+p.R)},N4=p=>U4(p)>2.5?(p.m==='t'?8:20):0;
LABS['9-4']={t:'Prototip: aqlli ko‘cha chirog‘i',maq:'Qorong‘i tushganda o‘zi yonadigan chiroq modelini sozlaymiz, yoqilish chegarasini va tundagi energiya sarfini o‘lchaymiz.',nur:.45,
 sav:'Chiroq qachon yonishini kim hal qiladi va bu «qaror»ni qanday sozlaymiz?',
 eq:[['psu','psu',-3.9,-1.5,14,0,.75],['ko','kochir',-1.6,.1,0,0,1.05],['bb','bread',1.65,1.25,0,0,1.0],['tr','transistor',1.8,1.22,0,.09,.8],['rz','rezb',2.0,.2,0,0,.8],['vm','dmm',3.1,-1.1,-10],['am','dmm',4.1,-.5,-16]],
 w:[['psu.T1','ko.T1','r',{f:.5}],['ko.T3','rz.T1','y',{f:.5}],['rz.T2','am.T1','g',{f:.6}],['vm.T1','rz.T1','s',{f:.5}]],
 cam:[.1,3.5,9.2,.15,1.15,-.1],nm:{psu:'5 V manba',ko:'Ko‘cha chirog‘i maketi',bb:'Sinov platasi',tr:'Tranzistor-kalit',rz:'Sozlash qarshiligi',vm:'Voltmetr (datchik)',am:'Milliampermetr (chiroq)'},eye:['vm','am'],place:'vm',
 p:{E:{t:'Ko‘cha yoritilganligi',u:'lx',a:1,b:100,s:1,v:100},R:{t:'Sozlash qarshiligi',u:'kΩ',a:5,b:100,s:5,v:25},m:{t:'Ish rejimi',o:[['doim to‘liq quvvat','d'],['harakat bo‘lmasa xira','t']],v:'d'}},
 f:p=>({U:U4(p),I:N4(p)}),rd:{U:['Datchik kuchlanishi','V',2],I:['Chiroq toki (o‘rtacha)','mA',1]},nz:{U:.005,I:.005},rec:['U','I'],calc:[['fotorezistor','kΩ',r=>r.R*r.U/Math.max(.01,5-r.U),'r'],['10 soatlik energiya','Wh',r=>5*r.I/1000*10,'w']],g:['E','U'],ser:'m',ind:'E',min:8,th:(E,p)=>U4({...p,E}),
 v:['yoritilganlik, sozlash qarshiligi, rejim','datchik kuchlanishi, chiroq toki','manba 5 V, yoqilish chegarasi 2,5 V'],
 up(V,p,r){const o=r.on,l=o&&r.I>0;V.lcd('psu',[['U',o?'5,00':'0,00','V']],'b');V.lcd('vm',[['U',o?NF(r.U):'0,00','V']],'g');V.lcd('am',[['I',o?NF(r.I,1):'0,0','mA']],'g');const a=V.part('rz','arm');if(a)a.position.x=-.6+1.2*(p.R-5)/95;V.color('ko','kolba',0xfdfbf2,{e:0xfff0c8,i:l?(p.m==='t'?2.5:6):0});V.lamp('ko',0xffe2a8,l?(p.m==='t'?2:4.5):0,5);const q=p.E/100;for(let i=0;i<3;i++)V.ray('k'+i,q>.03?[[-3.6+i*.35,4.4,1.4],[-2.5+i*.3,2.95,.5]]:null,.02,0xffe9b0,.08+.6*q)},
 mt:'fotorezistor qorong‘ida katta qarshilikka ega bo‘ladi va tranzistorni ochadi',
 mic(x,w,h,t,p){MIC.bg(x,w,h);const U=U4(p),on=U>2.5;MIC.line(x,[[150,30],[150,70]],'#ff8a7a',4);MIC.line(x,[[150,130],[150,190]],'#a9c4e0',4);MIC.line(x,[[150,250],[150,285]],'#59c7ff',4);x.strokeStyle='#e8f1ff';x.lineWidth=3;x.strokeRect(128,70,44,60);x.strokeRect(128,190,44,60);MIC.tx(x,`${p.R} kΩ`,80,100,'#e8f1ff',19);MIC.tx(x,`${NF(RL(p.E),1)} kΩ`,72,220,'#ffd84a',19);MIC.tx(x,'+5 V',150,18,'#ff8a7a',16);const k=Math.min(3,Math.ceil(p.E/30));for(let i=0;i<k;i++)MIC.arr(x,215+i*12,180+i*10,182,205+i*10,'#ffd84a',3);MIC.line(x,[[150,160],[330,160]],'#8dffb0',4);MIC.tx(x,`${NF(U)} V`,265,140,'#8dffb0',24);x.strokeStyle=on?'#8dffb0':'#5c7da0';x.beginPath();x.arc(362,160,34,0,7);x.stroke();MIC.tx(x,'kalit',362,160,on?'#8dffb0':'#8fa3b8',17);MIC.line(x,[[396,160],[500,160]],on?'#ffd84a':'#38506f',4);if(on)for(let i=0;i<4;i++)MIC.dot(x,396+((t*70+i*26)%104),160,6,'#59c7ff');MIC.dot(x,540,160,on?(p.m==='t'?32:40):30,on?(p.m==='t'?'#c9ad5a':'#fff0b0'):'#26394f');MIC.cap(x,w,h,on?'Kuchlanish 2,5 V dan yuqori: kalit ochiq, chiroq yoniq':'Yorug‘likda fotorezistor qarshiligi kichik: chiroq o‘chiq')},
 demo:[{t:'Prototip: ko‘cha maketi, ustunda <b>fotorezistor</b> va LED chiroq. Hozir yorug‘, 100 lx.',p:{E:100,R:25,m:'d'},on:true,f:['ko']},
 {t:'Datchikda <b>0,80 V</b>. Kalit 2,5 V dan ochiladi, demak, chiroq o‘chiq.',f:['vm','am']},
 {t:'Qorong‘i tushdi: 5 lx. Kuchlanish <b>3,21 V</b> ga chiqdi va chiroq o‘zi yondi!',p:{E:5},f:['ko','vm']},
 {t:'Qorong‘ida fotorezistor qarshiligi o‘sadi, ajratuvchi zanjirda kuchlanish <b>unga ko‘proq</b> tushadi.',mic:1,f:null},
 {t:'Harakat bo‘lmaganda xira yonsa, o‘rtacha tok 20 dan <b>8 mA</b> ga tushadi.',mic:0,p:{m:'t'},f:['ko','am']},
 {t:'Chiroq aynan 20 lx da yonadigan qilib <b>o‘zingiz sozlang</b>.',p:{E:100,m:'d'},f:null}],
 ish:'R = 25 kΩ da yoritilganlikni 100 dan 1 lx gacha kamaytirib, U va I ni yozing, yoqilish chegarasini toping. Keyin R ni o‘zgartirib, chegarani 20 lx ga keltiring.',
 hyp:{a:'sozlash qarshiligi kamaytirilsa',b:'chiroq yonadigan yoritilganlik',o:['ortadi (ertaroq yonadi)','kamayadi (kechroq yonadi)','o‘zgarmaydi']},
 q:[{t:'R = 25 kΩ da chiroq necha lx da yonadi?',u:'lx',a:11,e:.1,s:'Fotorezistor 25 kΩ bo‘lganda: 10,9 lx.',h:'8 dan 14 gacha 1 lx qadam bilan tekshiring.'},{t:'20 lx da yonishi uchun R necha kΩ (5 ga karrali)?',u:'kΩ',a:15,e:.01,s:'150·20^(−0,75) = 15,9 kΩ; eng yaqin sozlama 15 kΩ.',h:'20 lx da fotorezistor qarshiligini hisoblang.'},{t:'Tejamkor rejim energiyani necha foiz kamaytiradi?',u:'%',a:60,e:.03,s:'(20 − 8)/20.',h:'Tok yoki energiya ustunini solishtiring.'}],
 xul:'R = 25 kΩ da chiroq 11 lx dan past yoritilganlikda yondi. R ni 15 kΩ ga kamaytirib, chegarani 21–22 lx ga ko‘tardik. Harakatga qarab ishlash tundagi energiyani 1,0 dan 0,4 Wh ga, ya’ni 60 % ga kamaytirdi. Prototip talabga javob berdi, keyingi qadam uni real tunda sinash.',
 lim:'Fotorezistor egri chizig‘i namunaviy (150 kΩ, 1 lx da), har donasi 30 % gacha farq qiladi. Tejamkor rejimda harakat vaqtning 14 % ida bor, qolganida chiroq 6 mA da yonadi deb olingan. Haqiqiy chiroqda yonib-o‘chib turmasligi uchun gisterezis qo‘shiladi.',
 shot:{p:{E:4,R:25,m:'d'}},test:[[{E:100,R:25},'U',.798],[{E:5,R:25},'U',3.21],[{E:5,R:25,m:'t'},'I',8],[{E:100,R:25},'I',0]]};
})();
})();/* 3D laboratoriya boshqaruvi: 1) tizim tushuntiradi, 2) o'quvchi mustaqil bajaradi */
(()=>{'use strict';
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],DEF=window.LABS=window.LABS||{};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const nf=(v,d)=>(d==null?String(+(+v).toPrecision(4)):(+v).toFixed(d)).replace('.',',').replace('-','−');
const num=s=>{s=String(s).trim().replace(/\s/g,'').replace(/−/g,'-').replace(',','.');return /^[+-]?\d*\.?\d+(e[+-]?\d+)?$/i.test(s)?+s:NaN};
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('f11y-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('f11y-'+k,JSON.stringify(v))}catch(e){}}};
const rm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// qayta hosil qilinadigan asbob xatoligi: urinish raqami va sozlamalardan hisoblanadi
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return (h>>>0)/4294967295*2-1};
let S=null; // bitta 3D sahna, laboratoriyalar orasida ko'chadi
const b=(c,a,t)=>`<button type="button" class="${c}" ${a}>${t}</button>`;
class Lab{
 constructor(el){this.el=el;this.id=el.dataset.lab;const d=this.d=DEF[this.id];if(!d){el.textContent='Laboratoriya topilmadi: '+this.id;return}
  this.p={};for(const k in d.p)this.p[k]=d.p[k].v;this.on=false;this.t=0;this.mode='demo';this.step=-1;this.ph=0;
  this.st=Object.assign({n:1,A:[{id:1,rows:[]}],h:{},seen:0},LS.get('lab-'+this.id,{}));
  el.innerHTML=`<div class="lb-top" role="tablist" aria-label="Laboratoriya bosqichlari">${b('lb-tab','role="tab" data-m="demo" aria-selected="true"','<i>1</i> Tizim tushuntiradi')}${b('lb-tab','role="tab" data-m="own" aria-selected="false"','<i>2</i> Mustaqil bajaraman')}</div>
  <div class="lb-main"><div class="lb-stage" tabindex="0" role="group" aria-label="3D laboratoriya stendi: ${esc(d.t)}. Strelkalar bilan aylantiring, + va − bilan yaqinlashtiring, 0 bilan qaytaring."><p class="lb-wait">Laboratoriya jihozlari yuklanmoqda…</p><div class="lb-tools">${b('lb-ic','data-a="full" aria-label="To‘liq ekran" title="To‘liq ekran"','⛶')}${b('lb-ic','data-a="home" aria-label="Boshlang‘ich ko‘rinish" title="Boshlang‘ich ko‘rinish"','⌂')}${d.mic?b('lb-ic wide','data-a="mic" aria-pressed="false"','Ichki ko‘rinish'):''}</div><canvas class="lb-mic" width="640" height="400" hidden role="img" aria-label="Ichki ko‘rinish: ${esc(d.mt||'hodisaning mikroskopik sxemasi')}"></canvas><div class="lb-eye" aria-label="Asbob ekranlari yaqindan"></div></div><div class="lb-side"></div></div><div class="lb-low"></div><p class="vh" aria-live="polite"></p>`;
  this.stage=$('.lb-stage',el);this.side=$('.lb-side',el);this.low=$('.lb-low',el);this.live=$('.vh',el);
  el.addEventListener('click',e=>{const x=e.target.closest('button');if(x&&el.contains(x))this.act(x)});
  el.addEventListener('input',e=>this.inp(e.target));el.addEventListener('change',e=>this.inp(e.target,1));
  this.stage.addEventListener('keydown',e=>{if(e.target!==this.stage||!this.V)return;const c=this.V.c,t=this.V.ctl.target,o=c.position.clone().sub(t),sp=new F11Lab.T.Spherical().setFromVector3(o);const k={ArrowLeft:()=>sp.theta-=.12,ArrowRight:()=>sp.theta+=.12,ArrowUp:()=>sp.phi-=.08,ArrowDown:()=>sp.phi+=.08,'+':()=>sp.radius*=.9,'=':()=>sp.radius*=.9,'-':()=>sp.radius*=1.1}[e.key];if(e.key==='0'){this.V.camTo(this.d.cam);return}if(!k)return;e.preventDefault();k();sp.phi=Math.min(1.5,Math.max(.15,sp.phi));sp.radius=Math.min(17,Math.max(1.6,sp.radius));c.position.copy(t).add(o.setFromSpherical(sp));this.V.inval()});
  D.addEventListener('fullscreenchange',()=>{if(!D.fullscreenElement)this.full(false,1)});
  this.demoUI();this.mount();
 }
 async mount(){ // 3D sahna
  this.V=null;try{if(!window.F11Lab)throw Error('modul');if(S&&S.lab&&S.lab!==this){S.lab.V=null;S.lab.stage.classList.remove('on')}
   if(!S)S=new F11Lab.Stage($('.lb-stage',this.el));else{this.stage.prepend(S.r.domElement);S.host=this.stage;S.ro.disconnect();S.ro.observe(this.stage)}
   S.lab=this;if(await S.load(this.d)===false)return;this.V=S;this.stage.classList.add('on');$('.lb-wait',this.el).hidden=true;
   const E=$('.lb-eye',this.el);E.innerHTML='';for(const k of this.d.eye||Object.keys(S.scr)){const s=S.scr[k];if(!s)continue;const f=D.createElement('figure');f.append(s.c);if(s.c.width<s.c.height*1.25)s.c.classList.add('sq');s.c.setAttribute('role','img');const c=D.createElement('figcaption');c.textContent=(this.d.nm||{})[k]||k;f.append(c);E.append(f);s.fig=f}
   this.refresh();if(this.mode==='demo'&&this.step>=0)this.apply(this.d.demo[this.step]);if(this.mode==='own')this.stand();this.el.dispatchEvent(new CustomEvent('labready',{bubbles:true}))
  }catch(e){console.error(e);const w=$('.lb-wait',this.el);w.hidden=false;w.innerHTML=`3D ko‘rinish bu qurilmada ochilmadi (${esc(e.message)}). Tajribani asbob ko‘rsatishlari bilan davom ettiring: hisob modeli xuddi shu.`;this.stage.classList.add('nogl');this.fall=1;this.refresh()}
 }
 near(){if(!this.V&&!this.fall)this.mount()}
 // fizik holat
 calc(p=this.p,t=this.t,on=this.on,noise=0){const d=this.d;let r=d.f(p,t);r.on=on;if(noise&&d.nz)for(const k in d.nz)if(typeof r[k]==='number')r[k]*=1+d.nz[k]*hash([noise,k,...Object.values(p),d.clock?t.toFixed(1):0].join('|'));return r}
 get att(){return this.st.A[this.st.A.length-1]}
 refresh(){const nz=this.mode==='own'?this.att.id:0;this.r=this.calc(this.p,this.t,this.on,nz);if(this.V){this.V.pz=!!this.pause;this.V.upd(this.p,this.r,this.t)}if(this.fall){const E=$('.lb-eye',this.el);E.innerHTML=Object.entries(this.d.rd).map(([k,[n,u,dg]])=>`<figure><b>${this.on||this.d.free?nf(this.r[k],dg):'0'} ${u}</b><figcaption>${n}</figcaption></figure>`).join('')}
  if(this.V)for(const k in this.V.scr){const s=this.V.scr[k];if(s.fig)s.c.setAttribute('aria-label',(this.d.nm||{})[k]+': '+(s.txt||''))}
  if(!$('.lb-mic',this.el).hidden)this.mic()}
 mic(){const c=$('.lb-mic',this.el),x=c.getContext('2d');x.save();x.clearRect(0,0,c.width,c.height);this.d.mic(x,c.width,c.height,this.mt||0,this.p,this.r||this.calc());x.restore()}
 loop(){if(this.raf)return;let l=performance.now();const f=n=>{this.raf=0;const dt=Math.max(0,Math.min(.1,(n-l)/1000));l=n;let go=false;const c=this.d.clock;if(!this.el.isConnected)return;
   if(c&&this.on&&!this.pause){this.t=Math.min(c.max,this.t+dt*c.rate);if(this.t>=c.max){this.pause=true;this.say('Tajriba vaqti tugadi.');this.btns()}this.refresh();this.tm();go=true}
   if(!$('.lb-mic',this.el).hidden&&!rm()){this.mt=(this.mt||0)+dt;this.mic();go=true}
   if(this.d.spin&&this.on&&this.V&&!rm()&&!(c&&this.pause)){this.d.spin(this.V,this.p,this.r,dt);this.V.inval();go=true}
   if(go)this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
 tm(){const e=$('.lb-time b',this.el);if(e)e.textContent=nf(this.t*(this.d.clock.k||1),this.d.clock.d??1)+' '+this.d.clock.u}
 say(t){this.live.textContent=t}
 // parametrlar
 ctl(dis){return Object.entries(this.d.p).filter(([k,c])=>!c.h).map(([k,c])=>c.o?`<label class="lb-c">${c.t}<select data-p="${k}"${dis?' disabled':''}>${c.o.map(([t,v])=>`<option value="${v}"${v===this.p[k]?' selected':''}>${t}</option>`).join('')}</select></label>`:`<label class="lb-c"><span>${c.t}<output>${nf(this.p[k])}${c.u?' '+c.u:''}</output></span><input type="range" data-p="${k}" aria-label="${String(c.t).replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')}" min="${c.a}" max="${c.b}" step="${c.s}" value="${this.p[k]}"${dis?' disabled':''} aria-valuetext="${nf(this.p[k])} ${c.u||''}"></label>`).join('')}
 syncCtl(){for(const i of $$('[data-p]',this.side)){const k=i.dataset.p,c=this.d.p[k];i.value=this.p[k];if(!c.o){$('output',i.closest('label')).textContent=nf(this.p[k])+(c.u?' '+c.u:'');i.setAttribute('aria-valuetext',nf(this.p[k])+' '+(c.u||''))}}}
 setP(q,smooth){clearInterval(this.pi);const d=this.d;const go=v=>{Object.assign(this.p,v);this.syncCtl();this.refresh()};if(!smooth||rm())return go(q);const a={...this.p},t0=performance.now();this.pi=setInterval(()=>{const u=Math.min(1,(performance.now()-t0)/1400),v={};for(const k in q)v[k]=d.p[k]&&d.p[k].o?q[k]:u<1?Math.round((a[k]+(q[k]-a[k])*u)/(d.p[k].s))*d.p[k].s:q[k];go(v);if(u>=1)clearInterval(this.pi)},40)}
 power(on){this.on=on;this.pause=false;if(!on){this.t=0}this.refresh();if(on)this.loop()}
 // ----- 1-bosqich: tizim tushuntiradi -----
 li(){return {uz:0,ru:1,en:2}[window.TIL||'uz']}
 dt(s){return s.T?s.T[this.li()]:TR(s.t)}
 demoUI(){const d=this.d,n=d.demo.length,go=this.step>=0;this.low.innerHTML='';const sah=`<ol class="lb-sah" aria-label="Sahnalar">${d.demo.map((x,i)=>`<li>${b('',`data-a="dsah" data-i="${i}" ${i===this.step?'aria-current="step"':''} aria-label="${i+1}-sahna"`,i+1)}</li>`).join('')}</ol>`;
  this.side.innerHTML=!go?`<p class="lb-k">Namoyish · ${n} sahna</p><h3>${d.t}</h3><p>${d.maq}</p><ul class="lb-eq">${Object.entries(d.nm||{}).map(([k,v])=>`<li>${b('lb-l',`data-a="foc" data-id="${k}"`,v)}</li>`).join('')}</ul><div class="lb-r">${b('primary big','data-a="dgo"','▶ Ovozli namoyishni boshlash')}</div><p class="small muted">Tizim tajribani o‘zi bajaradi va har sahnani ovoz bilan tushuntiradi. Tugagach stend boshlang‘ich holatga qaytadi va navbat sizga o‘tadi.</p>${sah}${this.st.seen?`<p class="muted small">Namoyishni ko‘rgansiz. 2-bosqichga o‘tishingiz mumkin.</p>`:''}`:`<p class="lb-k">Namoyish · ${this.step+1} / ${n}</p><div class="bar"><i></i></div><div class="lb-say" lang="${window.TIL||'uz'}">${this.dt(d.demo[this.step])}</div><div class="lb-r">${b('primary','data-a="dpau" aria-pressed="false"','❚❚ To‘xtatib turish')}${b('secondary','data-a="dstop"','■ To‘xtatish')}</div><div class="lb-r">${b('secondary','data-a="dprev"'+(this.step?'':' disabled'),'← Oldingi')}${this.step<n-1?b('secondary','data-a="dnext"','Keyingi →'):b('primary','data-m="own"','2. Mustaqil bajaraman →')}</div>${sah}${this.ctl(true)}${d.clock?`<p class="lb-time">Vaqt: <b></b></p>`:''}<p class="small muted lb-vm" role="status"></p>`;if(d.clock&&go)this.tm()}
 apply(a){if(a.on!=null&&a.on!==this.on)this.power(a.on);if(a.pz!=null)this.pause=a.pz;if(a.time!=null){this.t=a.time;this.pause=!a.run;this.refresh();this.tm();if(a.run)this.loop()}if(a.p)this.setP(a.p,1);else this.refresh();if('f' in a&&this.V){this.V.focus(a.f);this.V.mark(a.f?[].concat(a.f)[0]:null)}if(this.d.mic&&a.mic!=null)this.micOn(a.mic)}
 // holat mashinasi: sahna -> ovoz -> ovoz tugadi -> keyingi sahna; oldingi sahnalar holati har safar qayta tiklanadi
 play(i){const d=this.d,s=d.demo[i],q={};OVOZ.stop();clearInterval(this.pi);this.step=i;for(const k in d.p)q[k]=d.p[k].v;let on=false,mic=0,tm=null;for(let j=0;j<i;j++)for(const a of [d.demo[j],...(d.demo[j].c||[]).map(x=>x[1])]){Object.assign(q,a.p||{});if(a.on!=null)on=a.on;if(a.mic!=null)mic=a.mic;if(a.time!=null)tm=a}
  this.demoUI();if(on!==this.on)this.power(on);if(tm&&s.time==null){this.t=tm.time;this.pause=!tm.run}if(d.mic&&!mic)this.micOn(0);this.setP(q);if(!('f' in s)&&this.V){this.V.focus();this.V.mark(null)}const au=!s.c&&!s.T&&this.V;const F=[].concat(s.f||[]);this.apply(au&&(s.p||s.on!=null||F.length>1)?{f:F[0]??null,...(s.mic!=null&&!s.mic?{mic:0}:{})}:s);const C=s.c?[...s.c]:au?[...(s.on!=null?[[.06,{on:s.on}]]:[]),...(s.p?[[s.on!=null?.2:.1,{p:s.p}]]:[]),...F.slice(1).map((x,j)=>[.3+.5*(j+1)/F.length,{f:x}]),...(s.mic?[[.15,{mic:1}]]:[]),...(s.time!=null||s.pz!=null?[[.1,{time:s.time,pz:s.pz,run:s.run}]]:[])].sort((a,b)=>a[0]-b[0]):[],l=window.TIL||'uz',tg=e=>{const x=D.createElement('i');x.innerHTML=e;return x.textContent},bar=$('.bar i',this.side),n=d.demo.length;
  if(i===n-1&&!this.st.seen){this.st.seen=1;this.keep()}
  OVOZ.say(s.o?s.o[this.li()]:tg(this.dt(s)),{l,p:[this.id],mode:m=>{const e=$('.lb-vm',this.side);if(e)e.textContent=m==='tts'?'Ovoz: qurilmaning o‘z ovozi.':m==='sub'?'Bu qurilmada shu tilda ovoz topilmadi: tushuntirish subtitr bilan boradi.':''},prog:f=>{if(bar)bar.style.width=(i+f)/n*100+'%';while(C.length&&C[0][0]<=f)this.apply(C.shift()[1])},end:()=>{while(C.length)this.apply(C.shift()[1]);if(i<n-1)this.play(i+1);else{this.go('own');this.say('Namoyish tugadi. Stend boshlang‘ich holatda, endi navbat sizda.')}}})}
 lang(){if(this.mode==='demo'){if(this.step>=0&&OVOZ.on)this.play(this.step);else if(this.step>=0)this.demoUI()}this.refresh()}
 micOn(o){const c=$('.lb-mic',this.el),x=$('[data-a=mic]',this.el);c.hidden=!o;x&&x.setAttribute('aria-pressed',!!o);if(o){this.mic();this.loop()}}
 // ----- 2-bosqich: mustaqil ish -----
 PH(){return ['Tayyorlash','Faraz','O‘lchash','Tahlil','Xulosa','Baho']}
 own(){const d=this.d,A=this.att,st=this.st;let h=`<ol class="lb-ph">${this.PH().map((t,i)=>`<li>${b('',`data-a="ph" data-i="${i}" ${i===this.ph?'aria-current="step"':''}${this.okPh(i)?' class="dn"':''}`,`<i>${this.okPh(i)?'✓':i+1}</i>${t}`)}</li>`).join('')}</ol>`;
  const next=(t='Davom etish →')=>`<div class="lb-r">${b('primary',`data-a="ph" data-i="${this.ph+1}"`,t)}</div>`;
  if(this.ph===0){const pl=d.place;h+=`<h3>Tayyorlash</h3><p>${d.sav||d.maq}</p><ol class="lb-do"><li class="${st.pl?'dn':''}"><b>Jihozni joylashtiring.</b> ${esc(d.nm[pl]||'')} stol chetida turibdi. ${b('secondary','data-a="place"'+(st.pl?' disabled':''),st.pl?'Joylashtirildi':'Joyiga qo‘yish')}</li><li class="${st.z?'dn':''}"><b>Nol holatini tekshiring.</b> Tajriba boshlanmagan. Asboblar nolni yoki boshlang‘ich qiymatni ko‘rsatyaptimi? ${b('secondary','data-a="zero"'+(st.z?' disabled':''),st.z?'Tekshirildi':'Tekshirdim')}</li></ol><table class="lb-v"><tr><th>Mustaqil (siz o‘zgartirasiz)</th><td>${d.v[0]}</td></tr><tr><th>Bog‘liq (o‘lchaysiz)</th><td>${d.v[1]}</td></tr><tr><th>Nazorat qilinadi</th><td>${d.v[2]}</td></tr></table>`+(st.pl&&st.z?next():'')}
  if(this.ph===1){const H=A.h||{};h+=`<h3>Farazim</h3><p>${d.sav||''}</p><div class="lb-h"><span>Agar <b>${d.hyp.a}</b>, </span><label>${d.hyp.b}<select data-h="d"><option value="">tanlang…</option>${d.hyp.o.map((t,i)=>`<option value="${i}"${H.d===String(i)?' selected':''}>${t}</option>`).join('')}</select></label><label>chunki<textarea data-h="w" rows="3" placeholder="sababini o‘z so‘zingiz bilan yozing">${esc(H.w||'')}</textarea></label></div><p class="lb-m" aria-live="polite"></p><div class="lb-r">${b('primary','data-a="hyp"','Farazni saqlash')}</div>`}
  if(this.ph===2){const R=d.rec.filter(k=>d.rd[k]);h+=`<h3>O‘lchash <span class="chip">${A.id}-urinish</span></h3><p class="small">${d.ish}</p>${this.ctl()}<div class="lb-r" data-run></div>${d.clock?`<p class="lb-time">Vaqt: <b></b></p>`:''}<div class="lb-read"><p class="small"><b>Asbob ekranidan o‘qing va yozing:</b></p>${R.map(k=>`<label>${d.rd[k][0]}, ${d.rd[k][1]||'son'}<input type="text" inputmode="decimal" autocomplete="off" data-r="${k}"></label>`).join('')}<div class="lb-r">${b('primary','data-a="add"','✎ Jadvalga qayd etish')}</div><p class="lb-m" aria-live="polite"></p></div>`+(A.rows.length>=d.min?next():`<p class="muted small">Kamida ${d.min} ta o‘lchov kerak. Hozir: ${A.rows.length}.</p>`)}
  if(this.ph===3){h+=`<h3>Tahlil</h3>${A.rows.length<d.min?`<p>Avval kamida ${d.min} ta o‘lchov yozing.</p>`:d.q.map((q,i)=>`<div class="lb-q"><p>${q.t}</p><div class="lb-r"><input type="text" autocomplete="off" data-q="${i}" value="${esc((A.q||{})[i]?.v||'')}" aria-label="Javob" placeholder="${q.u?'son, '+q.u:'son'}">${b('primary',`data-a="q" data-i="${i}"`,'Tekshirish')}</div><p class="lb-m" aria-live="polite">${(A.q||{})[i]?.ok?'✓ To‘g‘ri':''}</p></div>`).join('')}${d.th?`<div class="lb-r">${b('secondary',`data-a="th" aria-pressed="${!!this.th}"`,'Nazariy chiziqni ko‘rsatish')}</div>`:''}`+next()}
  if(this.ph===4){const X=A.x||{};h+=`<h3>Xulosam</h3><label class="lb-c">Dastlabki farazim<select data-x="f"><option value="">tanlang…</option>${['tasdiqlandi','qisman tasdiqlandi','tasdiqlanmadi'].map(t=>`<option${X.f===t?' selected':''}>${t}</option>`).join('')}</select></label><label class="lb-c">Dalil: qaysi o‘lchovlar buni ko‘rsatadi?<textarea data-x="t" rows="4">${esc(X.t||'')}</textarea></label><label class="lb-c">Tajribaning cheklovi va keyingi savolim<textarea data-x="c" rows="3">${esc(X.c||'')}</textarea></label><p class="lb-m" aria-live="polite"></p><div class="lb-r">${b('primary','data-a="fin"','Baholash →')}</div>`}
  if(this.ph===5){const g=this.score();h+=`<h3>Natija: ${g.s} / 8 ball</h3><table class="lb-v">${g.L.map(l=>`<tr><th>${l[0]}</th><td><b>${l[1]} / 2</b>${l[2]?`<br><span class="small">${l[2]}</span>`:''}</td></tr>`).join('')}</table><details class="sol"><summary>Namunaviy xulosa</summary><p>${d.xul}</p></details><details class="sol"><summary>Model chegarasi va asbob xatoligi</summary><p>${d.lim}</p>${d.nz?`<p>Asboblarga ko‘pi bilan ±${nf(Math.max(...Object.values(d.nz))*100,1)} % tasodifiy xatolik qo‘shilgan. U urinish raqami va sozlamalardan hisoblanadi, shuning uchun bir xil urinishda takrorlanadi.</p>`:''}</details><div class="lb-r">${b('primary','data-a="new"','Yangi urinish')}</div>`}
  this.side.innerHTML=h;this.btns();if(this.d.clock&&$('.lb-time',this.el))this.tm();this.table()}
 btns(){const x=$('[data-run]',this.side);if(!x)return;const c=this.d.clock;x.innerHTML=(!this.on?b('primary go','data-a="run"','▶ '+(this.d.go||'Boshlash')):(c?b('primary','data-a="pause"',this.pause?'▶ Davom ettirish':'❚❚ To‘xtatish'):'')+b('secondary','data-a="stop"',c?'↺ Qaytadan':'■ '+(this.d.stop||'O‘chirish')))}
 okPh(i){const A=this.att,s=this.st;return [s.pl&&s.z,A.h&&A.h.s,A.rows.length>=this.d.min,this.d.q.every((q,j)=>A.q&&A.q[j]&&A.q[j].ok),A.x&&A.x.s,A.x&&A.x.s][i]}
 score(){const d=this.d,A=this.att,h=A.h||{},x=A.x||{},R=A.rows,L=[];const vals=new Set(R.map(r=>r.p[d.ind]??r[d.ind]));
  L.push(['Faraz va reja',!h.s?0:(h.w||'').trim().length>=15?2:1,!h.s?'2-qadamda faraz tanlang va saqlang.':(h.w||'').trim().length>=15?'':'Farazga «chunki …» sababini to‘liq yozing.']);
  L.push(['O‘lchash',!R.length?0:R.length>=d.min&&vals.size>=Math.min(4,d.min)?2:1,R.length>=d.min&&vals.size>=Math.min(4,d.min)?'':`${d.v[0]} ning yana bir nechta har xil qiymatida o‘lchab, jadvalni to‘ldiring.`]);
  const q=d.q.filter((_,i)=>A.q&&A.q[i]&&A.q[i].ok).length;L.push(['Tahlil',q===d.q.length?2:q?1:0,q===d.q.length?'':'Grafikdagi ikki nuqtani oling, formulaga qo‘ying va hisob savollarini qayta tekshiring.']);
  const t=(x.t||'').trim().length>=20,c=(x.c||'').trim().length>=10&&x.f;L.push(['Xulosa',t&&c?2:t||c?1:0,t&&c?'':!t?'Xulosada kamida ikki o‘lchovni son bilan keltiring.':'Farazni baholang, tajriba cheklovini va keyingi savolni yozing.']);
  return {s:L.reduce((a,l)=>a+l[1],0),L}}
 cols(){const d=this.d,o=[];for(const k in d.p)if(d.show?d.show.includes(k):!d.p[k].h)o.push(['p',k,d.p[k].t+(d.p[k].u?', '+d.p[k].u:'')]);d.rec.forEach(k=>d.rd[k]&&o.push(['r',k,d.rd[k][0]+(d.rd[k][1]?', '+d.rd[k][1]:'')]));(d.calc||[]).forEach((c,i)=>o.push(['c',i,c[0]+(c[1]?', '+c[1]:'')]));return o}
 val(r,k){const d=this.d;if(k in r)return r[k];if(k in r.p)return r.p[k];const c=(d.calc||[]).find(c=>c[3]===k);return c?c[2]({...r.p,...r}):NaN}
 cell(r,[t,k]){const d=this.d;if(t==='p'){const c=d.p[k];return c.o?c.o.find(o=>o[1]===r.p[k])?.[0]:nf(r.p[k])}if(t==='r')return nf(r[k]);const v=d.calc[k][2]({...r.p,...r});return isFinite(v)?nf(v):'–'}
 lab(k){const d=this.d;if(d.rd[k])return d.rd[k][0]+', '+d.rd[k][1];if(d.p[k])return d.p[k].t+', '+(d.p[k].u||'');const c=(d.calc||[]).find(c=>c[3]===k);return c?c[0]+', '+c[1]:k}
 table(){const d=this.d,A=this.att,C=this.cols();if(this.ph<2){this.low.innerHTML='';return}
  const all=this.st.A;this.low.innerHTML=`<div class="lb-t"><div class="tw" tabindex="0" role="region" aria-label="O‘lchovlar jadvali"><table class="t"><caption>O‘quvchi qaydlari, ${A.id}-urinish. Qatorni bossangiz, grafikdagi nuqtasi ajraladi.</caption><thead><tr><th scope="col">№</th>${C.map(c=>`<th scope="col">${c[2]}</th>`).join('')}<th scope="col"><span class="vh">Amal</span></th></tr></thead><tbody>${A.rows.map((r,i)=>`<tr data-row="${i}"${this.sel===i?' class="sel"':''}><td>${b('lb-l',`data-a="sel" data-i="${i}" aria-label="${i+1}-nuqtani grafikda ko‘rsatish"`,i+1)}</td>${C.map(c=>`<td>${this.cell(r,c)}</td>`).join('')}<td>${b('lb-l',`data-a="del" data-i="${i}" aria-label="${i+1}-qatorni o‘chirish"`,'×')}</td></tr>`).join('')||`<tr><td colspan="${C.length+2}" class="muted">Hali o‘lchov yo‘q.</td></tr>`}</tbody></table></div><div class="lb-r">${b('secondary','data-a="csv"','CSV saqlash')}${b('secondary','data-a="new"','Yangi urinish')}${all.length>1?`<label class="lb-cmp">Taqqoslash<select data-cmp><option value="">yo‘q</option>${all.slice(0,-1).map(a=>`<option value="${a.id}"${this.cmp==a.id?' selected':''}>${a.id}-urinish (${a.rows.length} o‘lchov)</option>`).join('')}</select></label>`:''}</div><textarea class="lb-csv" rows="4" readonly hidden aria-label="CSV matni"></textarea></div><div class="lb-g">${this.graph()}</div>`}
 graph(){const d=this.d,[kx,ky]=d.g,A=this.att,P=[];const add=(rows,o)=>rows.forEach((r,i)=>{const x=this.val(r,kx),y=this.val(r,ky);if(isFinite(x)&&isFinite(y))P.push({x,y,s:d.ser?d.p[d.ser].o.findIndex(q=>q[1]===r.p[d.ser]):0,i,o})});
  const old=this.cmp&&this.st.A.find(a=>a.id==this.cmp);if(old)add(old.rows,1);add(A.rows,0);
  const cx=d.p[kx];let xs=P.map(p=>p.x),ys=P.map(p=>p.y),x0,x1;if(cx&&!cx.o){x0=cx.a;x1=cx.b}else{x0=Math.min(0,...xs);x1=Math.max(...xs,x0+1e-12)}
  const T=[];if(this.th&&d.th){const L=d.ser?d.p[d.ser].o.map(o=>o[1]):[null];L.forEach((s,j)=>{const base=A.rows.filter(r=>!d.ser||r.p[d.ser]===s).pop();if(!base)return;const l=[];for(let i=0;i<=60;i++){const x=x0+(x1-x0)*i/60,y=d.th(x,{...base.p},base);if(isFinite(y))l.push([x,y])}T.push([j,l])});ys=ys.concat(T.flatMap(t=>t[1].map(q=>q[1])))}
  if(!ys.length)return `<p class="muted">Grafik birinchi o‘lchovdan keyin paydo bo‘ladi: gorizontal o‘qda ${this.lab(kx)}, vertikal o‘qda ${this.lab(ky)}.</p>`;
  let y0=Math.min(0,...ys),y1=Math.max(0,...ys);if(y1===y0)y1=y0+1;y1+=(y1-y0)*.08;const nice=(a,z)=>{const r=(z-a)/5,m=10**Math.floor(Math.log10(r)),s=[1,2,2.5,5,10].find(k=>k*m>=r)*m,o=[];for(let v=Math.ceil(a/s)*s;v<=z+1e-9*Math.abs(z);v+=s)o.push(+v.toPrecision(10));return o};
  const X=v=>64+(v-x0)/(x1-x0)*410,Y=v=>250-(v-y0)/(y1-y0)*215,cs=['var(--g1)','var(--g2)','var(--g3)','var(--g4)','var(--g5)'];const sh=(p)=>{const x=X(p.x),y=Y(p.y),c=cs[p.s%5],z=!p.o&&this.sel===p.i?9:5.5;const a=`fill="${p.o?'none':c}" stroke="${c}" stroke-width="2"`;return p.s%3===1?`<rect x="${x-z}" y="${y-z}" width="${2*z}" height="${2*z}" ${a}/>`:p.s%3===2?`<path d="M${x} ${y-z-1}l${z+1} ${2*z}h${-2*z-2}z" ${a}/>`:`<circle cx="${x}" cy="${y}" r="${z}" ${a}/>`};
  return `<svg viewBox="0 0 500 310" role="img" aria-label="${(q=>esc(q[window.TIL==='ru'?1:window.TIL==='en'?2:0]))((a=>[`Grafik: tik o‘qda ${a(ky)}, gorizontal o‘qda ${a(kx)}, ${P.length} nuqta. Qiymatlar jadvalda.`,`График: по вертикали ${a(ky)}, по горизонтали ${a(kx)}, точек ${P.length}. Значения в таблице.`,`Graph: ${a(ky)} on the vertical axis, ${a(kx)} on the horizontal axis, ${P.length} points. The values are in the table.`])(k=>window.TRC?TRC(this.lab(k)):this.lab(k)))}">${nice(x0,x1).map(v=>`<path class="gr" d="M${X(v)} 35V250"/><text x="${X(v)}" y="267" text-anchor="middle">${nf(v)}</text>`).join('')}${nice(y0,y1).map(v=>`<path class="gr" d="M64 ${Y(v)}H474"/><text x="58" y="${Y(v)+4}" text-anchor="end">${nf(v)}</text>`).join('')}<path class="ax" d="M64 35V250H474"/>${T.map(([j,l])=>`<path d="M${l.map(q=>X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join('L')}" fill="none" stroke="${cs[j%5]}" stroke-width="2" stroke-dasharray="6 5"/>`).join('')}${P.map(sh).join('')}<text x="269" y="292" text-anchor="middle" class="al">${esc(this.lab(kx))}</text><text x="64" y="22" class="al">${esc(this.lab(ky))}</text></svg><p class="lb-leg">${d.ser?d.p[d.ser].o.map((o,j)=>`<span><i style="background:${cs[j%5]}" class="s${j%3}"></i>${o[0]}</span>`).join(''):''}${T.length?'<span><i class="dash"></i>nazariy model</span>':''}${old?'<span><i class="hol"></i>oldingi urinish</span>':''}</p>`}
 keep(){const s=this.st;LS.set('lab-'+this.id,s);const g=this.att.x&&this.att.x.s?this.score().s:0;if(g)this.el.dispatchEvent(new CustomEvent('labscore',{bubbles:true,detail:{id:this.id,s:g}}))}
 msg(t,ok,e){const m=e||$('.lb-m',this.side);if(m){m.textContent=t;m.className='lb-m '+(ok?'ok':'no')}}
 act(x){const a=x.dataset.a,A=this.att,st=this.st,d=this.d;
  if(x.dataset.m)return this.go(x.dataset.m);
  this.near();
  if(a==='full')this.full(!this.el.classList.contains('full'));
  else if(a==='home')this.V&&(this.V.mark(null),this.V.camTo(d.cam));
  else if(a==='mic')this.micOn($('.lb-mic',this.el).hidden);
  else if(a==='foc'){this.V&&(this.V.focus(x.dataset.id),this.V.mark(x.dataset.id))}
  else if(a==='dgo')this.play(0);
  else if(a==='dsah')this.play(+x.dataset.i);
  else if(a==='dnext'||a==='dprev'){this.play(this.step+(a==='dnext'?1:-1));$('[data-a=dnext],[data-m=own].primary',this.side)?.focus({preventScroll:true})}
  else if(a==='dpau'){const z=OVOZ.pause();x.setAttribute('aria-pressed',z);x.textContent=z?'▶ Davom ettirish':'❚❚ To‘xtatib turish';if(d.clock&&this.on){this.pause=z;if(!z)this.loop()}}
  else if(a==='dstop')this.go('demo');
  else if(a==='ph'){this.ph=+x.dataset.i;this.own()}
  else if(a==='place'){st.pl=1;this.stand(0,1);this.keep();this.own()}
  else if(a==='zero'){st.z=1;this.keep();this.own()}
  else if(a==='hyp'){const h=A.h=A.h||{};if(!h.d)return this.msg('Avval taxminni tanlang.');if((h.w||'').trim().length<5)return this.msg('«Chunki …» qismini yozing: sababni o‘ylab ko‘ring.');h.s=1;this.keep();this.ph=2;this.own()}
  else if(a==='run'){this.power(true);this.btns();this.tm&&d.clock&&this.tm()}
  else if(a==='pause'){this.pause=!this.pause;this.btns();this.refresh();if(!this.pause)this.loop()}
  else if(a==='stop'){this.power(false);this.btns();d.clock&&this.tm()}
  else if(a==='add')this.add();
  else if(a==='del'){A.rows.splice(+x.dataset.i,1);this.sel=null;this.keep();this.own()}
  else if(a==='sel'){this.sel=this.sel===+x.dataset.i?null:+x.dataset.i;this.table()}
  else if(a==='q'){const i=+x.dataset.i,q=d.q[i],e=$('.lb-m',x.closest('.lb-q')),v=num($(`[data-q="${i}"]`,this.side).value.replace(/[^\d.,+\-−e]+$/i,''));A.q=A.q||{};const T=typeof q.a==='function'?q.a(A.rows.map(r=>({...r.p,...r})),A):q.a;if(isNaN(v))return this.msg('Son kiriting.',0,e);const ok=Math.abs(v-T)<=Math.max(Math.abs(T)*(q.e||.06),1e-12);A.q[i]={v:$(`[data-q="${i}"]`,this.side).value,ok:ok?1:0};this.msg(ok?'✓ To‘g‘ri. '+(q.s||''):'Hali mos emas. '+(q.h||''),ok,e);this.keep()}
  else if(a==='th'){this.th=!this.th;this.own()}
  else if(a==='fin'){const X=A.x=A.x||{};if(!X.f||(X.t||'').trim().length<5)return this.msg('Farazga baho bering va dalil yozing.');X.s=1;this.keep();this.ph=5;this.own()}
  else if(a==='new'){st.n++;st.A.push({id:st.n,rows:[]});if(st.A.length>6)st.A.shift();this.sel=null;this.ph=1;this.power(false);this.keep();this.own()}
  else if(a==='csv')this.csv();
 }
 go(m){const d=this.d;this.near();OVOZ.stop();this.mode=m;$$('.lb-tab',this.el).forEach(t=>t.setAttribute('aria-selected',t.dataset.m===m));this.power(false);clearInterval(this.pi);if(this.V){this.V.mark(null);this.V.focus()}for(const k in d.p)this.p[k]=d.p[k].v;this.micOn(0);if(m==='own'){this.stand();this.own()}else{this.step=-1;this.stand(1);this.demoUI();this.refresh()}}
 // tayyorlash: bitta jihoz chetda turadi
 stand(home,anim){const k=this.d.place;if(!this.V||!this.V.o[k])return;const o=this.V.o[k],h=o.userData.home,off=!home&&!this.st.pl,ao=o.userData.ao;const to=off?[h.x*.55+(h.x>0?.5:-.5),h.y,Math.min(3.1,h.z+3)]:[h.x,h.y,h.z];const put=v=>{o.position.set(...v);if(ao)ao.visible=!off;this.V.nw=off;this.V.wdirty=1;this.refresh()};if(!anim||rm())return put(to);const f=o.position.toArray(),t0=performance.now(),q=setInterval(()=>{const u=Math.min(1,(performance.now()-t0)/900),e=u*u*(3-2*u);o.position.set(...f.map((v,i)=>v+(to[i]-v)*e+(i===1?Math.sin(u*Math.PI)*.7:0)));this.V.inval();if(u>=1){clearInterval(q);put(to)}},16)}
 inp(t,ch){const d=t.dataset,A=this.att;if(d.p){const c=this.d.p[d.p];let v=c.o&&typeof c.o[0][1]==='string'?t.value:+t.value;if(!c.o){if(!isFinite(v))return;v=Math.min(c.b,Math.max(c.a,v))}this.p[d.p]=v;if(this.d.clock&&this.t>0&&this.d.reset!==0){this.t=0;this.pause=false;this.on=false;this.btns();this.tm()}this.syncCtl();this.refresh()}
  else if(d.h){(A.h=A.h||{})[d.h]=t.value;this.keep()}else if(d.x){(A.x=A.x||{})[d.x]=t.value;this.keep()}else if('cmp' in d&&ch){this.cmp=t.value;this.table()}}
 add(){const d=this.d,A=this.att;if(!this.on&&!d.free)return this.msg('Avval tajribani boshlang.');const r={p:{...this.p}};for(const k of d.rec){const i=$(`[data-r="${k}"]`,this.side);if(!i)continue;const v=num(i.value);if(isNaN(v)){i.focus();return this.msg(`${d.rd[k][0]}: ekrandagi sonni yozing.`)}const dg=d.rd[k][2],T=this.r[k],tol=Math.max(1.05*10**-dg,Math.abs(T)*(d.rt||.02));if(Math.abs(v-T)>tol){i.setAttribute('aria-invalid',true);i.focus();return this.msg(`${d.rd[k][0]}: ekranga yana bir qarang, son, vergul va ishora mosmi?`)}i.removeAttribute('aria-invalid');r[k]=v}
  A.rows.push(r);if(A.rows.length>40)A.rows.shift();this.keep();this.own();this.msg(`${A.rows.length}-o‘lchov yozildi.`,1)}
 csv(){const C=this.cols(),A=this.att,t=['Urinish;№;'+C.map(c=>c[2]).join(';'),...A.rows.map((r,i)=>A.id+';'+(i+1)+';'+C.map(c=>this.cell(r,c)).join(';'))].join('\n');const e=$('.lb-csv',this.el);e.hidden=false;e.value=t;try{const u=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'})),l=D.createElement('a');l.href=u;l.download=`lab-${this.id}-urinish-${A.id}.csv`;D.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}catch(q){}e.focus();e.select()}
 full(on,ev){this.el.classList.toggle('full',on);D.documentElement.classList.toggle('lb-lock',on);$('[data-a=full]',this.el).setAttribute('aria-pressed',on);if(!ev)try{if(on&&this.el.requestFullscreen)this.el.requestFullscreen().catch(()=>{});else if(!on&&D.fullscreenElement)D.exitFullscreen()}catch(e){}}
 free(p){this.near();this.mode='free';this.micOn(0);this.stand(1);this.side.innerHTML=`<p class="lb-k">Reja bandi uchun stend</p><p class="small">Qiymatlarni o‘zgartiring, ko‘rsatkichlarni asbob ekranidan o‘qing.</p>${this.ctl()}<div class="lb-r" data-run></div>${this.d.clock?'<p class="lb-time">Vaqt: <b></b></p>':''}`;this.low.innerHTML='';for(const k in this.d.p)this.p[k]=k in p?p[k]:this.d.p[k].v;this.syncCtl();this.power(true);if(this.d.clock)this.tm();this.btns()}
 reset(){OVOZ.stop();this.mode='demo';this.step=-1;this.power(false);this.demoUI()}
 preset(p){this.near();this.mode='demo';this.power(true);this.setP(p,1)}
}
D.addEventListener('keydown',e=>{if(e.key==='Escape'){const f=$('.lab.full');if(f&&f._l)f._l.full(false)}});
const io='IntersectionObserver'in window?new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting&&!e.target._l)e.target._l=new Lab(e.target)}),{rootMargin:'300px'}):null;
window.LabUI={mount(r=D){$$('.lab[data-lab]',r).forEach(e=>{if(e._l)return;io?io.observe(e):e._l=new Lab(e)})},Lab,stop(){OVOZ.stop();if(S&&S.lab)S.lab.power(false)},lang(){$$('.lab[data-lab]').forEach(e=>e._l&&e._l.d&&e._l.lang())},async take(o,def){if(!window.F11Lab)throw Error('modul');if(S&&S.lab!==o&&S.lab){S.lab.V=null;S.lab.stage.classList.remove('on')}if(!S)S=new F11Lab.Stage(o.stage);else{o.stage.prepend(S.r.domElement);S.host=o.stage;S.ro.disconnect();S.ro.observe(o.stage)}S.lab=o;const st=o.stage;if(await S.load(def)===false)return null;if(o.stage!==st)return null;o.V=S;st.classList.add('on');return S}};
})();
