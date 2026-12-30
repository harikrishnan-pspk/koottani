const G = {
  Hero: 'rk:Rajinikanth,kh:Kamal Haasan,vj:Vijay,ak:Ajith Kumar,su:Suriya,vk:Vikram,dh:Dhanush,sk:Sivakarthikeyan,vs:Vijay Sethupathi,ka:Karthi,str:Silambarasan TR,ar:Arya,jr:Jayam Ravi,vis:Vishal,pr2:Pradeep Ranganathan,sjs:S.J. Suryah,prb:Prabhas,aa:Allu Arjun,mb:Mahesh Babu,ntr:Jr NTR,rc:Ram Charan,pk:Pawan Kalyan,nn:Nani,vjd:Vijay Deverakonda,rt:Ravi Teja,ch:Chiranjeevi,nag:Nagarjuna,ven:Venkatesh,bal:Balakrishna,rn:Rana Daggubati,ml:Mohanlal,mm:Mammootty,ff:Fahadh Faasil,dq:Dulquer Salmaan,ps:Prithviraj Sukumaran,tt:Tovino Thomas,np:Nivin Pauly,kb:Kunchacko Boban,aa2:Asif Ali,bj:Basil Joseph,sg:Suresh Gopi,shs:Shane Nigam,sw:Soubin Shahir,jj:Joju George,ya:Yash,sd:Sudeep,da:Darshan,srk:Shiva Rajkumar,rs:Rishab Shetty,rks:Rakshit Shetty,prk:Puneeth Rajkumar,gn:Ganesh,dn:Dhananjaya,smr:Sriimurali,up:Upendra,stn:Sathish Ninasam,rb:Raj B. Shetty',
  Heroine: 'na:Nayanthara,tr:Trisha,jo:Jyothika,sm:Samantha,sp:Sai Pallavi,ks:Keerthy Suresh,an:Anushka Shetty,as:Aishwarya Rai,ta:Tamannaah,kj:Kajal Aggarwal,rm:Rashmika Mandanna,ph:Pooja Hegde,sl:Sreeleela,shh:Shruti Haasan,mrn:Mrunal Thakur,mw:Manju Warrier,pt:Parvathy Thiruvothu,nnz:Nazriya Nazim,ram:Ramya,rr:Rachita Ram,sns:Srinidhi Shetty,ruk:Rukmini Vasanth',
  Comedian: 'vd:Vadivelu,vv:Vivek,sa:Santhanam,yb:Yogi Babu,so:Soori,go:Goundamani,se:Senthil,rd:Redin Kingsley,br:Brahmanandam',
  Director: 'sh:Shankar,mr:Mani Ratnam,lk:Lokesh Kanagaraj,ne:Nelson,at:Atlee,ve:Vetrimaaran,ks2:Karthik Subbaraj,pr:Pa. Ranjith,mu:A.R. Murugadoss,gm:Gautham Menon,vp:Venkat Prabhu,ssr:S.S. Rajamouli,tri:Trivikram Srinivas,suk:Sukumar,am:Amal Neerad,lp:Lijo Jose Pellissery,ap:Alphonse Puthren,jjh:Jeethu Joseph,pn:Prashanth Neel',
  'Music director': 'arr:A.R. Rahman,ir:Ilaiyaraaja,ani:Anirudh,yu:Yuvan Shankar Raja,hj:Harris Jayaraj,gv:G.V. Prakash,dsp:Devi Sri Prasad,thm:Thaman S,ssy:Sushin Shyam,aj:Ajaneesh Loknath'
};

// Primary industry for every artist (cross-industry movies connect across all 4 industries)
const IND = {
  // Tamil - Kollywood (51)
  rk:'Tamil',kh:'Tamil',vj:'Tamil',ak:'Tamil',su:'Tamil',vk:'Tamil',dh:'Tamil',sk:'Tamil',vs:'Tamil',ka:'Tamil',str:'Tamil',ar:'Tamil',jr:'Tamil',vis:'Tamil',pr2:'Tamil',sjs:'Tamil',
  na:'Tamil',tr:'Tamil',jo:'Tamil',sm:'Tamil',sp:'Tamil',ks:'Tamil',an:'Tamil',as:'Tamil',ta:'Tamil',kj:'Tamil',
  vd:'Tamil',vv:'Tamil',sa:'Tamil',yb:'Tamil',so:'Tamil',go:'Tamil',se:'Tamil',rd:'Tamil',
  sh:'Tamil',mr:'Tamil',lk:'Tamil',ne:'Tamil',at:'Tamil',ve:'Tamil',ks2:'Tamil',pr:'Tamil',mu:'Tamil',gm:'Tamil',vp:'Tamil',
  arr:'Tamil',ir:'Tamil',ani:'Tamil',yu:'Tamil',hj:'Tamil',gv:'Tamil',
  // Telugu - Tollywood (25)
  prb:'Telugu',aa:'Telugu',mb:'Telugu',ntr:'Telugu',rc:'Telugu',pk:'Telugu',nn:'Telugu',vjd:'Telugu',rt:'Telugu',ch:'Telugu',nag:'Telugu',ven:'Telugu',bal:'Telugu',rn:'Telugu',
  rm:'Telugu',ph:'Telugu',sl:'Telugu',shh:'Telugu',mrn:'Telugu',br:'Telugu',ssr:'Telugu',tri:'Telugu',suk:'Telugu',dsp:'Telugu',thm:'Telugu',
  // Malayalam - Mollywood (22)
  ml:'Malayalam',mm:'Malayalam',ff:'Malayalam',dq:'Malayalam',ps:'Malayalam',tt:'Malayalam',np:'Malayalam',kb:'Malayalam',aa2:'Malayalam',bj:'Malayalam',sg:'Malayalam',
  mw:'Malayalam',pt:'Malayalam',nnz:'Malayalam',shs:'Malayalam',sw:'Malayalam',jj:'Malayalam',am:'Malayalam',lp:'Malayalam',ap:'Malayalam',jjh:'Malayalam',ssy:'Malayalam',
  // Kannada - Sandalwood (19)
  ya:'Kannada',sd:'Kannada',da:'Kannada',srk:'Kannada',rs:'Kannada',rks:'Kannada',prk:'Kannada',gn:'Kannada',dn:'Kannada',smr:'Kannada',up:'Kannada',
  ram:'Kannada',rr:'Kannada',sns:'Kannada',ruk:'Kannada',stn:'Kannada',pn:'Kannada',rb:'Kannada',aj:'Kannada'
};

