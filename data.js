const bc="https://santicostanzo.bandcamp.com/";
const catalogueCodes=['SC-CD005','SC-CS001','SPL001','SC-CS003','SC-CD004','SM3780','SC-CS002','SC-CD003','048'];
const releaseLabels={2:'Sopra le Parti',5:'Setola di Maiale',8:'Improvvisatore Involontario'};
const releases=[
['RISONANZE','2026','series','risonanze-autocracy-of-deception-volume-iii',2465912992,'Autocracy of Deception, Volume III','Acoustic and electric guitar pass through spectral processing and magnetic tape. Each Stanza takes a particular resonance as its starting point and develops it into a room of its own.','Composition, guitars, electroacoustic processing and tape by Santi Costanzo. Recorded in November 2026, mixed and mastered in December 2026.'],
['CICLICA','2026','series','ciclica-autocracy-of-deception-volume-ii',4127697729,'Autocracy of Deception, Volume II','Nine movements trace the ageing of a gesture. A guitar phrase returns through deteriorating magnetic tape, changing its shape with each repetition.','Electric guitar, live electronics and tape by Santi Costanzo. Released 15 April 2026.'],
['Interazioni','2019','albums','interazioni',1346290004,'Accidentale Trio · Sopra le Parti, SPL001','The first meeting of Accidentale Trio, recorded without a prior discussion of what to play. Ten improvisations bring prepared strings, amplified percussion and electronics into conversation.','Santi Costanzo, guitar and live electronics. Alessandro Grasso, desktop electronics. Riccardo Napoli, prepared and amplified drums and Walkman.'],
['stereo-type','2026','albums','stereo-type',1732571486,'a recognizable format of nothing','How much of a personal taste is already shared? Fragments of guitar, electronics and tape gradually become familiar as the ear begins to recognise patterns.','Music, guitar, electronics and tape by Santi Costanzo. Recorded in June 2026. Released 31 October 2026.'],
['WIRED CIRCLE','2021','ep','wired-circle',3483691143,'EP','A signal circulates inside a closed structure. Each time it returns, a small deviation alters the circle from within.','Guitar and live electronics by Santi Costanzo. Released 29 August 2021.'],
['Autocracy of Deception, Volume I','2018','series','autocracy-of-deception-vol-1',3071228124,'Setola di Maiale, SM3780','Four improvisations and seven abstractions. Prepared guitar, loops and live electronics blur the moment a sound is played and the moment it appears to begin.','Prepared and unprepared guitar, objects, loops and live electronics by Santi Costanzo. Artwork by Lilian Pelizzari Giust.'],
['Quello che resta','2026','albums','quello-che-resta',2127951750,'Tape loops','Written in memory of my father. The pitch of a guitar line drifts as the cassette slows. Fragments of the recording fade, overlap and gradually change the way the original phrase is heard.','Music, guitar, live electronics and tape by Santi Costanzo. Released 20 September 2026.'],
['ÉIDOS','2020','albums','idos',890478978,'Eight frames','Each frame isolates a different configuration of electronic sound. Impulses, layers and interference come into focus, then give way to a different form.','Guitar, laptop and live electronics by Santi Costanzo. Released 11 October 2020.'],
['DEEPRINT','2016','albums','deeprint',430895756,'Improvvisatore Involontario, 048','Eight compositions for a quartet without bass. Flutes, saxophones and electric guitar exchange roles over drums, moving between serial writing, conducted passages and free improvisation.','Santi Costanzo, guitar and compositions. Fabio Tiralongo and Carlo Cattano, flutes and saxophones. Alessandro Borgia, drums. Artwork and graphic design by Giulia Spanghero.']
].map(([title,year,group,slug,id,sub,notes,credits],i)=>({title,year,group,slug,id,sub,notes,credits,i,catalogue:catalogueCodes[i],label:releaseLabels[i]||'Self-released',url:(i===2?'https://sopraleparti.bandcamp.com/':bc)+'album/'+slug}))
const order=[0,3,6,1,4,7,2,5,8];
const reviews={
6:[['Houz-Motik Magazine','La Rédaction','https://houz-motik.fr/2026/12/quello-che-resta-ce-que-la-bande-laisse-entendre/'],['Touching Extremes','Massimo Ricci','https://touchingextremes.wordpress.com/2026/12/16/santi-costanzo-quello-che-resta/']],
1:[['Beyond The Dust','Massimo Ricci','https://massimoriccibeyond.wordpress.com/2026/04/22/ciclica-autocracy-of-deception-volume-ii/']],
2:[['Dizsonâncias','Margarida Azevedo','https://dizsonancias.wixsite.com/dizsonancias/post/interazioni-accidentale-trio']],
5:[['Musica Jazz','Sandro Cerini','https://www.musicajazz.it/autocracy-of-deception-santi-costanzo/'],['Avant Music News','Daniel Barbiero','https://avantmusicnews.com/2019/02/04/amn-reviews-santi-costanzo-autocracy-of-deception-vol-1-setola-di-maiale-sm3780-alan-courtis-buchla-gtr-firework-editions-fer1122/'],['Percorsi Musicali','Ettore Garzia','https://www.percorsimusicali.eu/2019/01/24/poche-note-sullimprovvisazione-italiana-commentare-le-autocrazie/'],["Jazz’halo",'Georges Tonla Briquet','https://www.jazzhalo.be/reviews/cdlpk7-reviews/s/santi-costanzo-autocracy-of-deception-vol1/'],['L’Isola che non c’era','Alberto Bazzurro','https://www.lisolachenoncera.it/rivista/rubriche/su-di-corda/'],['NeuGuitars','Andrea Aguzzi','https://neuguitars.wordpress.com/2019/03/26/recensione-di-autocracy-of-deception-vol-1-di-santi-costanzo-setola-di-maiale-2018-su-neuguitars-blog/'],['Improvised','Craig Premo','https://www.setoladimaiale.net/catalogue/view/SM3780']],
8:[['Avant Music News','Chris De Chiara','https://avantmusicnews.com/2016/08/29/amn-reviews-santi-costanzo-deeprint-2016-improvvisatore-involontario/'],['A Proposito di Jazz','Gerlando Gatto','https://www.online-jazz.net/2016/10/03/nostri-cd-novita-dallitalia-dallestero/'],['Arte e Arti','Ferdinando D’Urso','https://archivio.artearti.net/2016/07/03/deeprint-il-debutto-di-santi-costanzo/'],['Complete Communion','Gian Paolo Galasi','https://completecommunion.blogspot.com/2016/07/santi-costanzo-deeprint-improvvisatore.html'],['Strumenti & Musica','Stefano Dentice','https://www.strumentiemusica.com/notizie/le-recensioni-di-sm-deeprint-santi-costanzo/'],['L’Isola che non c’era','Alberto Bazzurro','https://www.lisolachenoncera.it/rivista/rubriche/6-corde-88-tasti/'],['NeuGuitars','Andrea Aguzzi','https://neuguitars.wordpress.com/2017/01/30/recensione-di-deeprint-di-santi-costanzo-improvvisatore-involontario-2016-su-neuguitars-bl/']]};
const quotes={1:'[…] true artists, at least in spirit – who offer music of equal dignity to the level of aesthetic interest it arouses in the reviewer.',6:'an affecting meditation on impermanence and the enduring traces of love',2:'It is easy to put this record on canvas; it is difficult to put it into words.',5:'A musician worthy of great attention.',8:'contemporary creative music that moves effortlessly back and forth from the composed to the improvised.'};

