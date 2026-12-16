// Zeichnungen der Technik-Seite (Raster der iPads, Ablauf einer Klassenarbeit)
{
const G=(id,x0,dx,w)=>{let s='';for(let r=0;r<3;r++)for(let c=0;c<5;c++){const x=x0+c*dx,y=770+r*62;s+=`<rect x="${x}" y="${y}" width="${w}" height="52" rx="7" class="bez"/><rect x="${x+4}" y="${y+4}" width="${w-8}" height="44" rx="3" class="scr"/>`}document.getElementById(id).innerHTML=s};
G('grid1',190,52,40);G('grid2',650,48,38);

const W=1060, X={L:300,S:640,Sch:960}, NS='http://www.w3.org/2000/svg';
const rows=[
 ['Vorbereiten','vor der Stunde',[
  ['L','S','r','Arbeit anlegen + Aufgabenblatt hochladen'],
  ['p','S','speichert: Arbeit, Aufgabenblatt'],
  ['L','S','r','Arbeit freigeben'],
  ['S','Sch','r','Schüler sehen: Termin, Fach (ohne Blatt)']]],
 ['Warteraum','Schüler kommen rein',[
  ['p','Sch','Sperre an – ohne Sperre bleibt die Arbeit verdeckt'],
  ['p','Sch','„Verstanden“: Lehrkraft darf Seiten ansehen'],
  ['Sch','S','l','verbindet sich = „ich bin da“'],
  ['S','L','l','Liste: wer ist da']]],
 ['Start','Lehrkraft tippt „Start“',[
  ['L','S','r','Start'],
  ['S','Sch','l','„läuft“ → Schreibbereich geht auf'],
  ['S','Sch','r','Aufgabenblatt herunterladen – erst jetzt']]],
 ['Schreiben','die ganze Arbeit über',[
  ['p','Sch','Schrift sofort auf dem iPad (verschlüsselt)'],
  ['Sch','S','r','geänderte Seiten · spätestens nach 10 s'],
  ['S','Sch','r','Antwort: bestätigt (Prüfsumme)'],
  ['S','L','l','„gesichert um …“ · höchstens alle 3 s'],
  ['S','L','r','Kacheln: Lehrkraft holt Seiten · alle 5 s']]],
 ['Spickschutz','z. B. Screenshot',[
  ['Sch','S','r','Meldung: Screenshot / App verlassen'],
  ['p','S','speichert Protokoll · sperrt bei „App verlassen“'],
  ['S','L','l','Meldung sofort in der Live-Liste'],
  ['S','Sch','l','Arbeit gesperrt'],
  ['L','S','r','„wieder reinlassen“'],
  ['S','Sch','l','Arbeit wieder offen']]],
 ['Extras','während der Arbeit',[
  ['L','S','r','Zeit verlängern · Nachricht · Stifte/Papier'],
  ['S','Sch','l','neue Zeit / Nachricht / Material erscheint'],
  ['Sch','S','r','„Ich habe eine Frage“'],
  ['S','L','l','Frage erscheint in der Live-Liste'],
  ['L','S','r','Nachzügler reinlassen'],
  ['S','Sch','l','darf jetzt schreiben']]],
 ['Ende','Abgabe oder Zeit um',[
  ['Sch','S','r','Abgabe (oder Server-Uhr: „Zeit um“)'],
  ['S','Sch','l','„beendet“ → Schreibbereich zu'],
  ['S','L','l','Liste: abgegeben / eingesammelt'],
  ['p','Sch','Rest senden → alles bestätigt → Kopie gelöscht']]],
 ['Korrektur','nach Abgabe bzw. Ende',[
  ['S','L','r','abgegebene Seiten holen'],
  ['L','S','r','Korrektur-Ebene + Note (Warteschlange)'],
  ['L','S','r','Zurückgeben – erst nach dem Ende'],
  ['p','S','speichert: Korrektur, Noten']]],
 ['Rückgabe','in die Mappe',[
  ['S','Sch','r','zurückgegebene Arbeit abholen'],
  ['p','Sch','Kopie in der Mappe, auch ohne Verbindung'],
  ['Sch','S','r','Berichtigung abgeben'],
  ['S','L','r','Lehrkraft sieht die Berichtigung']]],
 ['Aufräumen','läuft von selbst',[
  ['p','S','Löschfristen alle 6 Std. · Sicherung jede Nacht 02:00']]]
];
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let o='', y=62;
o+=`<g>`;
for(const [k,t] of [['L','Lehrer-iPad'],['S','Schul-Server'],['Sch','Schüler-iPads']]){
  const w=t.length*9+36;
  o+=`<rect x="${X[k]-w/2}" y="12" width="${w}" height="36" rx="18" class="${k=='S'?'srv':'bez'}"/>`;
  o+=`<text x="${X[k]}" y="36" text-anchor="middle" class="h3 ${k=='S'?'':'tw'}">${t}</text>`;
}
o+=`</g>`;
const body=[];
for(const [ph,sub,items] of rows){
  const top=y;
  body.push(`<line x1="0" y1="${top}" x2="${W}" y2="${top}" class="sep"/>`);
  body.push(`<text x="0" y="${top+30}" class="h3" style="font-size:16px">${esc(ph)}</text><text x="0" y="${top+50}" class="sm m">${esc(sub)}</text>`);
  let iy=top+18;
  for(const it of items){
    if(it[0]=='p'){
      const tx=it[2], w=tx.length*6.9+24, cx=X[it[1]];
      let x=cx-w/2; if(x+w>W-4) x=W-4-w;
      body.push(`<rect x="${x}" y="${iy+6}" width="${w}" height="26" rx="13" class="${it[1]=='S'?'pillS':'pill'}"/><text x="${x+w/2}" y="${iy+23.5}" text-anchor="middle" class="sm${it[1]=='S'?' tp':''}">${esc(tx)}</text>`);
    }else{
      const [a,b,kind,tx]=it, x1=X[a], x2=X[b], dir=Math.sign(x2-x1), ly=iy+26;
      const cls=kind=='l'?'live':'rest', mk=kind=='l'?'fc2':'fp2';
      body.push(`<circle cx="${x1}" cy="${ly}" r="4" class="${kind=='l'?'fc':'fp'}"/>`);
      body.push(`<line x1="${x1+dir*6}" y1="${ly}" x2="${x2-dir*8}" y2="${ly}" class="${cls}" marker-end="url(#${mk})"/>`);
      body.push(`<text x="${(x1+x2)/2}" y="${ly-8}" text-anchor="middle" class="sm">${esc(tx)}</text>`);
    }
    iy+=36;
  }
  y=Math.max(iy+16, top+70);
}
const H=y+10;
const lanes=Object.values(X).map(x=>`<line x1="${x}" y1="50" x2="${x}" y2="${H}" class="lane"/>`).join('');
const svg=document.getElementById('flow');
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
document.getElementById('flowg').innerHTML=lanes+o+body.join('');
}