// Format: Title[,AltTitle...]|castIDs|Industry[,Industry...]
// Every existing Tamil film is preserved intact; curated Telugu, Malayalam, Kannada & cross-industry films added.
const F = `Vikram|kh vs su lk ani ff|Tamil
Master|vj vs lk ani|Tamil
Leo|vj tr lk ani|Tamil
Ghilli|vj tr|Tamil
Jailer|rk ne ani yb rd ml srk|Tamil,Malayalam,Kannada
Enthiran,Robot|rk as sh arr sa|Tamil
Sivaji|rk sh arr vv|Tamil
Petta|rk vs tr ks2 ani|Tamil
Kabali|rk pr|Tamil
Indian|kh sh arr go se|Tamil
Chandramukhi|rk jo na vd|Tamil
Mankatha|ak tr vp yu|Tamil
Billa|ak na yu|Tamil
Viswasam|ak na yb|Tamil
Ghajini|su na mu hj|Tamil
Kaakha Kaakha|su jo gm hj|Tamil
Singam|su an vv dsp|Tamil
Soorarai Pottru|su gv|Tamil
Anniyan,Aparichitudu|vk sh hj vv|Tamil
Ponniyin Selvan 1,PS1,Ponniyin Selvan|vk ka jr tr as mr arr|Tamil
Kaithi|ka lk|Tamil
Paiyaa|ka ta yu|Tamil
Beast|vj ph ne ani yb rd|Tamil
Doctor|sk ne ani yb rd|Tamil
Kolamaavu Kokila,CoCo|na ne ani yb|Tamil
Naanum Rowdy Dhaan|vs na ani|Tamil
96|vs tr|Tamil
Theri|vj sm at gv|Tamil
Mersal|vj sm kj at arr vd sjs|Tamil
Thuppakki|vj kj mu hj|Tamil
Sarkar|vj ks mu arr yb|Tamil
Maamannan|vd ks arr ff|Tamil,Malayalam
Asuran|dh ve gv mw|Tamil,Malayalam
Vada Chennai|dh ve|Tamil
Maari 2|dh sp yu tt|Tamil,Malayalam
Amaran|sk sp gv|Tamil
Remo|sk ks ani yb|Tamil
Varuthapadatha Valibar Sangam,VVS|sk so|Tamil
Viduthalai Part 1,Viduthalai|so vs ve ir|Tamil
Vinnaithaandi Varuvaayaa,VTV|str tr gm arr|Tamil
Maanaadu|str vp yu sjs|Tamil
Boss Engira Bhaskaran|ar na sa yu|Tamil
Sarpatta Parambarai,Sarpatta|ar pr|Tamil
Karakattakaran|go se ir|Tamil
Vaaranam Aayiram,V1000|su gm hj ram|Tamil,Kannada
Thani Oruvan|jr na hj|Tamil
Comali|jr pr2 yb|Tamil
Love Today|pr2 yb yu|Tamil
Mark Antony|vis sjs gv|Tamil
Sandakozhi|vis yu|Tamil
Jigarthanda DoubleX|sjs ks2|Tamil
Thunivu|ak mw|Tamil,Malayalam
Vettaiyan|rk ff rn mw ani|Tamil,Malayalam,Telugu
Coolie|rk nag sw rr lk ani|Tamil,Telugu,Malayalam,Kannada
Varisu,Vaarasudu|vj rm yb thm|Tamil,Telugu
7aum Arivu,7am Arivu|su shh mu hj|Tamil
Cobra|vk sns arr|Tamil,Kannada
Polladhavan|dh ram ve gv|Tamil,Kannada
Thangalaan|vk pt pr gv|Tamil,Malayalam
Jagame Thandhiram|dh jj ks2|Tamil,Malayalam
I|vk sh arr sg|Tamil,Malayalam
Papanasam|kh jjh|Tamil,Malayalam
Oopiri,Thozha|nag ka ta|Telugu,Tamil
Baahubali,Baahubali The Beginning,Baahubali 1|prb rn an ta ssr|Telugu
Baahubali 2,Baahubali The Conclusion|prb rn an ssr|Telugu
RRR|ntr rc ssr|Telugu
Pushpa,Pushpa The Rise|aa rm ff dn suk dsp|Telugu,Malayalam,Kannada
Pushpa 2,Pushpa The Rule|aa rm ff dn suk dsp|Telugu,Malayalam,Kannada
Kalki 2898 AD,Kalki|prb kh dq vjd mrn|Telugu,Tamil,Malayalam
Salaar,Salaar Part 1|prb ps shh pn|Telugu,Malayalam,Kannada
Ala Vaikunthapurramuloo,AVPL|aa ph tri thm|Telugu
Arjun Reddy|vjd|Telugu
Geetha Govindam|vjd rm|Telugu
Eega,Naan Ee,Makkhi|nn sm sd ssr|Telugu,Kannada,Tamil
Magadheera|rc kj ssr|Telugu
Rangasthalam|rc sm suk dsp|Telugu
Pokiri|mb br|Telugu
Dookudu|mb sm br thm|Telugu
Athadu|mb tr tri br|Telugu
Guntur Kaaram|mb sl tri thm|Telugu
Bharat Ane Nenu|mb dsp|Telugu
Jersey|nn ani|Telugu
Hi Nanna|nn mrn|Telugu
Ante Sundaraniki|nn nnz|Telugu,Malayalam
Sita Ramam|dq mrn rm|Telugu,Malayalam,Kannada
Mahanati,Nadigaiyar Thilagam|dq ks sm vjd|Telugu,Tamil,Malayalam
Lucky Baskhar|dq|Telugu,Malayalam
Devara,Devara Part 1|ntr ani|Telugu
Janatha Garage|ntr ml sm dsp|Telugu,Malayalam
Aravinda Sametha|ntr ph tri thm|Telugu
Gabbar Singh|pk shh br dsp|Telugu
Attarintiki Daredi|pk sm tri br dsp|Telugu
Kick|rt br|Telugu
Dhamaka|rt sl|Telugu
Vikramarkudu|rt an ssr|Telugu
Race Gurram|aa shh br thm|Telugu
Waltair Veerayya|ch rt shh dsp|Telugu
Sye Raa Narasimha Reddy|ch na ta vs sd|Telugu,Tamil,Kannada
Bhagavanth Kesari|bal kj sl thm|Telugu
Akhanda|bal thm|Telugu
Mirchi|prb an dsp|Telugu
Game Changer|rc sjs thm sh|Telugu,Tamil
Drishyam|ml jjh|Malayalam
Drishyam 2|ml jjh|Malayalam
Drushyam|ven|Telugu
Lucifer|ml ps tt mw|Malayalam
L2 Empuraan,Empuraan|ml ps tt mw|Malayalam
Manjummel Boys|sw ssy|Malayalam
Premam|np sp sw ap|Malayalam
Bangalore Days|dq np ff nnz pt|Malayalam
Aavesham|ff ssy|Malayalam
Kumbalangi Nights|ff shs sw ssy|Malayalam
2018,2018 Everyone Is a Hero|tt kb aa2|Malayalam
Minnal Murali|tt bj|Malayalam
Aadujeevitham,The Goat Life|ps arr|Malayalam
Bheeshma Parvam|mm sw am ssy|Malayalam
Neram|np nnz ap|Malayalam
Charlie|dq pt|Malayalam
Uyare|pt tt aa2|Malayalam
Sookshmadarshini|nnz bj|Malayalam
Malaikottai Vaaliban|ml lp|Malayalam
Manichitrathazhu|ml sg|Malayalam
KGF Chapter 1,KGF,KGF 1|ya sns pn|Kannada
KGF Chapter 2,KGF 2|ya sns pn|Kannada
Kantara|rs aj|Kannada
Kantara Chapter 1|rs ruk aj|Kannada
777 Charlie|rks|Kannada
Kirik Party|rks rm rs aj|Kannada
Sapta Sagaradaache Ello,SSE|rks ruk|Kannada
Lucia|stn|Kannada
Ugramm|smr pn|Kannada
Garuda Gamana Vrishabha Vahana,GGVV|rs rb|Kannada
Vikrant Rona|sd aj|Kannada
Mufti|srk smr|Kannada
Tagaru|srk dn|Kannada
Kranti|da rr|Kannada
Ayogya|stn rr|Kannada
Bagheera|smr ruk pn aj|Kannada
Raajakumara|prk|Kannada
Anjani Putra|prk rm|Kannada
Chakravyuha|prk rr|Kannada
Natasaarvabhowma|prk rr|Kannada
Arasu|prk ram|Kannada
Mungaru Male|gn|Kannada
Gaalipata|gn|Kannada
Chamak|gn rm|Kannada
Bombaat|gn ram|Kannada
Om|up srk|Kannada
Kabzaa|up sd srk|Kannada
Sanju Weds Geetha|ram|Kannada
Bulbul|da rr|Kannada
Nna Thaan Case Kodu|kb|Malayalam
Bramayugam|mm|Malayalam
Kishkindha Kaandam|aa2|Malayalam
Jallikattu|lp|Malayalam
Joseph|jj|Malayalam
RDX|shs|Malayalam
Badava Rascal|dn|Kannada
Kushi|vjd sm|Telugu
Geethanjali|nag mr ir|Telugu
Manam|nag sm|Telugu
Indra|ch|Telugu
Legend|bal|Telugu
Seethamma Vakitlo Sirimalle Chettu,SVSC|ven mb sm|Telugu
Sarrainodu|aa dsp|Telugu
Pazhassi Raja|mm ir|Malayalam
Trance|ff nnz|Malayalam
Driving Licence|ps|Malayalam
Jaya Jaya Jaya Jaya Hey|bj|Malayalam
Kurukshetra|da|Kannada
Roberrt|da|Kannada
Ghost|srk|Kannada
Hebbuli|sd|Kannada
Googly|ya|Kannada
Mr. and Mrs. Ramachari|ya|Kannada
Yuvarathnaa|prk|Kannada
UI|up|Kannada`.split('\n').map(l => {
  const parts = l.split('|');
  const [t, c, ind] = parts;
  return { n: t.split(','), c: c.split(' '), ind: (ind || 'Tamil').split(',') };
});

