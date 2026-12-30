'use strict';
const D=window.TRAINING_DATA;
const $=id=>document.getElementById(id);
const allDisciplines=['All disciplines','Occupational medicine','Industrial hygiene','Occupational health nursing','Occupational safety','Allied disciplines','Nonacademic training'];
const shortStatus={'FY2026 federal evidence':'FY2026 federal evidence','Recipient-reported support':'Recipient-reported support','Award identified; current funds unverified':'Current funds unverified','Funding unresolved':'Funding unresolved','Historical award only':'Historical award only','Expired record; renewal unverified':'Renewal unverified','Not independently established':'Program funding not established'};
const filter={discipline:'All disciplines'};
const state={groups:[],mapGroups:[],map:null,layer:null};
const institutions=D.institutions, awards=D.awards, centers=D.centers;
const entries=[...Object.values(D.programs).map(r=>({resource:r,kind:'program'})),...Object.values(centers).map(r=>({resource:r,kind:'center'}))];
function element(tag, text, cls){
  const n=document.createElement(tag);
  if(text!==undefined&&text!==null)n.textContent=text;
  if(cls)n.className=cls;
  return n;
}
function external(text,url,cls,context){
  const a=element('a',text,cls);
  if(/^https:\/\//i.test(url)){a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',text.replace(' ↗','')+(context?' — '+context:'')+' (opens in new tab)')}
  return a;
}
function button(text,cls,handler){
  const b=element('button',text,cls); b.type='button'; b.addEventListener('click',handler);return b;
}
function affiliations(entry){return entry.kind==='center'?['ERC']:entry.resource.affiliations}
function disciplineMatches(entry){
  if(filter.discipline==='All disciplines')return true;
  return entry.kind==='center'?entry.resource.trainingAreas.some(a=>a.discipline===filter.discipline):entry.resource.discipline===filter.discipline;
}
function searchText(entry){
  const r=entry.resource, host=institutions[r.institutionId];
  const linked=(r.centerIds||[]).flatMap(id=>[centers[id].title,...centers[id].awardIds]);
  return [host.name,host.city,host.state,r.title,r.discipline,r.type,r.fundingEvidence,...affiliations(entry),...(r.awardIds||[]),...linked,...(r.notes||[]),...(r.trainingAreas||[]).flatMap(a=>[a.label,a.discipline])].join(' ').toLowerCase();
}
function filterEntries(){
  const q=$('search').value.toLowerCase().trim(), a=$('affiliation').value, v=$('view').value, archive=$('archived').checked;
  return entries.filter(entry=>{
    const r=entry.resource;
    if(!archive&&r.status!=='listed')return false;
    const aff=affiliations(entry);
    if(a==='other'&&aff.length!==0)return false;
    if(a!=='all'&&a!=='other'&&!aff.includes(a))return false;
    if(v==='center'&&entry.kind!=='center')return false;
    if(v==='program'&&entry.kind!=='program')return false;
    if(v==='residency'&&(entry.kind!=='program'||r.type!=='OEM residency'))return false;
    return disciplineMatches(entry)&&(!q||q.split(/\s+/).every(token=>searchText(entry).includes(token)));
  });
}
function grouped(list){
  const groups=new Map();
  list.forEach(e=>{
    const id=e.resource.institutionId;
    if(!groups.has(id))groups.set(id,{host:institutions[id],entries:[]});
    groups.get(id).entries.push(e);
  });
  return [...groups.values()].sort((a,b)=>a.host.name.localeCompare(b.host.name));
}
function badge(text,cls){return element('span',text,'badge '+(cls||''))}
function evidenceBadge(r){
  const cls=r.status==='closed'?'closed':r.fundingEvidence==='FY2026 federal evidence'?'good':r.fundingEvidence==='Not independently established'?'':'warn';
  return badge(shortStatus[r.fundingEvidence]||r.fundingEvidence,cls);
}
function awardEvidence(id,centerLevel=false){
  const a=awards[id], div=element('div',null,'award');
  if(!a)return div;
  div.append(element('p',(centerLevel?'Center award: ':'Award: ')+a.award_id+' — '+a.title),element('p',a.evidence));
  if(a.period_start||a.period_end)div.append(element('p','Recorded period: '+(a.period_start||'Not established')+' – '+(a.period_end||'Not established')));
  if(a.period_note)div.append(element('p',a.period_note));
  const links=element('p');links.append(external(a.source_type,a.source));
  if(a.supplemental_source){links.append(document.createTextNode(' · '),external('Period evidence',a.supplemental_source))}
  div.append(links);
  return div;
}
function evidenceDetails(entry){
  const r=entry.resource, details=element('details',null,'evidence'), inner=element('div',null,'evidence-inner');
  details.append(element('summary','Evidence, grant records & sources'));
  inner.append(element('p','Review date: '+r.reviewDate));
  if(entry.kind==='program'){
    inner.append(element('p','Program evidence: '+r.programEvidence),element('p','Recruitment: '+r.recruitment));
  }else{
    inner.append(element('p',r.areaEvidence),external('Center training area source',r.areaSource));
  }
  for(const note of r.notes||[])inner.append(element('p',note));
  const sourceList=element('ul');
  for(const source of r.sources||[]){const li=element('li');li.append(external(source.label,source.url));sourceList.append(li)}
  inner.append(sourceList);
  const seen=new Set();
  for(const id of r.awardIds||[]){seen.add(id);inner.append(awardEvidence(id))}
  if(entry.kind==='program')for(const centerId of r.centerIds||[]){
    const c=centers[centerId];
    inner.append(element('p','Associated ERC: '+c.title+'. The following is center-wide evidence, not proof of funding for this trainee.'));
    inner.append(external('ERC training area source',c.areaSource));
    for(const id of c.awardIds)if(!seen.has(id)){seen.add(id);inner.append(awardEvidence(id,true))}
  }
  if(seen.size===0)inner.append(element('p','No independently matched current grant record for this resource in the first-pass audit.'));
  details.append(inner);
  return details;
}
function resourceBlock(entry){
  const r=entry.resource, block=element('section',null,'resource'), headings=element('div',null,'resource-heading');
  const title=element('h4',r.title);
  headings.append(title);
  block.append(headings);
  const badges=element('div',null,'badges');
  if(entry.kind==='center')badges.append(badge('ERC center','erc-b'));
  else{
    if(r.type==='OEM residency')badges.append(badge('OEM residency','oem-b'));
    if(r.affiliations.includes('ERC'))badges.append(badge('ERC-linked','erc-b'));
    if(r.affiliations.includes('TPG'))badges.append(badge('TPG listed','tpg-b'));
  }
  if(r.status==='closed')badges.append(badge('Closed','closed'));
  if(r.status==='hold')badges.append(badge('Held for confirmation','warn'));
  badges.append(evidenceBadge(r));block.append(badges);
  if(entry.kind==='center'){
    const areaItems=r.trainingAreas.filter(a=>filter.discipline==='All disciplines'||a.discipline===filter.discipline);
    const list=element('ul',null,'training-list');
    areaItems.forEach(area=>{const li=element('li');li.append(external(area.label+' ↗',area.source));list.append(li)});
    if(list.children.length)block.append(element('p','Advertised training areas','detail-line'),list);
    if(r.id==='r29'||r.id==='r34')block.append(element('p','Training-area detail requires reconfirmation.','detail-line'));
    if(r.id==='r21')block.append(element('p','Selected areas corroborated; not exhaustive.','detail-line'));
  }else{
    block.append(element('p',r.status==='closed'?(r.recruitment||'Documented closure — not open for training.'):r.status==='hold'?'Current intake and grant renewal unconfirmed.':r.recruitment,'detail-line'));
  }
  const actions=element('div',null,'resource-actions');
  actions.append(external(entry.kind==='center'?'Explore center ↗':r.status==='closed'?'Closure notice ↗':'Program information ↗',entry.kind==='center'?r.areaSource:r.website,'primary-link',institutions[r.institutionId].name+' — '+r.title));
  if(entry.kind==='program'&&r.type==='OEM residency'&&r.status==='listed')actions.append(external('How to apply ↗','https://aoec.org/oem/how-to-apply/','primary-link',institutions[r.institutionId].name));
  block.append(actions,evidenceDetails(entry));
  return block;
}
function card(group){
  const host=group.host, card=element('article',null,'card'), head=element('div',null,'card-head'), name=element('div');
  card.id='host-'+host.id;card.tabIndex=-1;
  if(group.entries.every(e=>e.resource.status==='closed'))card.classList.add('closed-card');
  name.append(element('h3',host.name),element('p',host.city==='Multiple sites'?host.city+' · '+host.state:host.city+', '+host.state,'location'));
  head.append(name);
  if(state.map&&host.coordinates&&group.entries.some(e=>e.resource.status==='listed')){
    const action=button('Show on map ↗','pin-button',()=>showOnMap(host,action));
    action.setAttribute('aria-label','Show on map — '+host.name);
    head.append(action);
  }
  card.append(head);
  // Program cards precede center cards inside a shared institution.
  group.entries.forEach(r=>card.append(resourceBlock(r)));
  return card;
}
function pointKey(host){return host.coordinates.map(n=>n.toFixed(3)).join(',')}
function mapPointGroups(groups){
  const points=new Map();
  for(const group of groups){
    if(!group.host.coordinates)continue;
    const entries=group.entries.filter(e=>e.resource.status==='listed');
    if(!entries.length)continue;
    const key=pointKey(group.host);
    if(!points.has(key))points.set(key,{coords:group.host.coordinates,groups:[],entries:[]});
    points.get(key).groups.push(group);
    points.get(key).entries.push(...entries);
  }
  return [...points.values()];
}
function markerStyle(point){
  const aff=new Set(point.entries.flatMap(affiliations));
  const noAff=point.entries.some(e=>affiliations(e).length===0);
  if(point.groups.length>1||aff.size>1||(aff.size&&noAff))return ['multi','+'];
  if(aff.has('ERC'))return ['erc','E'];
  if(aff.has('TPG'))return ['tpg','T'];
  return ['other','R'];
}
function mapPopup(point){
  const popup=element('div');
  for(const group of point.groups){
    popup.append(element('h3',group.host.name),element('p',group.host.city+', '+group.host.state));
    const relevant=group.entries.filter(e=>e.resource.status==='listed');
    popup.append(element('p',relevant.map(e=>e.resource.title).join(' · ')));
    const detail=button('View directory details','outline',()=>highlight(group.host.id));
    detail.setAttribute('aria-label','View directory details — '+group.host.name);
    popup.append(detail);
  }
  return popup;
}
function highlight(id){
  const n=$('host-'+id);
  if(!n)return;
  document.querySelectorAll('.targeted').forEach(x=>x.classList.remove('targeted'));
  if(state.map)state.map.closePopup();
  n.classList.add('targeted');n.focus({preventScroll:true});n.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
// Group nearby plotted anchors in screen pixels at the current zoom.
function clusterPoints(points,zoom){
  const groups=[],radius=44;
  for(const point of points){
    const pixel=state.map.project(point.coords,zoom);
    let nearest=null,distance=radius;
    for(const group of groups){
      const d=Math.hypot(pixel.x-group.x,pixel.y-group.y);
      if(d<=distance){nearest=group;distance=d}
    }
    if(!nearest){groups.push({points:[point],x:pixel.x,y:pixel.y});continue}
    const n=nearest.points.length;
    nearest.x=(nearest.x*n+pixel.x)/(n+1);
    nearest.y=(nearest.y*n+pixel.y)/(n+1);
    nearest.points.push(point);
  }
  return groups.map(g=>({points:g.points,coords:state.map.unproject([g.x,g.y],zoom)}));
}
function clusterPopup(points){
  const popup=element('div');
  popup.append(element('h3',points.length+' nearby plotted locations'));
  for(const point of points)popup.append(mapPopup(point));
  return popup;
}
function popupOptions(){
  const size=state.map.getSize();
  return {minWidth:140,maxWidth:Math.max(140,Math.min(315,size.x-76)),maxHeight:Math.max(120,Math.min(260,size.y-100))};
}
function focusPopup(popup,trigger){
  const node=popup.getElement();
  if(!node)return;
  node.setAttribute('role','region');
  node.setAttribute('aria-label','Training location details');
  const first=node.querySelector('button');
  if(first)first.focus({preventScroll:true});
  const restore=()=>{if(trigger?.isConnected)trigger.focus();else $('map').focus({preventScroll:true})};
  node.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      e.preventDefault();e.stopPropagation();
      state.map.closePopup(popup);restore();
    }
  });
  // Keyboard activation of the popup close control returns to its trigger.
  const close=node.querySelector('.leaflet-popup-close-button');
  close?.addEventListener('click',()=>restore());
}
function accessibleMarker(marker,title,activate){
  marker.addTo(state.layer);
  const icon=marker.getElement();
  if(!icon)return;
  icon.setAttribute('role','button');
  icon.setAttribute('aria-label',title);
  icon.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();e.stopPropagation();
      activate(icon);
    }
  });
}
function renderMarkers(){
  if(!state.map||!state.layer)return;
  const restoreMapFocus=state.layer.getLayers().some(m=>m.getElement()===document.activeElement);
  state.layer.clearLayers();
  const zoom=state.map.getZoom();
  for(const cluster of clusterPoints(state.mapGroups,zoom)){
    if(cluster.points.length===1){
      const point=cluster.points[0],[cls,letter]=markerStyle(point);
      const icon=L.divIcon({className:'location-icon',html:'<span class="pin '+cls+'">'+letter+'</span>',iconSize:[32,32],iconAnchor:[16,16]});
      const title=point.groups.map(g=>g.host.name).join(' / ');
      const marker=L.marker(point.coords,{icon,title,alt:title,keyboard:true}).bindPopup(mapPopup(point),popupOptions());
      accessibleMarker(marker,title,trigger=>{marker.openPopup();focusPopup(marker.getPopup(),trigger)});
    }else{
      const count=cluster.points.length;
      const title=count+' nearby plotted locations; select to '+(zoom<state.map.getMaxZoom()?'zoom in':'view details');
      const icon=L.divIcon({className:'location-icon',html:'<span class="pin cluster-pin">'+count+'</span>',iconSize:[42,42],iconAnchor:[21,21]});
      const marker=L.marker(cluster.coords,{icon,title,alt:title,keyboard:true});
      if(zoom>=state.map.getMaxZoom()){
        marker.bindPopup(clusterPopup(cluster.points),popupOptions());
        accessibleMarker(marker,title,trigger=>{marker.openPopup();focusPopup(marker.getPopup(),trigger)});
      }else{
        const expand=()=>state.map.setView(cluster.coords,Math.min(state.map.getMaxZoom(),zoom+1.5),{animate:false});
        marker.on('click',expand);
        accessibleMarker(marker,title,()=>{expand();$('map').focus({preventScroll:true})});
      }
    }
  }
  if(restoreMapFocus)$('map').focus({preventScroll:true});
}
function showOnMap(host,trigger){
  if(!state.map)return;
  const point=state.mapGroups.find(p=>pointKey(p.groups[0].host)===pointKey(host));
  if(!point)return;
  $('map-section').scrollIntoView({block:'start'});
  state.map.setView(host.coordinates,Math.max(state.map.getZoom(),8),{animate:false});
  const group=point.groups.find(g=>g.host.id===host.id);
  const popup=L.popup(popupOptions()).setLatLng(host.coordinates)
    .setContent(mapPopup(group?{groups:[group]}:point)).openOn(state.map);
  focusPopup(popup,trigger);
}
function fitMap(){
  if(!state.map)return;
  if(state.mapGroups.length===0)state.map.setView([37,-96],4,{animate:false});
  else if(state.mapGroups.length===1)state.map.setView(state.mapGroups[0].coords,7,{animate:false});
  else state.map.fitBounds(L.latLngBounds(state.mapGroups.map(p=>p.coords)),{padding:[30,30],maxZoom:7,animate:false});
}
function updateMap(){
  state.mapGroups=mapPointGroups(state.groups);
  const plotted=new Set(state.mapGroups.flatMap(p=>p.groups.map(g=>g.host.id)));
  const unmapped=state.groups.length-plotted.size;
  $('map-count').textContent=state.mapGroups.length+' plotted approximate location'+(state.mapGroups.length===1?'':'s')+(unmapped?' · '+unmapped+' list-only or archived institution'+(unmapped===1?'':'s'):'');
  if(!state.map)return;
  state.map.closePopup();
  fitMap();
  renderMarkers();
}
function update(){
  const result=filterEntries();
  state.groups=grouped(result);
  $('cards').replaceChildren(...state.groups.map(card));
  const countPrograms=result.filter(e=>e.kind==='program').length,countCenters=result.length-countPrograms;
  $('summary').textContent=state.groups.length+' '+(state.groups.length===1?'institution':'institutions')+' / center group'+(state.groups.length===1?'':'s')+' · '+countPrograms+' training resource'+(countPrograms===1?'':'s')+' · '+countCenters+' ERC center'+(countCenters===1?'':'s');
  $('results-link').textContent=state.groups.length?'View '+state.groups.length+' '+(state.groups.length===1?'match':'matches')+' ↓':'View results ↓';
  $('empty').hidden=state.groups.length!==0;
  updateMap();
}
function initMap(){
  try{
    if(!window.L)throw new Error('Leaflet unavailable');
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    state.map=L.map('map',{zoomAnimation:!reducedMotion,fadeAnimation:!reducedMotion,markerZoomAnimation:!reducedMotion,scrollWheelZoom:false,zoomControl:true,minZoom:2,maxZoom:15,zoomSnap:0.25,zoomDelta:0.75}).setView([39,-96],4);
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:15,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'});
    tiles.on('tileerror',()=>{$('map-error').hidden=false});
    tiles.on('tileload',()=>{$('map-error').hidden=true});
    tiles.addTo(state.map);state.layer=L.layerGroup().addTo(state.map);
    state.map.on('zoomend',renderMarkers);
    state.map.on('resize',renderMarkers);
  }catch(error){
    state.map=null;$('map').classList.add('map-unavailable');$('map').textContent='The interactive map could not load. The complete directory is available below.';$('fit').disabled=true;
  }
}
function setDiscipline(d){
  filter.discipline=d;
  document.querySelectorAll('.discipline').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.discipline===d)));
}
allDisciplines.forEach(d=>{
  const b=button(d,'discipline',()=>{setDiscipline(d);update()});
  b.dataset.discipline=d;b.setAttribute('aria-pressed',String(d===filter.discipline));$('disciplines').append(b);
});
for(const id of ['affiliation','view','archived'])$(id).addEventListener('change',update);
$('search').addEventListener('input',update);
$('reset').addEventListener('click',()=>{$('search').value='';$('affiliation').value='all';$('view').value='all';$('archived').checked=false;setDiscipline('All disciplines');update()});
$('fit').addEventListener('click',fitMap);
$('results-link').addEventListener('click',e=>{e.preventDefault();$('directory-title').focus();$('directory-title').scrollIntoView({block:'start'});});
initMap();update();
