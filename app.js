const main=document.querySelector('main'),nav=document.querySelector('nav'),menu=document.querySelector('#menu');
const ext=(url,text,cl='')=>`<a class="${cl}" href="${url}" target="_blank" rel="noopener">${text}</a>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groups={discography:'All releases',albums:'Albums',series:'Autocracy of Deception Series',ep:'EPs & Singles'};
function grid(ids){return '<div class="grid">'+ids.map((i,n)=>{const r=releases[i];return `<a class="archive-item ${n===0?'archive-lead':n%2?'archive-left':'archive-right'}" href="#release/${r.slug}"><img src="${i}.webp" alt="${esc(r.title)} cover"><div class="archive-copy"><div><strong>${r.title}</strong><small>${r.year}</small></div>${(r.group==='series'&&i!==5)||i===2?'<span>'+r.sub.split(' · ')[0]+'</span>':''}<span class="catalogue-code">${releaseLabels[i]?esc(r.label)+' · ':''}${esc(r.catalogue)}</span></div></a>`}).join('')+'</div>'}
function quote(i){let [pub,author,url]=reviews[i][0];return `<blockquote>“${quotes[i][0].toUpperCase()+quotes[i].slice(1)}”<cite>${ext(url,author+' — '+pub+(i===5?', 2019':''))}</cite></blockquote>`}
function featuredRelease(i, kind){
 const r=releases[i];
 return `<a class="record-card ${kind}" href="#release/${r.slug}"><img src="${i}.webp" alt="${r.title} cover"><div class="record-copy"><div class="record-title"><strong>${r.title}</strong><time>${r.year}</time></div>${kind==='featured'||kind==='wide'?'<p>'+r.sub+'</p>':''}<p class="catalogue-code">${esc(r.catalogue)}</p><div class="record-action">${kind==='wide'?'<span>Listen / details</span>':''}<span aria-hidden="true">→</span></div></div></a>`;
}
function home(){return `<section class="hero" aria-label="Artist introduction"><div class="hero-inner"><div class="hero-type"><p>Guitarist, Composer &amp; Improviser</p><h1><span>Santi</span> <span>Costanzo</span></h1></div><figure class="hero-photo"><img src="corrado-home.webp" alt="Santi Costanzo playing guitar in a coloured light projection" fetchpriority="high"></figure></div></section>
<section class="sound-practice" aria-labelledby="practice-title"><div class="practice-copy"><h2 id="practice-title">Sound<br> Practice</h2><div class="practice-rule"></div><div class="practice-details"><h3 class="practice-subtitle"><a class="practice-text-link" href="#modular-material-composition">Modular Material Composition&nbsp;<span aria-hidden="true">↗</span></a></h3><ul class="practice-list"><li>Electroacoustic Guitar Processes</li><li>Alternative Tunings &amp; Harmonic Exploration</li><li>Improvisation</li><li>Magnetic Tape Manipulation</li><li>Spectral Transformation</li></ul></div></div><a class="practice-image-link" href="#modular-material-composition" aria-label="Read about Modular Material Composition"><img src="sound-practice.webp" alt="An opened cassette and magnetic tape on a work surface"></a></section>
<div class="editorial-quote home-practice-quote">${pressQuote({...pressQuotes.find(q=>q.author==='Massimo Ricci'),text:'A dazed wandering between a distorted concreteness and an unfathomable dreamlike setting.'})}</div>
<section class="home-archive" aria-labelledby="archive-title"><div class="section"><h2 id="archive-title">Discography</h2><a href="#discography">Full discography <span aria-hidden="true">→</span></a></div><div class="strip"></div><div class="record-grid">${featuredRelease(0,'featured')}${featuredRelease(3,'compact')}${featuredRelease(6,'compact')}${featuredRelease(1,'wide')}</div><div class="black home-quote">${pressQuoteById('mastery')}</div></section>`}
function catalogue(key){return `<h1 class="page">Discography</h1><div class="filters">${Object.entries(groups).map(([k,v])=>`<a href="#${k}" ${k===key?'aria-current="page"':''}>${v}</a>`).join('')}</div>${grid(order.filter(i=>key==='discography'||releases[i].group===key||(key==='albums'&&releases[i].group==='series')))}`}
function release(r){
 const d=albumDetails[r.slug], fullTitles={0:'Risonanze — Autocracy of Deception, Volume III',1:'CICLICA - Autocracy of Deception, Volume II',4:'WIRED CIRCLE',5:'Autocracy of Deception, Volume I',7:'ÉIDOS',8:'DEEPRINT'};
 const title=fullTitles[r.i]||r.title;
 const notes=d.notes.split(/\n\n/).map(x=>'<p>'+esc(x)+'</p>').join('');
 const credits=d.credits.split('\n').map(x=>'<div>'+esc(x)+'</div>').join('');
 const tracks=d.tracks.map(([name,duration],i)=>'<li><span class="track-num">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(name)+'</span><span class="track-time">'+esc(duration)+'</span></li>').join('');
 return `<div class="section crumbs"><a href="#discography">Discography</a><a href="#${r.group}">${groups[r.group]}</a></div><article class="release-detail"><div class="release-side"><img src="${r.i}.webp" alt="${esc(title)} cover"><div class="release-listen">${ext(r.url,'Listen & buy on Bandcamp','action')}<iframe class="album-player" loading="lazy" title="Bandcamp player — ${esc(r.title)}" src="https://bandcamp.com/EmbeddedPlayer/album=${r.id}/size=large/bgcol=ffffff/linkcol=111111/artwork=none/tracklist=true/transparent=true/" height="${180+33*d.tracks.length}" style="height:${180+33*d.tracks.length}px" seamless></iframe></div></div><div class="album-info"><small class="release-date">${esc(d.date)}</small><h1${r.i===5?' class="volume-one-title"':''}>${esc(title)}</h1>${r.i===2?'<h3>Accidentale Trio</h3>':''}<p class="release-catalogue">${esc(r.label)} · Catalog no. ${esc(r.catalogue)}</p><section class="album-notes"><h2>About</h2>${notes}${d.quoteLink?ext(r.url,'Read the accompanying text by Paolo Sorge on Bandcamp','more'):''}</section><section class="album-notes"><h2>Credits</h2><div class="credits album-credits">${credits}</div></section><section class="album-notes"><h2>Tracklist</h2><ol class="tracklist">${tracks}</ol></section></div></article>${reviews[r.i]?`${[2,6,8].includes(r.i)?`<div class="release-quote">${quote(r.i)}</div>`: ''}<a class="more release-reviews" href="#press/${r.i}">Read reviews</a>`:''}`
}
const pressCountries={"Houz-Motik Magazine":"FR","Trev’s Virtual Cassette Library":"SWE","Touching Extremes":"IT","Beyond The Dust":"IT","Dizsonâncias":"PT","Musica Jazz":"IT","Avant Music News":"US","Percorsi Musicali":"IT","Jazz’halo":"BE","L’Isola che non c’era":"IT","NeuGuitars":"IT","A Proposito di Jazz":"IT","Arte e Arti":"IT","Complete Communion":"IT","Strumenti & Musica":"IT","Rockerilla":"IT","Jazzit":"IT","Alias – il manifesto":"IT","Jazz Weekly":"US","Jazz Convention":"IT","Beach Sloth":"US","a Jazz Noise":"ES","Improvised":"US"};
const pressOutlet=name=>pressCountries[name]?name+' ('+pressCountries[name]+')':name;
function reviewEntry(i, [name,author,url]){
 const m=reviewMeta[releases[i].title]?.[name]||{};
 const title=`<span class="press-outlet">${esc(pressOutlet(name))}</span><span class="press-byline">${esc(author||'')}${author&&m.date?' · ':''}${esc(m.date||'')}</span>`;
 if(m.scan!==undefined){const doc=printArchive[m.scan];return `<div class="review press-review"><a class="scan-zoom press-review-link" href="${doc.src}" data-scan="${m.scan}">${title}<span class="press-source-type">Print scan</span></a></div>`;}
 if(m.reference)return `<div class="review press-review"><a class="press-review-link" href="${m.reference}" target="_blank" rel="noopener">${title}<span class="press-source-type">${m.print?'Print reference':'Archive reference'}</span></a><small class="press-link-note">${esc(m.archiveNote||(m.print?'Clipping not yet available':'Original article not currently verified'))}</small></div>`;
 return `<div class="review press-review"><a class="press-review-link" href="${url}" target="_blank" rel="noopener">${title}<span class="press-source-type">${m.editorial?'Editorial notes':'Read review'}</span></a>${m.editorial?'<blockquote>“Dark ambient, drone and tape music meet in a slow, resonant farewell, with the last reel still turning.”</blockquote>':''}${m.translation?ext(m.translation,'English translation','press-translation'):''}${m.related?ext(m.related,'Also in the Setola di Maiale overview','press-translation'):''}</div>`;
}
function pressQuote(q,withCountry=false){return `<blockquote>“${esc(q.text)}”<cite><a ${q.scan?'class="scan-zoom" data-scan="0"':'target="_blank" rel="noopener"'} href="${q.url}">${esc(q.author)} — ${esc(withCountry?pressOutlet(q.publication):q.publication)}, ${q.year}</a><span>${esc(q.release)}${q.translated?' · English translation':''}</span></cite></blockquote>`}
function pressQuoteByAuthor(author,withCountry=false){return pressQuote(pressQuotes.find(q=>q.author===author),withCountry)}
function pressQuoteById(id,withCountry=false){return pressQuote(pressQuotes.find(q=>q.id===id),withCountry)}
function press(id){return `<div class="mast"><h1>Press</h1></div>
<div class="columns press-columns"><section><h2>Reviews</h2><div class="strip"></div>${[6,1,2,5,8].map(i=>{let r=releases[i],a=reviews[i];return `<details ${String(id)===String(i)?'open':''}><summary><span><b>${r.title}</b><small>${a.length>1?a.length+' reviews & references':esc(pressOutlet(a[0][0]))+' / '+a[0][1]}</small></span><time>${r.year}</time></summary>${a.map(a=>reviewEntry(i,a)).join('')}<a class="review" href="#release/${r.slug}">Listen to ${r.title}</a></details>${i===1?'<div class="black home-quote press-band">'+pressQuoteByAuthor('Massimo Ricci',true)+'</div>':i===5?'<div class="black home-quote press-band">'+pressQuoteByAuthor('Ettore Garzia',true)+'</div>':''}`}).join('')}</section>
<aside><h2>Interviews</h2><div class="entry">NeuGuitars (IT)<small>Andrea Aguzzi · March 2019<br>${ext('https://neuguitars.wordpress.com/2019/03/28/intervista-con-santi-costanzo-marzo-2019-su-neuguitars-blog/','Italiano','more')} · ${ext('https://neuguitars.wordpress.com/2019/03/29/interview-of-santi-costanzo-march-2019-on-neuguitars-blog/','English','more')}</small></div><div class="entry">NeuGuitars (IT)<small>Andrea Aguzzi · February 2017<br>${ext('https://neuguitars.wordpress.com/2017/02/01/intervista-con-santi-costanzo-febbraio-2017-su-neuguitars/','Italiano','more')} · ${ext('https://neuguitars.wordpress.com/2017/02/03/interview-with-santi-costanzoneuguitars-blog/','English','more')}</small></div><div class="strip"></div><h2>Radio / Broadcasts</h2><div class="entry">${ext('https://zovietfrance.podbean.com/','A Duck in a Tree — :zoviet*france:')}<small>Ben Ponton · 2 Jan 2027 · Confirmed selection<br>CJMP 90.1 FM (CAN) · Expected broadcast<br>Risonanze — Autocracy of Deception, Volume III · Stanza I<br>${ext('https://zovietfrance.podbean.com/','Programme archive','more')}</small></div><div class="entry">${ext('https://hearthis.at/atmosferacero/ediciocan-52-atmosfera-cero-por-jairo-guerrero-end-of-the-year-diciembre-28-2026/','Atmósfera Cero (MEX) — No. 52: End of the Road')}<small>${ext('https://www.imer.mx/opus/','Opus 94','more')} — Instituto Mexicano de la Radio (IMER)<br>Mexico’s public radio network · Year-end special · 28 Dec 2026<br>Risonanze — Autocracy of Deception, Volume III · Stanza III · from 23:25<br>${ext('https://hearthis.at/atmosferacero/ediciocan-52-atmosfera-cero-por-jairo-guerrero-end-of-the-year-diciembre-28-2026/','HearThis / tracklist','more')} · ${ext('https://podcasts.apple.com/mx/podcast/atm%C3%B3sfera-cero-edici%C3%B3n-52-end-of-the-road-especial/id1866474982?i=1000810100164','Apple Podcasts','more')}</small></div><div class="entry">${ext('https://somnyan.stream/','Somnyan In-ter-face (JPN) — Christmas Special 2026!')}<small>Independent internet radio · 25–28 Dec 2026 · from 13:00 JST<br>Risonanze — Autocracy of Deception, Volume III · Stanza I &amp; V<br>${ext('https://somnyan.stream/schedule.html','Programme schedule','more')} · ${ext('https://docs.google.com/spreadsheets/d/19hNW8zsmHZNPg0VCBZMn24Ll7AuFFAuWEzQLLcK5wJU/edit','Official tracklist','more')}</small></div><div class="entry">${ext('https://trevor.se/2026/12/24/trevs-virtual-cassette-library-383/','Trev’s Virtual Cassette Library (SWE) — No. 383')}<small>Trevor Lewis · Somewhere to Stand · 24 Dec 2026<br>Risonanze — Autocracy of Deception, Volume III · Stanza III · 1:07:48<br>${ext('https://www.mixcloud.com/djsofabed/tvcl-383/','Mixcloud','more')} · ${ext('https://trevor.se/2026/12/24/trevs-virtual-cassette-library-383/','Tracklist / editorial notes','more')}</small></div><div class="entry">${ext('https://podcloud.fr/podcast/ambientmemory/episode/ambient-memory-voyage-3-4','Ambient Memory (FR) — Voyage 3')}<small>Philippe Owl · Radio Graf’Hit · 21 Sep 2026<br>CICLICA · Movimento III<br>${ext('https://ambientmemory.lepodcast.fr/','Podcast archive','more')}</small></div><div class="entry">${ext('https://soundcloud.com/mick-garlick/sequences-no-289-down-tempo','Sequences Magazine (AU) — No. 289')}<small>Down-Tempo / Dark Ambient, Part 2 · 17 Jun 2026<br>CICLICA · Movimento I &amp; VIII<br>${ext('https://soundcloud.com/mick-garlick/sequences-no-289-down-tempo','SoundCloud','more')} · ${ext('https://podcasts.apple.com/ca/podcast/sequences-no-289-down-tempo-dark-ambient-part-2/id500441651?i=1000773144128','Apple Podcasts / tracklist','more')}</small></div><div class="entry">Ambient Memory (FR)<small>Philippe Owl · Radio Graf’Hit · 1 Nov 2021 (announced broadcast)<br>WIRED CIRCLE · Wired Circle<br>Selection announced 30 Oct 2021</small></div>${['Battiti (IT)|Rai Radio 3 (12 December 2016)','AnimaJazz (IT)|Puntoradio · Bruno Pollacci · 6 Jul 2016','La stanza del jazz (IT)|Radio RGS · Fred Casadei · 2 Nov 2016','Contatto Radio (IT)|Popolare Network · Misterioso (archive listing)'].map(x=>'<div class="entry">'+x.split('|')[0]+'<small>'+x.split('|')[1]+' · DEEPRINT</small></div>').join('')}${ext(deeprintPressSource,'Broadcast listings','more')}<div class="black home-quote press-band">${pressQuoteByAuthor('Sandro Cerini',true)}</div><div class="strip"></div><h2>Editorial Features</h2>${ext('https://dtmdigs.com/artists/santi-costanzo/','DTM DIGS (JPN) — Artist Profile <small>Japanese-language profile · 27 Dec 2026<br>Risonanze — Autocracy of Deception, Volume III</small>','entry')}${ext('https://avantmusicnews.com/2026/12/23/touching-extremes-reviews-november-23-december-22-2026/','Avant Music News (US) <small>Quello che resta · Touching Extremes review roundup · 23 Dec 2026</small>','entry')}${ext('https://radiorueda.com/santi-costanzo-presenta-risonanze-autocracy-of-deception-volume-iii-exploracion-de-guitarra-y-cinta-magnetica/','Radio Rueda (AR) <small>Santi Costanzo presenta «Risonanze — Autocracy of Deception, Volume III», exploración de guitarra y cinta magnética<br>Album presentation · 22 Dec 2026</small>','entry')}${ext('https://beforeloud.net/artist/santi-costanzo','beforeLoud <small>Release discovery listing · stereo-type &amp; Risonanze — Autocracy of Deception, Volume III · 2026</small>','entry')}${ext('https://avantmusicnews.com/2026/05/09/beyond-the-dust-reviews-20/','Avant Music News (US) <small>CICLICA · Beyond The Dust review roundup · 9 May 2026</small>','entry')}${ext('https://neuguitars.wordpress.com/2021/09/14/wired-circle-by-santi-costanzo-bandcamp-2021-on-neuguitars-blog/','NeuGuitars (IT) <small>Andrea Aguzzi · WIRED CIRCLE · 14 Sep 2021</small>','entry')}${ext('https://neuguitars.wordpress.com/2020/10/20/eidos-by-santi-costanzo-bandcamp-2020-on-neuguitars-blog/','NeuGuitars (IT) <small>Andrea Aguzzi · ÉIDOS · 20 Oct 2020</small>','entry')}<div class="entry">a Jazz Noise (ES)<small>Daily Tune #1616 · ÉIDOS · Frame_1 · 20 Oct 2020</small></div>${ext('https://neuguitars.wordpress.com/2019/03/27/santi-costanzo-autocracy-of-deception-visual-ext1-barnaut-catania-on-neuguitars-blog/','NeuGuitars (IT) <small>Autocracy of Deception, Volume I + visual EXT-1 at Barnaut, Catania · Video feature · 27 Mar 2019</small>','entry')}${ext('https://www.frequencies.eu/2019/03/25/a-catania-va-in-scena-lelettracore-festival-di-elettronica-e-voci-a-orologeria/','Frequencies (IT) <small>Elettracore festival · Accidentale Trio + EXT-1 · Programme announcement · 25 Mar 2019</small>','entry')}${ext('https://neuguitars.wordpress.com/2017/02/02/santi-costanzo-sound-on-neuguitars-blog/','NeuGuitars (IT) — Santi Costanzo #sound <small>Andrea Aguzzi · 2 Feb 2017</small>','entry')}${ext('https://win.jazzitalia.net/viscomunicatoemb.asp?ID=23346','Jazzitalia (IT) <small>DEEPRINT · Release announcement · 25 Jun 2016</small>','entry')}<div class="strip"></div><h2>Recognition</h2>${ext('https://avantmusicnews.com/2017/01/03/avant-music-news-best-of-2016-part-i-honorable-mentions/','Avant Music News (US) <small>Best of 2016 · Honorable Mentions — DEEPRINT (debut album)</small>','entry')}<div class="black home-quote press-band">${pressQuoteByAuthor('Andrea Aguzzi',true)}</div></aside></div>
<section class="print-archive" aria-labelledby="print-title"><h2 id="print-title">Print Archive</h2><div class="strip"></div><div class="print-grid">${printArchive.map((doc,i)=>`<figure class="print-document"><a href="${doc.src}" class="scan-zoom print-image" data-scan="${i}" aria-label="Enlarge ${doc.name} review of DEEPRINT"><img loading="lazy" src="${doc.src}" alt="Original printed review of DEEPRINT in ${doc.name}"></a><figcaption><div><h3>${esc(pressOutlet(doc.name))}</h3><span>${esc(doc.author)}</span><small>${esc(doc.date)} · DEEPRINT</small></div><div><span class="print-distinction">${esc(doc.distinction)}</span><a href="${doc.src}" class="scan-zoom print-open" data-scan="${i}">View scan</a></div></figcaption></figure>`).join('')}</div><div class="black home-quote press-band press-band-archive">${pressQuoteByAuthor('Massimo Marchini',true)}</div></section><div class="black home-quote press-band press-band-end">${pressQuoteById('influences',true)}</div>`}
const bioImages={
  0:['pedalboard.webp','Pedalboard photographed diagonally','opening right'],
  3:['p05.jpg','Santi Costanzo performing with guitar','left wide-photo'],
  4:['p02.jpg','Santi Costanzo performing live','right small-photo',true],
  6:['p03.jpg','Performance with colour projection','left wide-photo',true],
  8:['p04.jpg','Santi Costanzo working with guitar and electronics','right medium-photo',true],
  9:['feet-pedalboard.png','Pedalboard viewed from above','left feet-photo'],
  11:['portrait-original.webp','Portrait of Santi Costanzo','right author-portrait portrait-desktop'],
  12:['portrait-original.webp','Portrait of Santi Costanzo','right author-portrait portrait-mobile']
};
function modularMaterialComposition(){
  return `<article class="mmc-page">
    <h1 class="page">Modular Material Composition</h1>
    <div class="mmc-story">
      <section class="mmc-row mmc-opening" aria-label="Guitar and magnetic tape">
        <figure class="mmc-photo mmc-hero"><img src="mmc/tape-pedalboard.webp" alt="Cassette player and magnetic tape resting on a guitar pedalboard" width="1536" height="1152" fetchpriority="high"></figure>
        <div class="mmc-copy">
          <p>My compositional practice begins with the guitar, both as an instrument and as a source of sound material. A melodic phrase, an interval or a sustained note may retain its original character or undergo transformations that make the identity of the instrument barely recognisable.</p>
          <p>I explore different guitar tunings, listening to how the intervals between the strings shape resonance and open up new harmonic and melodic possibilities. Choosing a tuning is already a compositional decision.</p>
          <p>Magnetic tape introduces a physical dimension to this material. Its grain, subtle fluctuations and irregularities become part of the musical expression. Sometimes the tape itself suggests the direction a piece might take. A recorded fragment acquires a presence of its own, something I can listen to, respond to and develop through improvisation.</p>
        </div>
      </section>
      <section class="mmc-row mmc-dialogue" aria-label="Improvisation and musical form">
        <div class="mmc-diptych">
          <figure class="mmc-photo mmc-archive"><img src="mmc/guitar-neck.webp" alt="Close-up of the guitar neck with chromatic distortion, 2020" width="695" height="1125" loading="lazy"></figure>
          <figure class="mmc-photo mmc-archive"><img src="mmc/guitar-studio.webp" alt="Electric guitar and pedalboard in the studio, 2020" width="695" height="1050" loading="lazy"></figure>
        </div>
        <div class="mmc-copy">
          <p>Improvisation is an intentional act of composition. It allows me to articulate musical ideas while remaining receptive to the unexpected qualities of sound. Deciding where a phrase belongs and how it relates to other sounds is as much a part of composing as playing itself.</p>
        </div>
      </section>
      <section class="mmc-row mmc-instruments" aria-label="Instrumental sound material">
        <figure class="mmc-photo mmc-archive mmc-instrument-tools"><img src="mmc/guitar-sound-tools.webp" alt="Bow, slides, EBow and other objects used in guitar sound exploration" width="1536" height="1503" loading="lazy"></figure>
        <div class="mmc-copy">
          <p>I refer to this approach as Modular Material Composition. Distinct sonic elements can coexist while maintaining their individual character. A melodic figure may emerge from a dense texture, while a recurring fragment may acquire a different meaning as the music around it evolves. These elements can overlap, alternate, recede or reappear. Their shifting relationships gradually shape the piece.</p>
        </div>
      </section>
      <section class="mmc-row mmc-material" aria-label="Material and spatial perception">
        <figure class="mmc-photo"><img src="mmc/tape-workbench.webp" alt="Opened cassette, magnetic tape and tools on the workbench" width="1536" height="1503" loading="lazy"></figure>
        <div class="mmc-copy">
          <p>The coexistence of digital clarity and analogue instability is central to this practice. Different states of the same sound can inhabit a shared musical space, creating contrasts in definition, proximity and depth. Space is not simply an environment in which sound is placed; it becomes part of the composition itself.</p>
          <p>I am interested in how the identity of a sound evolves through transformation and its relationship with other sounds, and how this shapes our perception of time and space.</p>
        </div>
      </section>
      <figure class="mmc-photo mmc-closing"><img src="mmc/tape-loop.webp" alt="Magnetic tape extending from a cassette player" width="1536" height="1152" loading="lazy"></figure>
    </div>
    <div class="mmc-return"><a href="#about">Back to About</a></div>
  </article>`;
}

function about(){return `<article class="bio about-bio"><h1 class="page">About</h1><div class="biography-copy">${biography.map((p,i)=>{const photo=bioImages[i];return `${photo?`<figure class="bio-photo ${photo[2]}"><img src="${photo[0]}" alt="${photo[1]}" ${i?'loading="lazy"':''}></figure>`:''}<p>${i===biography.length-1?esc(p).replace("modular material composition",'<a href="#modular-material-composition">Modular Material Composition</a>'):esc(p)}</p>`}).join('')}<small class="photo-byline" style="clear:both;margin-top:12px;font-size:9px">PH Corrado Lorenzo Vasquez · Portrait: Carlotta Zizza</small></div></article>`}
const editionsData=[
  [0,'CD-R · Jewel case',['Risonanze.webp']],
  [3,'Cassette',['stereo-type.webp']],
  [6,'Cassette · Handmade edition',['Quello_che_resta_spread.webp','Quello_che_resta_case.webp','Quello_che_resta_tape.webp']],
  [4,'CD-R · Handmade edition',['Wired_Circle_front.png','Wired_Circle_inside.png','Wired_Circle_back.png']],
  [7,'CD-R · Handmade edition',['Eidos_front.png','Eidos_inside.png','Eidos_back.png']],
  [5,'CD · Setola di Maiale',['Autocracy_I_front.png','Autocracy_I_inside.png','Autocracy_I_back.png']],
  [8,'CD · Improvvisatore Involontario',['Deeprint.png']]
];
function editions(){return `<section class="editions-head"><h1 class="page">Editions</h1><p>Physical editions and packaging from the discography. An archive of CDs and cassettes, alongside the digital releases.</p></section><div class="edition-list">${editionsData.map(([i,format,images],n)=>{const r=releases[i];const title=r.title;return `<section class="edition-entry ${n%2?'reverse':''}"><div class="edition-images"><a class="edition-main edition-zoom" href="editions/${images[0]}"><img src="editions/${images[0]}" loading="lazy" alt="${esc(title)} physical edition"></a>${images.length>1?`<div class="edition-secondary">${images.slice(1).map((src,k)=>`<a class="edition-zoom" href="editions/${src}"><img src="editions/${src}" loading="lazy" alt="${esc(title)} — ${i===6?(k===0?'cassette case':'cassette and packaging'):(k===0?'inside':'back') }"></a>`).join('')}</div>`:''}</div><div class="edition-info"><h2><a href="#release/${r.slug}">${esc(title)}</a></h2>${i===0?'<p class="edition-series">Autocracy of Deception, Volume III</p>':''}<p class="edition-meta">${r.year} / ${format}<br><span class="edition-catalogue">Catalog no. ${esc(r.catalogue)}</span></p>${ext(r.url,'View on Bandcamp','edition-link')}</div></section>`}).join('')}</div>`}
const socialIcons={
 bandcamp:'<path d="M6.5 4H24L17.5 20H0Z" fill="currentColor"/>',
 soundcloud:'<path d="M1 13v5m3-8v10m3-13v13m3-15v15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M12 20V5.8a7 7 0 0 1 10.1 6.1 4.1 4.1 0 1 1 0 8.1Z" fill="currentColor"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="4.3" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="17.5" cy="6.8" r="1.1" fill="currentColor"/>'
};
const social=(name,url)=>`<a class="social-link" href="${url}" target="_blank" rel="noopener"><svg viewBox="0 0 26 24" aria-hidden="true">${socialIcons[name.toLowerCase()]}</svg><span>${name}</span></a>`;
function contact(){return `<section class="contact-page"><h1 class="page">Contact</h1><div class="contact-layout"><div class="contact-info"><p>For collaborations, press enquiries and questions about physical editions.</p></div><form class="contact-form" id="contact-form" action="https://formspree.io/f/mjyrelja" method="POST"><div class="form-pair"><label>First name<input name="firstName" required autocomplete="given-name" maxlength="80"></label><label>Last name<input name="lastName" required autocomplete="family-name" maxlength="80"></label></div><label>Email<input name="email" type="email" required autocomplete="email" maxlength="200"></label><label>Subject<input name="subject" required maxlength="160"></label><label>Message<textarea name="message" rows="7" required maxlength="4000"></textarea></label><div class="form-status" role="status" aria-live="polite"></div><button type="submit">Send message</button><p class="form-privacy">Messages are processed by Formspree. <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy policy</a>.</p></form><div class="social-list">${social('Bandcamp',bc+'music')}${social('SoundCloud','https://soundcloud.com/santi-costanzo-437657297')}${social('Instagram','https://www.instagram.com/santicostanzo_music/')}</div></div></section>`}
function toggle(open){menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu';nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const pressDesktop=window.matchMedia('(min-width:721px)');
function layoutPressArchive(){
 const archive=main.querySelector('.print-archive'),columns=main.querySelector('.press-columns');
 if(!archive||!columns)return;
 const reviewColumn=columns.querySelector(':scope > section');
 if(pressDesktop.matches&&reviewColumn){if(archive.parentElement!==reviewColumn)reviewColumn.append(archive);}
 else if(archive.parentElement!==main)columns.after(archive);
}
if(pressDesktop.addEventListener)pressDesktop.addEventListener('change',layoutPressArchive);
else pressDesktop.addListener(layoutPressArchive);
function render(){let [key,sub]=location.hash.slice(1).split('/'),r=releases.find(x=>x.slug===sub);toggle(false);main.innerHTML=Object.hasOwn(groups,key)?catalogue(key):key==='release'&&r?release(r):key==='press'?press(sub):key==='about'?about():key==='modular-material-composition'?modularMaterialComposition():key==='editions'?editions():key==='contact'?contact():home();layoutPressArchive();document.body.classList.toggle("cover",!!main.querySelector(".hero"));document.title=main.querySelector('h1').innerText.replace(/\n/g,' ')+(main.querySelector('.hero')?'':' — Santi Costanzo');nav.querySelectorAll('a').forEach(a=>a.classList.toggle('current',a.hash==='#'+(Object.hasOwn(groups,key)||key==='release'?'discography':key==='modular-material-composition'?'about':key)));window.scrollTo(0,0);if(sub&&key==='press')main.querySelector('details[open]')?.scrollIntoView();main.focus({preventScroll:true})}
document.querySelector('#toplink').onclick=e=>{e.preventDefault();window.scrollTo(0,0);document.querySelector('.brand').focus()};window.onhashchange=render;render()

// The physical photographs can be viewed in-place, without leaving the site.
main.addEventListener('click',e=>{
 const link=e.target.closest('a.edition-zoom, a.scan-zoom');if(!link)return;
 e.preventDefault();const isScan=link.classList.contains('scan-zoom');const dialog=document.createElement('dialog');dialog.className='edition-viewer'+(isScan?' print-viewer':'');
 const image=document.createElement('img');image.src=link.href;image.alt=isScan?'Printed review of DEEPRINT — '+printArchive[Number(link.dataset.scan)].name:link.querySelector('img').alt;
 const close=document.createElement('button');close.type='button';close.setAttribute('aria-label',isScan?'Close scan':'Close photograph');close.textContent='Close ×';
 dialog.setAttribute('aria-label',image.alt);if(isScan){const bar=document.createElement('div');bar.className='print-viewer-bar';const full=document.createElement('a');full.href=link.href;full.target='_blank';full.rel='noopener';full.textContent='Open full-size scan';bar.append(full,close);dialog.append(bar,image);}else dialog.append(close,image);document.body.append(dialog);
 close.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{dialog.remove();if(link.isConnected)link.focus()},{once:true});dialog.showModal();
});
main.addEventListener('submit',async e=>{
  const form=e.target;
  if(form.id!=='contact-form')return;
  e.preventDefault();
  const button=form.querySelector('button[type="submit"]');
  const status=form.querySelector('.form-status');
  if(button.disabled)return;
  const data=new FormData(form);
  button.disabled=true;
  button.textContent='Sending…';
  status.textContent='Sending your message…';
  status.dataset.state='pending';
  try{
    const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
    if(response.ok){
      form.reset();
      status.textContent='Thank you. Your message has been sent.';
      status.dataset.state='success';
    }else{
      status.textContent='Your message could not be sent. Please try again or contact me through Bandcamp.';
      status.dataset.state='error';
    }
  }catch{
    status.textContent='The message could not be confirmed. Please check your connection and try again.';
    status.dataset.state='error';
  }finally{
    button.disabled=false;
    button.textContent='Send message';
  }
});