const PHOTO_FALLBACK = {
  rk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Rajinikanth_at_Inauguration_of_MGR_Statue_%28cropped%29.jpg/500px-Rajinikanth_at_Inauguration_of_MGR_Statue_%28cropped%29.jpg',
  kh: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Kamal_Haasan_at_2023_San_Diego_Comic-Con_International_by_Gage_Skidmore%2C_005_%28cropped%29.jpg/500px-Kamal_Haasan_at_2023_San_Diego_Comic-Con_International_by_Gage_Skidmore%2C_005_%28cropped%29.jpg',
  vj: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/JosephVijay.jpg/500px-JosephVijay.jpg',
  ak: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Shri_Ajith_Kumar_at_Rashtrapati_Bhavan_Cropped.jpg',
  su: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Retro_audio_launch_-_Suriya.jpg/500px-Retro_audio_launch_-_Suriya.jpg',
  vk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Vikram_at_the_%E2%80%98Kadaram_Kondan%E2%80%99_Press_Meet.jpg/500px-Vikram_at_the_%E2%80%98Kadaram_Kondan%E2%80%99_Press_Meet.jpg',
  dh: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Dhanush_at_%E2%80%98Asuran%E2%80%99_Success_Meet_%28cropped%29.jpg/500px-Dhanush_at_%E2%80%98Asuran%E2%80%99_Success_Meet_%28cropped%29.jpg',
  sk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Sivakarthikeyan_%28cropped%29.jpg/500px-Sivakarthikeyan_%28cropped%29.jpg',
  vs: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Vijay_Sethupathi_at_the_premiere_of_Merry_Christmas_2_%28cropped%29.jpg',
  ka: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Karthi_Sivakumar_at_Nenjil_Thunivirunthal_Audio_Launch_%28cropped%29.jpg/500px-Karthi_Sivakumar_at_Nenjil_Thunivirunthal_Audio_Launch_%28cropped%29.jpg',
  str: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Silambarasan_TR_%28cropped%29.jpg/500px-Silambarasan_TR_%28cropped%29.jpg',
  ar: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Arya_viewing_CCL_match%2C_India_%28cropped%29.jpg',
  na: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Nayanthara_in_2023_%28cropped%29.jpg',
  tr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Trisha_Krishnan_at_PS1_pre_release_event_%283%29_%28cropped%29.jpg/500px-Trisha_Krishnan_at_PS1_pre_release_event_%283%29_%28cropped%29.jpg',
  jo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Jyothika_%28actress%29_%282019%29_02.jpg/500px-Jyothika_%28actress%29_%282019%29_02.jpg',
  sm: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Samantha_at_Kushi_Musical_concert_%282%29_%28cropped%29.jpg/500px-Samantha_at_Kushi_Musical_concert_%282%29_%28cropped%29.jpg',
  sp: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Sai_Pallavi_at_Ramayana_special_event_in_September_2026_%28cropped%29.jpg',
  ks: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_%28cropped%29.jpg/500px-Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_%28cropped%29.jpg',
  an: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Anushka_Shetty_first_look_Baahubali_2_%28cropped%29.jpg',
  as: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Aishwarya_Rai_Cannes_2017.jpg/500px-Aishwarya_Rai_Cannes_2017.jpg',
  ta: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_%28cropped%29.jpg',
  kj: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_%281%29.jpg/500px-Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_%281%29.jpg',
  vd: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Vadivelu_1_at_Trailer_%26_HD_Songs_Launch_of_Kaththi_Sandai_%28cropped%29.jpg/500px-Vadivelu_1_at_Trailer_%26_HD_Songs_Launch_of_Kaththi_Sandai_%28cropped%29.jpg',
  vv: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Vivek_at_the_Ezhumin_Press_Meet.jpg/500px-Vivek_at_the_Ezhumin_Press_Meet.jpg',
  sa: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Santhanam_at_the_%E2%80%98A1%E2%80%99_Press_Meet_%28cropped%29.jpg/500px-Santhanam_at_the_%E2%80%98A1%E2%80%99_Press_Meet_%28cropped%29.jpg',
  yb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Yogi_Babu_at_the_Sema_Press_Meet.jpg/500px-Yogi_Babu_at_the_Sema_Press_Meet.jpg',
  so: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Soori_at_Marudhu_Press_Meet.jpg/500px-Soori_at_Marudhu_Press_Meet.jpg',
  go: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Goundar-2_%28cropped%29.jpg/500px-Goundar-2_%28cropped%29.jpg',
  se: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Senthil_at_Producer_AL_Alagappan_%26_Valliammai_60th_Wedding_Day_Function.jpg',
  sh: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Shankar_at_the_2.0_Trailer_Launch.jpg/500px-Shankar_at_the_2.0_Trailer_Launch.jpg',
  mr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Mani_Ratnam_and_Suhasini_At_The_Vaanam_Kottatum_Audio_Launch2_%28cropped%29.jpg/500px-Mani_Ratnam_and_Suhasini_At_The_Vaanam_Kottatum_Audio_Launch2_%28cropped%29.jpg',
  lk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Lokesh_Kanagaraj_at_The_Zee_Cine_Awards.jpg/500px-Lokesh_Kanagaraj_at_The_Zee_Cine_Awards.jpg',
  ne: 'https://upload.wikimedia.org/wikipedia/commons/8/83/Nelson_Dilipkumar.png',
  at: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Atlee_in_2024.jpg',
  ve: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Vetrimaaran_%28cropped%29.jpg/500px-Vetrimaaran_%28cropped%29.jpg',
  ks2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Karthik_Subbaraj_at_Iraivi_Press_Meet.jpg/500px-Karthik_Subbaraj_at_Iraivi_Press_Meet.jpg',
  pr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Tamil_Director_Pa._Ranjith.jpg/500px-Tamil_Director_Pa._Ranjith.jpg',
  mu: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Murugadoss.jpg',
  gm: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Gautham_Menon_at_Dhuruvangal_Pathinaaru_Success_Meet_%28cropped%29.jpg/500px-Gautham_Menon_at_Dhuruvangal_Pathinaaru_Success_Meet_%28cropped%29.jpg',
  vp: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Venkat_Prabhu_at_Damaal_Dumeel_Audio_Launch.jpg/500px-Venkat_Prabhu_at_Damaal_Dumeel_Audio_Launch.jpg',
  arr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/AR_Rahman_at_Premier_Futsal_Press_Meet_%28cropped%29.jpg/500px-AR_Rahman_at_Premier_Futsal_Press_Meet_%28cropped%29.jpg',
  ir: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Ilaiyaraaja_at_Merku_Thodarchi_Malai_Press_Meet_%28cropped%29.jpg/500px-Ilaiyaraaja_at_Merku_Thodarchi_Malai_Press_Meet_%28cropped%29.jpg',
  ani: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_%28cropped%29.jpg/500px-Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_%28cropped%29.jpg',
  yu: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Yuvan_Shankar_Raja_exclusive_HQ_Photos_Silverscreen.jpg/500px-Yuvan_Shankar_Raja_exclusive_HQ_Photos_Silverscreen.jpg',
  hj: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Harris_Jayaraj_at_Gethu_Audio_Launch_%28cropped%29.jpg/500px-Harris_Jayaraj_at_Gethu_Audio_Launch_%28cropped%29.jpg',
  gv: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/GvWikipedia.jpg/500px-GvWikipedia.jpg',
  rd: 'https://images.filmibeat.com/img/popcorn/profile_photos/redin-kingsley-20211008111618-44680.jpg',
  jr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Jayam_Ravi_at_Naya_Gadget_Shop_Launch_Event.jpg/500px-Jayam_Ravi_at_Naya_Gadget_Shop_Launch_Event.jpg',
  vis: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Vishal_at_CCL_4_Launch_%28cropped%29.jpg',
  sjs: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/SJ_Surya_at_Iraivi_Press_Meet_%28cropped%29.jpg/500px-SJ_Surya_at_Iraivi_Press_Meet_%28cropped%29.jpg',
  prb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prabhas_by_Gage_Skidmore.jpg/500px-Prabhas_by_Gage_Skidmore.jpg',
  aa: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/AA_New_%28cropped%29.jpg/500px-AA_New_%28cropped%29.jpg',
  mb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Mahesh_Babu_in_Spyder_%28cropped%29.jpg/500px-Mahesh_Babu_in_Spyder_%28cropped%29.jpg',
  ntr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/NTR_Jr._%282026%29.jpg/500px-NTR_Jr._%282026%29.jpg',
  rc: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ram_Charan_at_Game_Changer_trailer_launch.jpg/500px-Ram_Charan_at_Game_Changer_trailer_launch.jpg',
  pk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Prime_Minister_of_Bharat%2C_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_%28cropped%29.jpg/500px-Prime_Minister_of_Bharat%2C_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_%28cropped%29.jpg',
  nn: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Nani_at_an_interview_for_film_companion_%28cropped%29.png/500px-Nani_at_an_interview_for_film_companion_%28cropped%29.png',
  vjd: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Vijay_Devarakonda_snapped_during_Liger_promotions.jpg',
  rt: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Ravi_Teja_in_Dhamaka_promotions_2022_%28cropped%29.png/500px-Ravi_Teja_in_Dhamaka_promotions_2022_%28cropped%29.png',
  ch: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Chiranjeevi_at_ANR_Awards_2024_%28cropped%29.jpg/500px-Chiranjeevi_at_ANR_Awards_2024_%28cropped%29.jpg',
  nag: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Nagarjuna_Akkineni_at_ANR_Awards.jpg/500px-Nagarjuna_Akkineni_at_ANR_Awards.jpg',
  ven: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Venkatesh_Daggubati_at_ANR_Awards.jpg/500px-Venkatesh_Daggubati_at_ANR_Awards.jpg',
  bal: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Padma_Bhushan_Award_to_Shri_Nandamuri_Balakrishna_at_the_Rashtrapati_Bhavan_%28cropped%29.jpg',
  rn: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Rana_Daggubati_by_Gage_Skidmore.jpg/500px-Rana_Daggubati_by_Gage_Skidmore.jpg',
  rm: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Rashmika-Mandanna_at_the_music_launch_of_Chhaava_%28cropped%29.jpg',
  ph: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Retro_audio_launch_-_Pooja_Hegde.jpg/500px-Retro_audio_launch_-_Pooja_Hegde.jpg',
  sl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sreeleela_in_2026.png/500px-Sreeleela_in_2026.png',
  shh: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_%2832%29.jpg',
  mrn: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Mrunal_Thakur_snapped_at_the_grand_celebration_of_Maddock_Films%E2%80%99_remarkable_journey_in_cinema_%28cropped%29.jpg',
  br: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Brahmanandam_at_ANR_Awards.png/500px-Brahmanandam_at_ANR_Awards.png',
  ssr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/SS_Rajamouli%2C_2021.jpg/500px-SS_Rajamouli%2C_2021.jpg',
  tri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Trivikram-srinivas-director.jpg/500px-Trivikram-srinivas-director.jpg',
  suk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Sukku-one.jpg/500px-Sukku-one.jpg',
  dsp: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Devi_sri_prasad.jpg',
  thm: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg/500px-S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg',
  ml: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Kerala_School_Kalolsavam_2026_day_5_Mohanlal_%28277%29_%28cropped%29.jpg/500px-Kerala_School_Kalolsavam_2026_day_5_Mohanlal_%28277%29_%28cropped%29.jpg',
  mm: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Mammootty_at_Thiruvananthapuram_in_2026.png/500px-Mammootty_at_Thiruvananthapuram_in_2026.png',
  ff: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Fahadh_Faasil_2019.jpg/500px-Fahadh_Faasil_2019.jpg',
  dq: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Dulquer_promoting_Zoya_Factor_cropped.jpg',
  ps: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Prithviraj_at_Aiyyaa_event.jpg',
  tt: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Tovino_Thomas_At_The_%E2%80%98Maari_2%E2%80%99_Press_Meet.jpg/500px-Tovino_Thomas_At_The_%E2%80%98Maari_2%E2%80%99_Press_Meet.jpg',
  np: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Nivin_Pauly%2C_Sivakarthikeyan_and_Vikram_at_Iru_Mugan_Audio_Launch_%28cropped%29.jpg/500px-Nivin_Pauly%2C_Sivakarthikeyan_and_Vikram_at_Iru_Mugan_Audio_Launch_%28cropped%29.jpg',
  kb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Kunchacko_boban.JPG/500px-Kunchacko_boban.JPG',
  aa2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Asif_Ali_Malayalam_Actor.jpg/500px-Asif_Ali_Malayalam_Actor.jpg',
  bj: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Basil_Joseph_2023s_%28cropped%29.jpg/500px-Basil_Joseph_2023s_%28cropped%29.jpg',
  sg: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/H20250927192514.jpg/500px-H20250927192514.jpg',
  mw: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Manju_Warrier_in_KLF_2018.jpg/500px-Manju_Warrier_in_KLF_2018.jpg',
  pt: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Parvathy_with_award.jpg/500px-Parvathy_with_award.jpg',
  nnz: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Nazriya_Nazim.jpg/500px-Nazriya_Nazim.jpg',
  shs: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Shanenigam.jpg/500px-Shanenigam.jpg',
  sw: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Soubin_Shahir_2019.jpg/500px-Soubin_Shahir_2019.jpg',
  jj: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Joju_George_Latest_November_2025.jpg/500px-Joju_George_Latest_November_2025.jpg',
  am: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Amal_neerad.jpg/500px-Amal_neerad.jpg',
  lp: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Lijo_at_IFFI_2018.jpg/500px-Lijo_at_IFFI_2018.jpg',
  jjh: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Jeethu_Joseph_%28director%29_%282019%29.jpg',
  ssy: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Sushin_Shyam.jpg/500px-Sushin_Shyam.jpg',
  ya: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Prashanth_Neel%2C_Yash_Promote_KGF_Chapter_2_in_Chennai_%28cropped%29.jpg/500px-Prashanth_Neel%2C_Yash_Promote_KGF_Chapter_2_in_Chennai_%28cropped%29.jpg',
  sd: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Sudeep_interview_TeachAIDS.jpg/500px-Sudeep_interview_TeachAIDS.jpg',
  srk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Dr_Shiva_Rajkumar_%28cropped%29.jpg/500px-Dr_Shiva_Rajkumar_%28cropped%29.jpg',
  rs: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Rishab_Shetty.jpg/500px-Rishab_Shetty.jpg',
  rks: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/RakshitShetty.jpg/500px-RakshitShetty.jpg',
  prk: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Puneeth_Rajkumar_%281%29.jpg',
  gn: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Ganesh_%28actor%29.jpg/500px-Ganesh_%28actor%29.jpg',
  dn: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Dhananjaya-profile.jpg/500px-Dhananjaya-profile.jpg',
  smr: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Sriimurali.jpg/500px-Sriimurali.jpg',
  up: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Upendra_at_KLE_Society%27s_Law-College%2C_Bangalore_2.jpg',
  ram: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Ms_Ramya_at_the_presentation_of_the_film_Thananam_Thananam_during_the_37th_International_Film_Festival_%28IFFI-2006%29_at_Kala_Academy_in_Panaji%2C_Goa_%28cropped%29_%28cropped%29.jpg',
  rr: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Rachita_Ram_%282%29.jpg',
  sns: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Srinidhi_Shetty_at_the_%E2%80%98KGF%E2%80%99_Press_Meet_In_Chennai_%28cropped%29.jpg/500px-Srinidhi_Shetty_at_the_%E2%80%98KGF%E2%80%99_Press_Meet_In_Chennai_%28cropped%29.jpg',
  ruk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Rukmini_Vasanth1.jpg/500px-Rukmini_Vasanth1.jpg',
  pn: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Prashanth_Neel_in_2022.jpg/500px-Prashanth_Neel_in_2022.jpg',
  rb: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Raj_B._Shetty_%282023%29_02.jpg/500px-Raj_B._Shetty_%282023%29_02.jpg',
  pr2: 'https://images.filmibeat.com/img/popcorn/profile_photos/pradeep-ranganathan-20251201095755-44344.jpg',
  ap: 'https://images.filmibeat.com/img/popcorn/profile_photos/alphonse-puthren-20231030130843-29004.jpg',
  da: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Darshan_Thoogudeepa_%286%29.jpg',
  stn: 'https://images.filmibeat.com/img/popcorn/profile_photos/sathish-ninasam-20180620105058-25033.jpg',
  aj: 'https://images.filmibeat.com/img/popcorn/profile_photos/b-ajaneesh-loknath-20250701154752-31573.jpg'
};

