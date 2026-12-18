/* Fit Sutra — presentation and interactions for the five daily views.
   Tracker data, calculations and existing entry dialogs stay in the app core. */
const FSUI = (() => {
  const $ = id => document.getElementById(id);
  const el = (id, value) => { $(id).textContent = value; };
  const pct = (n, total) => Math.max(0, Math.min(100, Math.round(100 * n / (total || 1))));
  const liters = n => String(+(n / 1000).toFixed(3))+' L';
  const icons = {
    run:'<circle cx="15.5" cy="4" r="2"/><path d="m4 11 4-4 5 1 3 4 5-1m-8-3-4 7 5 2 1 5m-5-8-3 5H2"/>',
    bell:'<path d="M18 8a6 6 0 0 0-12 0c0 6-3 7-3 9h18c0-2-3-3-3-9M10 21a3 3 0 0 0 4 0"/>',
    bowl:'<path d="M2 12h20a10 9 0 0 1-20 0ZM6 8c3-2-2-3 1-5m5 5c3-2-2-3 1-5m5 5c3-2-2-3 1-5"/>',
    scan:'<path d="M3 8V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h4m6 0h4a2 2 0 0 0 2-2v-3M2 12h20"/>',
    play:'<path fill="currentColor" d="M6 4v16l13-8Z"/>',
    globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>',
    community:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 4a4 4 0 0 1 0 8m2 2a5 5 0 0 1 4 5v2"/>',
    lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>',
    award:'<path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10"/>',
    glass:'<path d="M5 3h14l-2 18H7L5 3Zm1 8q3-2 6 0t6 0"/>',
    edit:'<path d="m4 15 12-12 5 5L9 20l-6 1 1-6Zm10-10 5 5"/>'
  };
  const hindi = {
    'Welcome to Fit Sutra':'Fit Sutra में आपका स्वागत है','Weekly plans':'साप्ताहिक योजनाएँ','Beginner':'शुरुआती','Intermediate':'मध्यम','Move':'व्यायाम','Today’s habit progress':'आज की आदतों की प्रगति','Quick actions':'अभी करें',
    'Log meal':'भोजन जोड़ें','Add water':'पानी जोड़ें','Start workout':'व्यायाम शुरू करें','Habit streak':'लगातार दिन',
    'Daily nutrition & energy':'आज का पोषण और ऊर्जा','Food log':'भोजन डायरी','Details':'विवरण','Dal tadka':'दाल तड़का',
    'Roti':'रोटी','Bhindi sabzi':'भिंडी सब्ज़ी','Scan food / barcode':'भोजन या बारकोड स्कैन करें',
    'Log a meal':'भोजन जोड़ें','Nutrition details':'पोषण का विवरण','Move today':'आज का व्यायाम','Log workout':'व्यायाम जोड़ें',
    'Keep your body active, flexible and strong.':'सक्रिय रहें, शरीर को लचीला और मज़बूत बनाएं।',
    'Featured workout':'खास व्यायाम','Full body mobility':'पूरे शरीर का व्यायाम','A gentle warmup and stretch routine.':'हल्का वॉर्मअप और स्ट्रेचिंग।',
    'Steps today':'आज के कदम','Workout minutes':'समय','Beginner workouts':'आसान व्यायाम','See all':'सभी देखें','Warmup':'वॉर्मअप',
    'Arm circles and shoulder rolls':'बाँहें और कंधे घुमाएँ','Stretch':'स्ट्रेच','Shoulders and legs':'कंधे और पैर',
    'Workout plan':'व्यायाम योजना','Hydration':'पानी','Add 250 ml':'250 ml जोड़ें','Custom':'अन्य मात्रा','Recent drinks':'हाल में पिया पानी',
    'My journey':'मेरा सफ़र','Share':'साझा करें','Your habits, progress and milestones.':'आपकी आदतें, प्रगति और उपलब्धियाँ।',
    'Choose which habits to track':'अपनी आदतों के लिए रिमाइंडर चुनें','How your data is handled':'आपके डेटा का उपयोग',
    'Community':'समुदाय','Move · Nourish · Hydrate · Grow':'व्यायाम · पोषण · पानी · प्रगति',
    'Movement':'व्यायाम','Movement this week':'इस हफ़्ते व्यायाम','Weekly habit progress':'साप्ताहिक प्रगति',
    'Goal reached':'लक्ष्य पूरा हुआ','No drinks logged yet':'अभी तक पानी नहीं जोड़ा','Water logged':'पानी दर्ज किया',
    'Earlier entries':'पिछली प्रविष्टियाँ','Milestones':'उपलब्धियाँ','Today’s nutrition':'आज का पोषण','Nutrition':'पोषण',
    'Nothing added yet':'अभी कुछ नहीं जोड़ा','Add':'जोड़ें','Breakfast':'नाश्ता','Lunch':'दोपहर','Dinner':'रात्रि भोजन','Snacks':'स्नैक्स',
    'Privacy':'गोपनीयता','Language':'भाषा','Edit':'बदलें','Reminders':'रिमाइंडर','Water':'पानी','Food':'भोजन',
    'Weight':'वज़न','Log a meal or snack':'भोजन या नाश्ता दर्ज करें','Log water':'पानी दर्ज करें','Log movement':'व्यायाम दर्ज करें',
    'Record steps':'कदम दर्ज करें','Choose a meal':'भोजन चुनें','Amount (ml)':'मात्रा (ml)','Today':'आज','Yesterday':'कल',
    'View progress':'प्रगति देखें','Weekly movement':'साप्ताहिक व्यायाम','Exercise history':'व्यायाम इतिहास','No meals logged yet':'अभी तक कोई भोजन दर्ज नहीं किया गया',
    'Quick Add':'जल्दी जोड़ें','Habit progress':'आदतों की प्रगति','day':'दिन','days':'दिन','Steps':'कदम'
  };
  const hi = () => S.language === 'hi';
  const lang = () => hi()?'hi-IN':'en-IN';
  const close = () => $('fs-sheet').close();
  function sheet(title,html) {
    const dialog=$('fs-sheet');
    el('fs-sheet-title',title);
    $('fs-sheet-body').innerHTML=html;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    dialog.onclick=e=>{ if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left || e.clientX>dialog.getBoundingClientRect().right || e.clientY<dialog.getBoundingClientRect().top)) close(); };
    return $('fs-sheet-body');
  }
  function jump(id) {
    const element=$(id);
    if(!element) return;
    if(element.tagName==='DETAILS')element.open=true;
    element.scrollIntoView({block:'start',behavior:'instant'});
  }
  function setDate(area,date){
    const d=new Date(date+'T12:00:00');
    const short=d.toLocaleDateString(lang(),{day:'numeric',month:'short'});
    const prefix=date===TODAY()? t('Today') : d.toLocaleDateString(lang(),{weekday:'short'});
    el(area+'-date-label',prefix+', '+short);
  }
  function stats(date) {
    const meals=new Set(S.foodLogs.filter(l=>l.date===date).map(l=>l.meal)).size;
    const water=+(date===TODAY()?S.waterTotal:S.waterHistory?.[date])||0;
    const mins=S.exerciseLogs.filter(l=>l.date===date).reduce((v,l)=>v+(+l.duration||0),0);
    const steps=+(S.stepLogs?.[date]?.steps||0);
    const checks=[meals>0,water>0,mins>0,steps>0];
    return {meals,water,mins,steps,checks,done:checks.filter(Boolean).length};
  }
  function habits(){
    const data=stats(TODAY());
    const actions=[['Log a meal or snack','food'],['Log water','water'],['Log movement','exercise'],['Record steps','steps']];
    const body=sheet(t('Habit progress'),'<p class="fs-lead">'+(hi()?'हर तरह की गतिविधि को आज एक बार दर्ज करने पर एक टिक मिलता है।':'Check off each habit by logging it once today.')+'</p><div class="fs-list">'+actions.map(([label,area],i)=>'<button data-to="'+area+'">'+icon(data.checks[i]?'check':'plus')+t(label)+icon('chevron-right',16)+'</button>').join('')+'</div>');
    body.querySelectorAll('button').forEach(b=>b.onclick=()=>{close();nav(b.dataset.to)});
  }
  function home(){
    const {done,meals,mins,water}=stats(TODAY());
    const wg=getAdjustedWaterGoal(), moveGoal=selectedWorkoutMinutes || 30;
    $('dash-lang-toggle').innerHTML='<span lang="en">EN</span> | <span lang="hi">हिंदी</span>';
    el('fs-percent',done*25+'%');
    el('fs-done',hi()?('4 में से '+done+' आदतें पूरी'):done+' of 4 habits logged');
    $('fs-ring').style.setProperty('--progress',done*25+'%');
    const metrics=[
      ['food','bowl','Food',hi()?meals+' भोजन':meals+' '+(meals===1?'meal':'meals'),pct(meals,4)],
      ['water','droplet','Water',+(water/1000).toFixed(3)+' / '+liters(wg),pct(water,wg)],
      ['exercise','run','Movement',mins+' / '+moveGoal+' min',pct(mins,moveGoal)]
    ];
    $('fs-metrics').innerHTML=metrics.map(([area,name,label,value,pc])=>
      '<button onclick="nav(\''+area+'\')"><i>'+icon(name,24)+'</i><b>'+t(label)+'</b><span>'+value+'</span><i class="fs-progress"><i style="width:'+pc+'%"></i></i></button>').join('');
    if(!meals && !isPregnancyActive()){
      el('hero-deficit-num','—');el('hero-deficit-badge',t('Food log'));el('hero-deficit-sub',t('No meals logged yet'));
    }
    const pregnancy=$('hero-pregnancy-pill');
    const details=$('hero-deficit-card').closest('details');
    if(pregnancy.style.display!=='none' && isPregnancyActive())details.open=true;
  }
  function meal(foodId,when){
    if(when==='today')nav('food');
    const body=sheet(t('Choose a meal'),'<div class="fs-list">'+Object.entries(MEALS).map(([key,v])=>'<button data-type="'+key+'">'+icon('bowl')+t(v.l)+icon('chevron-right',16)+'</button>').join('')+'</div>');
    body.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
      close();openFoodModal(btn.dataset.type);
      if(foodId && getAllFoods().some(f=>f.id===foodId)){
        const chosen=getAllFoods().find(f=>f.id===foodId);
        $('food-search').value=chosen.name;filterFoods();pickFood(foodId);
        $('food-sel-preview').scrollIntoView({block:'nearest'});
      }
    });
  }
  function mealIcon(type,items){
    const names=items.map(i=>i.foodName).join(' ').toLowerCase();
    const photo=/poha/.test(names)?'poha':/thali/.test(names)?'thali':/bhindi/.test(names)?'bhindi':/dal|daal/.test(names)?'dal':/roti|chapati/.test(names)?'roti':'';
    return photo?'<i class="fs-photo '+photo+'"></i>':'<i class="fs-meal-icon">'+icon(type==='snacks'?'utensils':'bowl',23)+'</i>';
  }
  function food(date,logs,eaten,goal){
    setDate('food',date);
    el('fs-nutrition',t(date===TODAY()?'Today’s nutrition':'Nutrition'));
    $('fs-food-ring').style.setProperty('--progress',pct(eaten,goal)+'%');
    $('fs-balance').innerHTML=logs.length?_renderDeficitCard(date):'<p class="fs-empty">'+t('No meals logged yet')+'</p>';
    replaceIcons($('fs-balance'));
  }
  function week(id,move,anchor){
    const start=new Date(anchor+'T12:00:00');
    start.setDate(start.getDate()-(start.getDay()+6)%7);
    const days=Array.from({length:7},(_,i)=>{
      const d=new Date(start);d.setDate(d.getDate()+i);
      const date=_localYMD(d), values=stats(date);
      return {date,short:d.toLocaleDateString(lang(),{weekday:'short'}),value:move?+(values.mins>0):values.done};
    });
    const n=days.filter(d=>d.value>0).length;
    const title=move?t(anchor===TODAY()?'Movement this week':'Weekly movement'):t('Weekly habit progress');
    let graph='';
    if(!move){
      const points=days.map((d,i)=>[12+i*46,37-7.5*d.value]);
      const path=points.slice(0,days.filter(d=>d.date<=TODAY()).length).map(p=>p.join(',')).join(' ');
      graph='<svg viewBox="0 0 300 48" role="img" aria-label="'+title+'"><path d="M12 37H288" stroke="#dbe1d7" stroke-width="2"/><polyline fill="none" stroke="#9aca36" stroke-width="3.5" stroke-linejoin="round" points="'+path+'"/>'+points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="5.5" stroke-width="2.6" stroke="'+(days[i].value?'#b8ed43':'#d8ddd4')+'" fill="'+(days[i].value?'#688f12':'#fffdf8')+'"/>').join('')+'</svg>';
    }
    $(id).innerHTML='<div class="fs-row">'+icon(move?'calendar':'trending-up',20)+'<b>'+title+'</b><small>'+n+'/7 '+t('days')+'</small></div>'+graph+'<div class="fs-week-days">'+days.map(d=>'<div title="'+d.date+' · '+d.value+(move?'':'/4')+'">'+d.short+(move?'<i class="'+(d.value?'done':'')+'">'+(d.value?icon('check',16):'')+'</i>':'')+'</div>').join('')+'</div>';
  }
  function move(date,minutes){
    const current=date===TODAY();
    setDate('exercise',date);
    $('fs-move-title').removeAttribute('data-i18n');
    el('fs-move-title',current?t('Move today'):t('Exercise history'));
    el('steps-btn-count',Number(STEPS.count||S.stepLogs?.[TODAY()]?.steps||0).toLocaleString('en-IN'));
    $('fs-feature').hidden=$('fs-workouts').hidden=!current||isPregnancyActive();
    $('fs-plan').hidden=!current;
    $('fs-log-summary').querySelector('button').hidden=!current;
    week('fs-move-week',true,date);
    if(!current){
      const b=$('exercise-past-banner');
      if(b)$('fs-log-summary').after(b);
      $('fs-log-summary').scrollIntoView({block:'start'});
    }
  }
  function routine(which) {
    if(isPregnancyActive()){nav('exlib');return;}
    const exercises={warmup:['w6','w7'],stretch:['s1','s5'],full:['w6','w7','w9','s1','s5']};
    const selected=exercises[which].filter(isExerciseSafeNow).map(getExById).filter(Boolean);
    const logged=S.exerciseLogs.filter(l=>l.date===TODAY()).map(l=>l.exerciseId);
    const body=sheet(t({warmup:'Warmup',stretch:'Stretch',full:'Full body mobility'}[which]),
      '<div class="fs-list">'+selected.map((ex,i)=>'<button data-index="'+i+'">'+icon(logged.includes(ex.id)?'check':'play',18)+'<span>'+ex.name+'<small>'+ex.sets+' × '+ex.duration+' s</small></span>'+icon('chevron-right',16)+'</button>').join('')+'</div>');
    body.querySelectorAll('button').forEach(b=>b.onclick=()=>{close();startExerciseTimer(selected[+b.dataset.index]);});
  }
  function recordWater(date,ml){
    if(!S.drinkEntries)S.drinkEntries={};
    (S.drinkEntries[date]??=[]).push({ml,at:date===TODAY()?Date.now():null});
  }
  function water(date,amount,goal,percent){
    const volume=n=>n<1000?n+' ml':liters(n);
    $('fs-water-ring').style.setProperty('--progress',percent+'%');
    $('fs-wave').style.height=percent+'%';
    el('water-amount',volume(amount));
    el('water-goal-sub',hi()?liters(goal)+' का लक्ष्य':'of '+liters(goal)+' goal');
    el('water-remaining-txt',amount>=goal?t('Goal reached'):volume(goal-amount)+(hi()?' बाकी':' remaining'));
    el('water-pct-label',percent+'% '+(hi()?'पूरा':'complete'));
    $('fs-add-water').disabled=amount>=goal;
    el('fs-add-water-label',amount>=goal?t('Goal reached'):t('Add 250 ml'));
    const rows=(S.drinkEntries?.[date]||[]).slice().reverse();
    const recorded=rows.reduce((v,r)=>v+r.ml,0);
    if(recorded>amount)rows.length=0;
    if(amount>recorded||(!rows.length&&amount))rows.push({ml:rows.length?amount-recorded:amount,older:true});
    $('fs-drinks').innerHTML=rows.length?rows.map(r=>'<div>'+icon('glass',19)+'<b>'+volume(+r.ml)+'</b><span>'+t(r.older?'Earlier entries':'Water')+'</span><time>'+(r.at?new Date(r.at).toLocaleTimeString(lang(),{hour:'numeric',minute:'2-digit'}):'')+'</time></div>').join(''):'<p class="fs-empty">'+t('No drinks logged yet')+'</p>';
  }
  function glasses(){
    return [100,250,500,1000].map(ml=>'<button class="glass-btn" id="gb-'+WATER_OPTS.findIndex(o=>o.ml===ml)+'" onclick="addWater('+ml+','+WATER_OPTS.findIndex(o=>o.ml===ml)+')">'+icon('glass',ml===100?18:ml===250?22:26)+(ml===1000?'1 L':ml+' ml')+'</button>').join('');
  }
  function customWater(){
    const body=sheet(t('Add water'),'<form><div class="fs-triplet">'+[150,200,300].map(v=>'<button type="button" class="fs-chip" data-amount="'+v+'">'+v+' ml</button>').join('')+'</div><label class="label" for="fs-volume">'+t('Amount (ml)')+'</label><input type="number" inputmode="numeric" min="1" step="1" required id="fs-volume" class="inp"><button class="fs-main bright">'+t('Add water')+'</button></form>');
    body.querySelectorAll('[data-amount]').forEach(b=>b.onclick=()=>{close();addWater(+b.dataset.amount);});
    body.querySelector('form').onsubmit=e=>{e.preventDefault();const amount=+$('fs-volume').value;close();addWater(amount);};
  }
  function waterSettings(){
    const settings=S.waterSettings;
    $('ws-wake').value=settings.wake||'06:00'; $('ws-sleep').value=settings.sleep||'22:00';
    $('ws-goal').value=S.waterGoal; $('ws-interval').value=settings.interval||60;
    el('ws-goal-label',$('ws-goal').value);el('ws-interval-label',$('ws-interval').value);
    jump('water-settings-panel');
  }
  function profile(tab){
    $('fs-profile-overview').hidden=tab!=='stats';
    document.querySelectorAll('#fs-profile-tabs button').forEach((b,i)=>b.classList.toggle('active',['stats','diet','settings'][i]===tab));
    if(tab!=='stats')return;
    const streak=S.profile?.streak||1;
    const best=Math.max(streak,S.profile?.longestStreak||0);
    week('fs-habit-week',false,TODAY());
    $('fs-streak-total').innerHTML='<strong>'+streak+' '+(hi()?'दिन':streak===1?'day':'days')+'</strong>'+t('Habit streak');
    $('fs-achieved').innerHTML='<strong>'+STREAK_MILESTONES.filter(n=>n<=best).length+'</strong>'+t('Milestones');
  }
  function edit(){editProfile();jump('pro-body');}
  function milestones(){
    const best=Math.max(S.profile?.streak||1,S.profile?.longestStreak||0);
    sheet(t('Milestones'),'<p class="fs-lead">'+t('Longest')+' · '+best+' '+t('days')+'</p><div class="fs-list">'+STREAK_MILESTONES.map(n=>'<div>'+icon('award',19)+n+' '+t('days')+(n<=best?icon('check',21):icon('lock',16))+'</div>').join('')+'</div>');
  }
  function reminders(){
    nav('profile');
    if(S.curScreen!=='profile')return;
    renderProfile('settings');
    const card=$('rem-toggle-water')?.closest('.card');
    if(card)card.scrollIntoView({block:'start'});
  }
  function community(){
    const channels=[['YouTube','https://www.youtube.com/@FitSutraLife'],['Instagram','https://www.instagram.com/fitsutralife/'],['Facebook','https://www.facebook.com/FitSutraLife/']];
    sheet(t('Community'),'<div class="fs-list">'+channels.map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer"><span>'+name+'<small>@FitSutraLife</small></span>'+icon('chevron-right',18)+'</a>').join('')+'</div>');
  }
  function canvasLogo(ctx){
    ctx.save();
    const logo=document.querySelector('#screen-splash img');
    if(logo?.naturalWidth)ctx.drawImage(logo,52,44,52,52);
    ctx.textAlign='left'; ctx.fillStyle='#fffdf6';ctx.font='bold 29px DM, sans-serif';
    ctx.fillText('Fit Sutra',109,81);ctx.restore();
  }
  return {canvasLogo,icons,hindi,home,habits,milestones,jump,meal,food,mealIcon,move,routine,water,recordWater,glasses,customWater,waterSettings,profile,edit,reminders,community,close,setDate};
})();