// Press catalogue: dates and archive references from the original publishers and the label's DEEPRINT listing.
const deeprintPressSource='https://www.improvvisatoreinvolontario.com/shop/63/deeprint-di-santi-costanzo';
const printArchive=[
 {name:'Rockerilla',author:'Massimo Marchini',date:'No. 434 · October 2016',distinction:'BRAVO!',src:'press/deeprint-rockerilla.webp',album:'DEEPRINT'},
 {name:'Jazzit',author:'Roberto Paviglianiti',date:'No. 97 · January–February 2017',distinction:'Jazzit Likes It!',src:'press/deeprint-jazzit.webp',album:'DEEPRINT'}
];
reviews[8].push(
 ['Rockerilla','Massimo Marchini',printArchive[0].src],
 ['Jazzit','Roberto Paviglianiti',printArchive[1].src],
 ['Alias – il manifesto','Gianluca Diana',deeprintPressSource],
 ['Jazz Weekly','George W. Harris','https://www.jazzweekly.com/2017/06/santi-costanzo-deeprint/'],
 ['Jazz Convention','Flavio Caprera',deeprintPressSource],
 ['Beach Sloth','',deeprintPressSource]
);
const reviewMeta={
 'Quello che resta':{'Houz-Motik Magazine':{date:'31 December 2026'},'Touching Extremes':{date:'16 December 2026'}},
 'CICLICA':{'Beyond The Dust':{date:'22 April 2026'}},
 'Interazioni':{'Dizsonâncias':{date:'4 March 2019'}},
 'Autocracy of Deception, Volume I':{
  'Musica Jazz':{date:'June 2019'},'Avant Music News':{date:'4 February 2019',related:'https://avantmusicnews.com/label-overviews/setola-di-maiale-overview/'},
  'Percorsi Musicali':{date:'24 January 2019'},'Improvised':{date:'2019',reference:'https://www.setoladimaiale.net/catalogue/view/SM3780',archiveNote:'Critical excerpt preserved by the label; original publication not currently verified'},'NeuGuitars':{date:'26 March 2019',translation:'https://neuguitars.wordpress.com/2019/03/27/review-of-autocracy-of-deception-vol-1-by-santi-costanzo-setola-di-maiale-2018-on-neuguitars-blog/'}
 },
 'DEEPRINT':{
  'Avant Music News':{date:'29 August 2016'},'Arte e Arti':{date:'3 July 2016'},
  'Complete Communion':{date:'8 July 2016'},'A Proposito di Jazz':{date:'3 October 2016'},
  'Strumenti & Musica':{date:'12 November 2016'},'L’Isola che non c’era':{date:'14 December 2016'},'NeuGuitars':{date:'30 January 2017',translation:'https://neuguitars.wordpress.com/2017/01/31/reviews-of-deeprint-by-santi-costanzo-improvvisatore-involontario-2016-on-neuguitars-blog/'},
  'Rockerilla':{date:printArchive[0].date,scan:0},'Jazzit':{date:printArchive[1].date,scan:1},
  'Alias – il manifesto':{date:'27 May 2017',reference:deeprintPressSource,print:true},
  'Jazz Weekly':{date:'1 June 2017',reference:deeprintPressSource,archiveNote:'Publication confirmed; original article not currently accessible'},'Jazz Convention':{date:'7 February 2017',reference:deeprintPressSource,unverified:true},'Beach Sloth':{date:'8 February 2017',reference:deeprintPressSource,archiveNote:'Publication confirmed; original article not currently accessible'}
 }
};
// Keep separate editions of the same review together; translations and label references are not additional reviews.
const pressQuotes=[
 {text:'A musician worthy of great attention.',translated:true,author:'Sandro Cerini',publication:'Musica Jazz',year:'2019',release:'Autocracy of Deception, Volume I',url:reviews[5][0][2]},
 {text:quotes[1],author:'Massimo Ricci',publication:'Beyond The Dust',year:'2026',release:'CICLICA',url:reviews[1][0][2]},
 {text:'An eclectic taste, a curious inclination to explore unexpected harmonic progressions and timbres.',translated:true,author:'Massimo Marchini',publication:'Rockerilla',year:'2016',release:'DEEPRINT',url:printArchive[0].src,scan:true},
 {text:'Such a profound example of musical pluralism.',translated:true,author:'Andrea Aguzzi',publication:'NeuGuitars',year:'2017',release:'DEEPRINT',url:reviews[8].find(x=>x[0]==='NeuGuitars')[2]},
 {text:'An impeccable musician who knows the right means of understanding musical languages through improvisation.',translated:true,author:'Ettore Garzia',publication:'Percorsi Musicali',year:'2019',release:'Autocracy of Deception, Volume I',url:reviews[5].find(x=>x[0]==='Percorsi Musicali')[2]},
 {id:'mastery',text:'A fluency in tonal and atonal music […] a broad-based technical mastery',author:'Daniel Barbiero',publication:'Avant Music News',year:'2019',release:'Autocracy of Deception, Volume I',url:reviews[5].find(x=>x[0]==='Avant Music News')[2]},
 {id:'influences',text:'Assimilate and transfigure these influences by projecting his own musical ideas forward',author:'Daniel Barbiero',publication:'Avant Music News',year:'2019',release:'Autocracy of Deception, Volume I',url:reviews[5].find(x=>x[0]==='Avant Music News')[2]}
];