const P = {};
for (const r in G) {
  for (const x of G[r].split(',')) {
    const [i, n] = x.split(':');
    P[i] = { n, r, ind: IND[i] || 'Tamil' };
  }
}

const $ = s => document.querySelector(s);
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const links = (a, b) => F.filter(f => f.c.includes(a) && f.c.includes(b));
const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');

let S = null;
let V = null;
let me = 0;
let conns = [];
let guests = [];
let link = null;
let peer = null;
let solo = false;
let sel = null;
let names = [];
let currentRoomCode = '';
let soundEnabled = true;
let audioCtx = null;
let botTimer = null;
let lastRenderedComboSeq = 0;

function playTone(type) {
  if (!soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === 'select') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'play') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle';
        o.connect(g);
        g.connect(audioCtx.destination);
        o.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.07, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.28);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.3);
      });
    }
  } catch (_) {}
}

function say(t) {
  const msgEl = $('#msg');
  if (msgEl) msgEl.textContent = t;
  const lobbyStatus = $('#lobbyStatus');
  if (lobbyStatus) lobbyStatus.textContent = t;
}

function showScreen(screen) {
  $('#landingScreen').hidden = screen !== 'landing';
  $('#roomScreen').hidden = screen !== 'room';
  $('#gameScreen').hidden = screen !== 'game';
  if (document.body && document.body.classList) {
    document.body.classList.toggle('in-game', screen === 'game');
  }
}

function initials(name) {
  const parts = String(name || '?').trim().split(/\s+/);
  return (parts[0]?.[0] || '?').toUpperCase() + (parts[1]?.[0] || '').toUpperCase();
}

window.handleImgError = function (img, id) {
  if (!img.dataset.triedFallback && PHOTO_FALLBACK[id]) {
    img.dataset.triedFallback = '1';
    img.src = PHOTO_FALLBACK[id];
    return;
  }
  const artist = P[id];
  const fallback = document.createElement('div');
  fallback.className = 'card-fallback';
  fallback.textContent = artist ? artist.n[0] : '?';
  img.replaceWith(fallback);
};

function card(id, extraClass = '', interactive = true) {
  const artist = P[id];
  const slug = norm(artist.n);
  const indKey = (artist.ind || 'Tamil').toLowerCase();
  const inner = `
    <span class="c-sel-tag">Selected</span>
    <span class="c-ind-badge ind-${indKey}" title="${esc(artist.ind || 'Tamil')} Cinema">${esc(artist.ind || 'Tamil')}</span>
    <div class="card-photo-wrap">
      <img src="photos/${slug}.jpg" alt="${esc(artist.n)}" loading="lazy" onerror="handleImgError(this,'${id}')">
      <div class="card-photo-vignette"></div>
    </div>
    <div class="card-body">
      <span class="card-role">${esc(artist.r)}</span>
      <span class="card-name">${esc(artist.n)}</span>
    </div>
  `;
  if (!interactive) {
    return `<div class="c ${extraClass}" data-id="${id}">${inner}</div>`;
  }
  return `<button type="button" class="c ${extraClass}" data-id="${id}">${inner}</button>`;
}

// ---------- CORE GAME ENGINE (Preserved Rules & Multiplayer State) ----------
function draw(i) {
  if (!S.deck.length) {
    S.deck = S.pile.sort(() => Math.random() - 0.5);
    S.pile = [];
  }
  if (S.deck.length) S.hands[i].push(S.deck.pop());
}

function start() {
  sel = null;
  lastRenderedComboSeq = 0;
  if (!solo && guests.length) {
    names = [names[0], ...guests.map(g => g.name)];
    conns = guests.map((g, idx) => {
      g.index = idx + 1;
      return g.conn;
    });
  }
  const deck = Object.keys(P).sort(() => Math.random() - 0.5);
  S = {
    deck,
    pile: [],
    hands: names.map(() => []),
    turn: 0,
    used: [],
    pending: null,
    done: false,
    lastCombo: null,
    history: [],
    comboSeq: 0,
    msg: 'Game started. Match an artist sharing a movie!'
  };
  for (let k = 0; k < 5; k++) names.forEach((_, i) => draw(i));
  S.top = S.deck.pop();
  playTone('play');
  send();
}

function view(i) {
  return {
    me: i,
    code: solo ? '' : currentRoomCode,
    names,
    counts: S.hands.map(h => h.length),
    hand: S.hands[i],
    top: S.top,
    turn: S.turn,
    msg: S.msg,
    done: S.done,
    pending: S.pending,
    used: S.used,
    deckCount: S.deck.length,
    lastCombo: S.lastCombo,
    history: S.history
  };
}

function send() {
  if (botTimer) {
    clearTimeout(botTimer);
    botTimer = null;
  }
  conns.forEach((c, i) => {
    if (c && c.open) c.send(view(i + 1));
  });
  render(view(0));
  if (solo && S.turn === 1 && !S.done) botTimer = setTimeout(bot, 1300);
}

function next(m) {
  S.msg = m;
  S.pending = null;
  let n = S.turn;
  do n = (n + 1) % names.length;
  while (n && !solo && (!conns[n - 1] || !conns[n - 1].open) && n !== S.turn);
  S.turn = n;
  send();
}

function place(i, id, m, film) {
  const h = S.hands[i];
  const k = h.indexOf(id);
  if (k < 0) return;
  const prevTop = S.top;
  h.splice(k, 1);
  S.pile.push(prevTop);
  S.top = id;
  const combo = {
    prev: prevTop,
    played: id,
    film: String(film || '').trim(),
    by: i,
    player: names[i],
    seq: ++S.comboSeq
  };
  S.lastCombo = combo;
  S.history.unshift(combo);
  if (S.history.length > 5) S.history.length = 5;
  if (!h.length) {
    S.done = true;
    S.pending = null;
    S.msg = m + ' ' + names[i] + ' won!';
    return send();
  }
  next(m);
}

// Only the host runs this, so guests cannot change the game themselves
function act(i, a) {
  if (!S || S.done) return;
  const p = S.pending;
  if (a.t === 'vote') {
    if (!p || i === p.by) return;
    if (a.ok) return place(p.by, p.id, names[i] + ' accepted ' + p.film + '.', p.film);
    draw(p.by);
    return next(names[i] + ' rejected ' + p.film + '.');
  }
  if (i !== S.turn || p) return;
  const nm = names[i];
  if (a.t === 'draw') {
    draw(i);
    return next(nm + ' drew a card.');
  }
  if (!S.hands[i].includes(a.id)) return;
  const t = String(a.film).slice(0, 60);
  const f = links(a.id, S.top).find(f => f.n.some(n => norm(n) === norm(t)));
  if (f) {
    if (S.used.includes(f.n[0])) {
      S.msg = f.n[0] + ' is already used.';
      return send();
    }
    S.used.push(f.n[0]);
    return place(i, a.id, nm + ' played ' + P[a.id].n + ' (' + f.n[0] + ').', t);
  }
  if (solo) {
    draw(i);
    return next('Not in the list. ' + nm + ' drew a card.');
  }
  S.pending = { by: i, id: a.id, film: t };
  S.msg = nm + ' says ' + P[a.id].n + ' matches with "' + t + '".';
  send();
}

function bot() {
  botTimer = null;
  if (!S || S.done || !solo) return;
  for (const id of S.hands[1]) {
    const f = links(id, S.top).find(f => !S.used.includes(f.n[0]));
    if (f) {
      S.used.push(f.n[0]);
      return place(1, id, 'Computer played ' + P[id].n + ' (' + f.n[0] + ').', f.n[0]);
    }
  }
  draw(1);
  next('Computer drew a card.');
}

const move = a => (link ? link.send(a) : act(0, a));

// ---------- LOBBY & ROOM RENDERING ----------
function copyRoomCode(code, btn) {
  const finish = () => {
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(finish).catch(() => {});
  } else {
    const tmp = document.createElement('input');
    tmp.value = code;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
    finish();
  }
}

function renderLobbyView({ code, playerNames, isHost }) {
  showScreen('room');
  const slots = [0, 1, 2, 3].map(idx => {
    const pname = playerNames[idx];
    if (pname) {
      const roleLabel = idx === 0 ? 'Host • Online' : 'Player • Connected';
      return `
        <div class="player-slot is-filled">
          <div class="avatar-badge">${esc(initials(pname))}</div>
          <div class="slot-info">
            <div class="slot-name">${esc(pname)}${idx === 0 ? ' 👑' : ''}</div>
            <div class="slot-meta"><span class="status-dot"></span><span>${roleLabel}</span></div>
          </div>
        </div>
      `;
    }
    return `
      <div class="player-slot is-waiting">
        <div class="avatar-badge slot-empty">?</div>
        <div class="slot-info">
          <div class="slot-name">Open Seat</div>
          <div class="slot-meta"><span class="status-dot waiting"></span><span>Waiting for player…</span></div>
        </div>
      </div>
    `;
  }).join('');

  const canStart = playerNames.length >= 2;

  $('#room').innerHTML = `
    <div class="lobby-top">
      <div>
        <span class="panel-kicker">MULTIPLAYER GREEN ROOM</span>
        <h2 style="margin:0;font-family:var(--font-display)">Table Lobby</h2>
      </div>
      <div class="room-code-box">
        <div>
          <div style="font-size:0.68rem;letter-spacing:0.14em;color:var(--text-muted);text-transform:uppercase;">Room Code</div>
          <div class="room-code-value">${esc(code)}</div>
        </div>
        <button type="button" id="copyCode" class="btn btn-outline">Copy Code</button>
      </div>
    </div>

    <div class="lobby-players-grid">${slots}</div>

    <div class="lobby-actions">
      <div class="waiting-pill">
        <span class="status-dot ${canStart ? '' : 'waiting'}"></span>
        <span>${isHost
          ? (canStart ? `${playerNames.length}/4 players ready on set` : 'Share the room code — waiting for at least 1 friend…')
          : 'Connected! Waiting for the host to start…'}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" id="leaveRoom" class="btn btn-ghost">Leave Room</button>
        ${isHost ? `<button type="button" id="go" class="btn btn-gold btn-lg" ${canStart ? '' : 'disabled'}>Start Game</button>` : ''}
      </div>
    </div>
  `;

  $('#copyCode').onclick = () => copyRoomCode(code, $('#copyCode'));
  $('#leaveRoom').onclick = () => leaveSession();
  if (isHost && $('#go')) {
    $('#go').onclick = start;
  }
}

function broadcastLobby() {
  const playerNames = [names[0], ...guests.map(g => g.name)];
  renderLobbyView({ code: currentRoomCode, playerNames, isHost: true });
  guests.forEach(g => {
    if (g.conn && g.conn.open) {
      g.conn.send({ t: 'lobby', code: currentRoomCode, names: playerNames });
    }
  });
}

function leaveSession(statusMessage = '') {
  if (botTimer) {
    clearTimeout(botTimer);
    botTimer = null;
  }
  if (link) {
    try { link.close(); } catch (_) {}
  }
  conns.forEach(c => {
    try { if (c) c.close(); } catch (_) {}
  });
  if (peer) {
    try { peer.destroy(); } catch (_) {}
  }
  S = null;
  V = null;
  me = 0;
  conns = [];
  guests = [];
  link = null;
  peer = null;
  solo = false;
  sel = null;
  names = [];
  currentRoomCode = '';
  lastRenderedComboSeq = 0;
  $('#solo').disabled = false;
  $('#join').disabled = false;
  $('#host').disabled = false;
  $('#room').innerHTML = '';
  $('#game').innerHTML = '';
  say(typeof statusMessage === 'string' ? statusMessage : '');
  showScreen('landing');
}

// ---------- GAMEPLAY RENDERER ----------
let mobileSidebarOpen = false;

function render(v) {
  V = v;
  me = v.me;
  showScreen('game');
  say(v.msg);

  if (sel && !v.hand.includes(sel)) {
    sel = null;
  }

  const mine = v.turn === me && !v.pending && !v.done;
  const p = v.pending;

  if (v.done && v.counts[me] === 0) {
    playTone('win');
  }

  const turnLabel = v.done
    ? 'Match Complete'
    : p
      ? 'Vote in Progress'
      : v.turn === me
        ? 'Your Turn'
        : `${esc(v.names[v.turn])}'s Turn`;

  const roomBadgeText = v.code ? `Room ${esc(v.code)}` : 'Solo vs AI';

  const opponentsHtml = v.names
    .map((n, idx) => ({ n, idx, count: v.counts[idx] }))
    .filter(o => o.idx !== me)
    .map(o => {
      const miniCards = Array.from({ length: Math.min(o.count, 7) })
        .map(() => '<span class="mini-back" aria-hidden="true"></span>')
        .join('');
      const isTurn = !v.done && v.turn === o.idx;
      return `
        <div class="opponent-card ${isTurn ? 'is-turn' : ''}">
          <div class="opp-profile">
            <div class="avatar-badge">${esc(initials(o.n))}</div>
            <div style="min-width:0">
              <div class="opp-name">${esc(o.n)}</div>
              <div class="opp-sub">${isTurn ? 'Playing now…' : 'Waiting'}</div>
            </div>
          </div>
          <div class="opp-cards-visual">
            <div class="mini-fan">${miniCards}</div>
            <span class="count-badge" title="${o.count} cards left">${o.count}</span>
          </div>
        </div>
      `;
    }).join('');

  const usedList = v.used || [];
  const usedHtml = usedList.length
    ? usedList.map(f => `<span class="film-chip">${esc(f)}</span>`).join('')
    : '<span class="film-chip">None yet</span>';

  const topName = P[v.top] ? P[v.top].n : '';
  const selName = sel && P[sel] ? P[sel].n : '';

  const combo = v.lastCombo;
  const hasCombo = !!(combo && P[combo.prev] && P[combo.played] && combo.played === v.top);
  const isNewCombo = !!(hasCombo && combo.seq && combo.seq !== lastRenderedComboSeq);
  if (hasCombo && combo.seq) lastRenderedComboSeq = combo.seq;

  const historyList = v.history || [];
  const historyHtml = historyList.length
    ? historyList.map((item, idx) => (P[item.prev] && P[item.played]) ? `
        <div class="history-item ${idx === 0 ? 'is-latest' : ''}">
          <div class="history-row-top">
            <span class="history-artists">${esc(P[item.prev].n)} + ${esc(P[item.played].n)}</span>
            <span class="history-by">${esc(item.player)}</span>
          </div>
          <strong class="history-film">${esc(item.film)}</strong>
        </div>
      ` : '').join('')
    : '<div class="history-empty">No combinations played yet.</div>';

  const hasPendingClaim = !!(p && P[p.id] && P[v.top]);
  const centerCardsHtml = hasPendingClaim ? `
    <div class="combo-stage is-new" aria-label="Pending Multiplayer Claim">
      <div class="combo-pair">
        <div class="combo-slot">
          <span class="combo-slot-label">Current Base</span>
          ${card(v.top, 'c-combo c-prev-base', false)}
        </div>
        <div class="combo-plus" aria-hidden="true">+</div>
        <div class="combo-slot">
          <span class="combo-slot-label is-current">Claimed Card</span>
          ${card(p.id, 'c-combo c-top c-current-base', false)}
        </div>
      </div>
      <div class="combo-footer-row">
        <span class="combo-arrow" aria-hidden="true">↓</span>
        <div class="combo-movie-plaque">
          <strong class="combo-movie-title">${esc(p.film)}</strong>
          <span class="combo-movie-by">by ${esc(v.names[p.by])}</span>
        </div>
      </div>
    </div>
  ` : `
    <div class="center-spotlight ${isNewCombo ? 'is-new' : ''}" aria-label="Current Base Card">
      <span class="combo-slot-label is-current">Current Base ★</span>
      ${card(v.top, 'c-top c-current-base', false)}
      ${hasCombo ? `
        <div class="combo-movie-plaque">
          <strong class="combo-movie-title">${esc(combo.film)}</strong>
          <span class="combo-movie-by">by ${esc(combo.player)}</span>
        </div>
      ` : ''}
    </div>
  `;

  const endgameHtml = v.done ? (() => {
    const winnerIdx = v.counts.findIndex(c => c === 0);
    const iWon = winnerIdx === me;
    const winnerName = winnerIdx >= 0 ? v.names[winnerIdx] : 'Winner';
    const scorePills = v.names.map((n, i) =>
      `<span class="score-pill"><strong>${esc(n)}</strong>: ${v.counts[i]} left</span>`
    ).join('');
    return `
      <div class="endgame-banner ${iWon ? '' : 'is-loss'}">
        <div class="endgame-head">
          <span class="endgame-badge">${iWon ? '🏆' : '🎬'}</span>
          <div>
            <h2>${iWon ? 'Blockbuster Victory!' : `${esc(winnerName)} Wins!`}</h2>
            <p class="endgame-sub">${esc(v.msg)}</p>
          </div>
        </div>
        <div class="endgame-scores">${scorePills}</div>
        <div class="endgame-actions">
          ${!link ? '<button type="button" id="again" class="btn btn-gold">Play Again</button>' : ''}
          <button type="button" id="backHomeEnd" class="btn btn-outline">Back to Home</button>
        </div>
      </div>
    `;
  })() : '';

  const voteHtml = p && p.by !== me ? `
    <div class="vote-dock glass-panel">
      <div class="vote-claim">
        <span class="panel-kicker">OPPONENT CLAIM</span>
        <div>
          <strong>${esc(v.names[p.by])}</strong> played <strong>${esc(P[p.id].n)}</strong>: <em>"${esc(p.film)}"</em>
        </div>
      </div>
      <div class="vote-actions">
        <button type="button" id="yes" class="btn btn-gold">Accept Movie</button>
        <button type="button" id="no" class="btn btn-crimson">Challenge</button>
      </div>
    </div>
  ` : '';

  const actionDockHtml = v.done ? '' : (p ? (p.by === me ? `
    <div class="action-dock glass-panel">
      <div class="action-context">
        <span>Waiting for opponents to vote on <strong>"${esc(p.film)}"</strong>…</span>
        <span>Your cards: <strong>${v.counts[me]}</strong></span>
      </div>
    </div>
  ` : voteHtml) : (mine ? `
    <div class="action-dock glass-panel">
      <div class="action-context" id="selContext">
        ${selName
          ? `<span>Connecting <strong>${esc(topName)}</strong> + <strong>${esc(selName)}</strong></span>`
          : `<span>Select a card below to connect with <strong>${esc(topName)}</strong></span>`}
        <span>Cards left: <strong>${v.counts[me]}</strong></span>
      </div>
      <form class="play-form" id="playForm">
        <input id="film" class="movie-input" placeholder="Enter shared movie name (e.g. Vikram, RRR, KGF, Premam)…" aria-label="Movie name" autocomplete="off">
        <button type="submit" class="btn btn-gold">Play Card</button>
        <button type="button" id="draw" class="btn btn-outline">Draw &amp; Pass</button>
      </form>
    </div>
  ` : `
    <div class="action-dock glass-panel">
      <div class="action-context">
        <span>Waiting for <strong>${esc(v.names[v.turn])}</strong> to make a move…</span>
        <span>Your cards: <strong>${v.counts[me]}</strong></span>
      </div>
    </div>
  `));

  $('#game').innerHTML = `
    <div class="game-shell">
      <div class="arena-topbar glass-panel">
        <div class="arena-brand">
          <span class="brand-en">KOOTTANI</span>
          <span class="brand-ta" lang="ta">கூட்டணி</span>
          <span class="room-tag">${roomBadgeText}</span>
        </div>
        <div class="arena-status-wrap">
          <span class="turn-pill ${mine ? 'your-turn' : ''}">${turnLabel}</span>
          <div class="hud-message" title="${esc(v.msg)}">${esc(v.msg)}</div>
        </div>
        <div class="arena-top-actions">
          <button type="button" id="arenaHowTo" class="btn btn-ghost btn-compact" title="How to Play" aria-label="How to Play">?</button>
          <button type="button" id="arenaSound" class="btn btn-ghost btn-compact" title="Toggle Sound" aria-label="Toggle Sound">${soundEnabled ? '🔊' : '🔇'}</button>
          <button type="button" id="leaveGame" class="btn btn-crimson btn-compact">Leave</button>
        </div>
      </div>

      <div class="arena-stage">
        <aside class="arena-opponents glass-panel" aria-label="Opponents">
          <div class="panel-mini-head">
            <span class="panel-kicker">OPPONENTS</span>
            <span class="mini-count">${v.names.length - 1}</span>
          </div>
          <div class="opponents-row">${opponentsHtml}</div>
        </aside>

        <div class="arena-center">
          <div class="cinema-table glass-panel">
            <div class="deck-stack">
              <div class="card-back-art" aria-hidden="true">கூ</div>
              <div class="deck-meta">
                <strong>Draw Pile</strong>
                <span>${typeof v.deckCount === 'number' ? `${v.deckCount} cards` : 'Active'}</span>
              </div>
            </div>
            <div class="table-focal">
              ${centerCardsHtml}
            </div>
          </div>

          ${endgameHtml}
          ${actionDockHtml}
        </div>

        <aside class="arena-sidebar glass-panel ${mobileSidebarOpen ? 'is-open' : ''}" aria-label="Recent Plays and Used Movies">
          <button type="button" class="sidebar-toggle" id="toggleSideInfo" aria-expanded="${mobileSidebarOpen}">
            <span>Recent Plays (${historyList.length}) • Used Movies (${usedList.length})</span>
            <span class="toggle-caret" aria-hidden="true">${mobileSidebarOpen ? '▴' : '▾'}</span>
          </button>
          <div class="sidebar-content">
            <div class="sidebar-block">
              <div class="panel-mini-head">
                <span class="panel-kicker">RECENT PLAYS</span>
                <span class="mini-count">${historyList.length}</span>
              </div>
              <div class="combo-history-list">${historyHtml}</div>
            </div>
            <div class="sidebar-block">
              <div class="panel-mini-head">
                <span class="panel-kicker">USED MOVIES</span>
                <span class="mini-count">${usedList.length}</span>
              </div>
              <div class="used-chips">${usedHtml}</div>
            </div>
          </div>
        </aside>
      </div>

      <section class="hand-section glass-panel" aria-label="Your Hand">
        <div class="hand-header">
          <h3>Your Hand — ${esc(v.names[me])}</h3>
          <span class="hand-count-pill">${v.hand.length} card${v.hand.length === 1 ? '' : 's'}</span>
        </div>
        <div class="hand-grid" id="handGrid" style="--hand-count:${Math.max(v.hand.length, 1)}">
          ${v.hand.map(id => card(id, `c-hand ${id === sel ? 'sel' : ''}`, true)).join('')}
        </div>
      </section>
    </div>
  `;

  const on = (q, fn) => {
    const el = $(q);
    if (el) el.onclick = fn;
  };

  on('#arenaHowTo', () => openModal('howToModal'));
  on('#arenaSound', () => {
    $('#btnSound').click();
    const sBtn = $('#arenaSound');
    if (sBtn) sBtn.textContent = soundEnabled ? '🔊' : '🔇';
  });
  on('#toggleSideInfo', () => {
    mobileSidebarOpen = !mobileSidebarOpen;
    const sb = $('.arena-sidebar');
    if (sb) sb.classList.toggle('is-open', mobileSidebarOpen);
    const tBtn = $('#toggleSideInfo');
    if (tBtn) {
      tBtn.setAttribute('aria-expanded', String(mobileSidebarOpen));
      const caret = tBtn.querySelector('.toggle-caret');
      if (caret) caret.textContent = mobileSidebarOpen ? '▴' : '▾';
    }
  });

  on('#draw', () => {
    playTone('select');
    move({ t: 'draw' });
  });
  on('#yes', () => {
    playTone('play');
    move({ t: 'vote', ok: true });
  });
  on('#no', () => {
    playTone('select');
    move({ t: 'vote', ok: false });
  });
  on('#again', start);
  on('#leaveGame', () => leaveSession());
  on('#backHomeEnd', () => leaveSession());

  if (mine) {
    document.querySelectorAll('#handGrid .c').forEach(btn => {
      btn.onclick = () => {
        sel = btn.dataset.id;
        playTone('select');
        document.querySelectorAll('#handGrid .sel').forEach(x => x.classList.remove('sel'));
        btn.classList.add('sel');
        const ctxEl = $('#selContext');
        if (ctxEl && P[sel]) {
          ctxEl.innerHTML = `
            <span>Connecting <strong>${esc(topName)}</strong> + <strong>${esc(P[sel].n)}</strong></span>
            <span>Cards left: <strong>${v.counts[me]}</strong></span>
          `;
        }
        const filmInput = $('#film');
        if (filmInput && !filmInput.value) filmInput.focus();
      };
    });

    const form = $('#playForm');
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        const film = $('#film').value.trim();
        if (!v.hand.includes(sel) || !film) {
          say('Pick an artist card and type a shared movie name.');
          const hudMsg = $('.hud-message');
          if (hudMsg) hudMsg.textContent = 'Pick an artist card and type a shared movie name.';
          return;
        }
        playTone('play');
        move({ t: 'play', id: sel, film });
      };
    }
  }
}

// ---------- LANDING & PEERJS HANDLERS ----------
const myName = d => $('#me').value.trim() || d;
const fail = () => {
  say('Connection failed. Check the room code and internet, then try again.');
  $('#solo').disabled = false;
  $('#join').disabled = false;
  $('#host').disabled = false;
};

$('#solo').onclick = () => {
  solo = true;
  names = [myName('You'), 'Computer'];
  playTone('select');
  start();
};

$('#host').onclick = () => {
  const code = Math.random().toString(36).slice(2, 7).toUpperCase();
  currentRoomCode = code;
  solo = false;
  guests = [];
  conns = [];
  names = [myName('Host')];
  say('Opening table…');
  $('#solo').disabled = $('#join').disabled = $('#host').disabled = true;

  peer = new Peer('koottani-' + code);
  peer.on('error', fail);
  peer.on('open', () => {
    say('');
    renderLobbyView({ code, playerNames: names, isHost: true });
  });

  peer.on('connection', c => {
    let guestEntry = null;
    c.on('data', d => {
      if (d && d.t === 'hi') {
        if (S || guests.length >= 3) {
          return c.close();
        }
        const gName = String(d.name || 'Friend').slice(0, 14);
        guestEntry = { name: gName, conn: c, index: 0 };
        guests.push(guestEntry);
        broadcastLobby();
      } else if (guestEntry && guestEntry.index) {
        act(guestEntry.index, d);
      }
    });

    c.on('close', () => {
      if (!guestEntry) return;
      if (!S) {
        guests = guests.filter(g => g !== guestEntry);
        broadcastLobby();
        return;
      }
      if (!S.done && guestEntry.index) {
        const i = guestEntry.index;
        if (S.pending && S.pending.by === i) S.pending = null;
        S.msg = names[i] + ' left.';
        S.turn === i ? next(S.msg) : send();
      }
    });
  });
};

$('#join').onclick = () => {
  const code = $('#code').value.trim().toUpperCase();
  if (!code) return say('Please enter a room code.');
  currentRoomCode = code;
  solo = false;
  say('Joining room ' + code + '…');
  $('#solo').disabled = $('#join').disabled = $('#host').disabled = true;

  peer = new Peer();
  peer.on('error', fail);
  peer.on('open', () => {
    link = peer.connect('koottani-' + code, { reliable: true });
    link.on('open', () => {
      say('Joined. Waiting for the host to start.');
      renderLobbyView({ code, playerNames: [myName('Friend')], isHost: false });
      link.send({ t: 'hi', name: myName('Friend') });
    });
    link.on('data', data => {
      if (data && data.t === 'lobby') {
        renderLobbyView({ code: data.code || code, playerNames: data.names || [], isHost: false });
      } else {
        render(data);
      }
    });
    link.on('close', () => {
      leaveSession('Table closed or full. Try another room code or host a new table.');
    });
  });
};

// Allow Enter key in Room Code field to trigger Join
$('#code').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    $('#join').click();
  }
});

// ---------- MODALS & TOPBAR NAVIGATION ----------
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

$('#btnHowTo').onclick = () => openModal('howToModal');

$('#btnCastInfo').onclick = () => {
  const grid = $('#castGrid');
  if (grid && !grid.dataset.built) {
    grid.innerHTML = Object.keys(P).map(id => card(id, '', false)).join('');
    grid.dataset.built = '1';
  }
  openModal('castModal');
};

$('#btnSound').onclick = () => {
  soundEnabled = !soundEnabled;
  $('#btnSound').setAttribute('aria-pressed', String(soundEnabled));
  $('#soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
  if (soundEnabled) playTone('select');
};

$('#brandHome').onclick = e => {
  e.preventDefault();
  if (!S && !peer) {
    showScreen('landing');
  }
};

document.querySelectorAll('[data-close]').forEach(btn => {
  btn.onclick = () => closeModal(btn.dataset.close);
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.onclick = e => {
    if (e.target === backdrop) backdrop.hidden = true;
  };
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop').forEach(m => { m.hidden = true; });
  }
});
