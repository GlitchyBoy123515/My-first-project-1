import * as THREE from 'three';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js';

const profiles = [
  {name:'Yuri Gagarin',year:'1961',mission:'Vostok 1',tag:'FIRST HUMAN IN SPACE',category:['pioneer'],detail:'The first human to travel into space and orbit Earth. His flight lasted 108 minutes and opened the era of crewed spaceflight.'},
  {name:'Alan B. Shepard',year:'1961 / 1971',mission:'Freedom 7 · Apollo 14',tag:'FIRST AMERICAN IN SPACE',category:['pioneer','moon'],detail:'Made the first US human spaceflight, a suborbital flight, then later commanded Apollo 14 and walked on the Moon.'},
  {name:'John Glenn',year:'1962 / 1998',mission:'Friendship 7 · STS-95',tag:'FIRST AMERICAN IN ORBIT',category:['pioneer','modern'],detail:'Became the first American to orbit Earth. Decades later he returned to space aboard the shuttle at age 77.'},
  {name:'Valentina Tereshkova',year:'1963',mission:'Vostok 6',tag:'FIRST WOMAN IN SPACE',category:['pioneer','women'],detail:'The first woman in space. She orbited Earth 48 times during a mission lasting almost three days.'},
  {name:'Alexei Leonov',year:'1965',mission:'Voskhod 2',tag:'FIRST SPACEWALK',category:['pioneer'],detail:'Performed the first spacewalk, leaving his spacecraft and floating outside it in a spacesuit.'},
  {name:'Edward H. White II',year:'1965',mission:'Gemini 4',tag:'FIRST AMERICAN SPACEWALK',category:['pioneer'],detail:'Became the first American to perform a spacewalk during the Gemini 4 mission.'},
  {name:'Neil Armstrong',year:'1969',mission:'Gemini 8 · Apollo 11',tag:'FIRST PERSON ON THE MOON',category:['moon'],detail:'Commanded Apollo 11 and became the first person to set foot on the Moon on 20 July 1969.'},
  {name:'Buzz Aldrin',year:'1969',mission:'Apollo 11',tag:'SECOND PERSON ON THE MOON',category:['moon'],detail:'Apollo 11 lunar module pilot and the second human to walk on the Moon. He also conducted experiments on the lunar surface.'},
  {name:'Michael Collins',year:'1969',mission:'Apollo 11',tag:'LUNAR ORBIT PILOT',category:['moon'],detail:'Piloted the Apollo 11 command module while Armstrong and Aldrin explored the lunar surface.'},
  {name:'Svetlana Savitskaya',year:'1982 / 1984',mission:'Soyuz T-7 · Soyuz T-12',tag:'FIRST WOMAN SPACEWALKER',category:['women','station'],detail:'The second woman in space and the first woman to perform a spacewalk, in 1984.'},
  {name:'Sally Ride',year:'1983',mission:'STS-7 · STS-41-G',tag:'FIRST AMERICAN WOMAN IN SPACE',category:['women'],detail:'Became the first American woman in space aboard Space Shuttle Challenger. She was also a physicist.'},
  {name:'Guion “Guy” Bluford',year:'1983',mission:'STS-8',tag:'FIRST AFRICAN AMERICAN IN SPACE',category:['pioneer'],detail:'Became the first African American in space and later flew four Space Shuttle missions.'},
  {name:'Rakesh Sharma',year:'1984',mission:'Soyuz T-11 · Salyut 7',tag:'FIRST INDIAN IN SPACE',category:['india','station'],detail:'An Indian Air Force pilot who became the first Indian citizen in space. He carried out scientific experiments during a joint Indo-Soviet mission.'},
  {name:'Mae Jemison',year:'1992',mission:'STS-47 / Spacelab-J',tag:'FIRST AFRICAN AMERICAN WOMAN IN SPACE',category:['women'],detail:'Physician and engineer who flew as a mission specialist and worked on life-science and materials-science experiments.'},
  {name:'Mamoru Mohri',year:'1992 / 2000',mission:'STS-47 · STS-99',tag:'JAPANESE PAYLOAD SPECIALIST',category:['station'],detail:'Japan’s first astronaut to fly aboard the Space Shuttle; participated in Spacelab-J research and later the Shuttle Radar Topography Mission.'},
  {name:'Kalpana Chawla',year:'1997 / 2003',mission:'STS-87 · STS-107',tag:'FIRST WOMAN OF INDIAN ORIGIN IN SPACE',category:['india','women'],detail:'Born in Karnal, India, she became an aerospace engineer and NASA astronaut. She flew two Space Shuttle missions and contributed to microgravity research.'},
  {name:'Peggy Whitson',year:'2002–2017',mission:'ISS Expeditions · Axiom 2',tag:'BIOCHEMIST & SPACE STATION COMMANDER',category:['women','station','modern'],detail:'A biochemist who led multiple long-duration space missions and became the first woman to command the International Space Station.'},
  {name:'Sunita Williams',year:'2006–2024',mission:'ISS Expeditions · Starliner test',tag:'NASA ASTRONAUT & ISS COMMANDER',category:['women','station','india','modern'],detail:'An American astronaut of Indian heritage who served on long-duration ISS missions, commanded the station and carried out multiple spacewalks.'},
  {name:'Chris Hadfield',year:'1995–2013',mission:'Shuttle · ISS Expedition 35',tag:'CANADIAN ASTRONAUT',category:['station'],detail:'A Canadian astronaut, spacewalker and commander of the ISS who helped explain life in orbit to people on Earth.'},
  {name:'Sergei Krikalev',year:'1988–2005',mission:'Mir · Space Shuttle · ISS',tag:'LONG-DURATION SPACEFLIGHT PIONEER',category:['station'],detail:'A Russian cosmonaut who flew on Mir and the ISS and helped build the foundations of long-duration international missions.'},
  {name:'William Shepherd',year:'1988–2001',mission:'ISS Expedition 1',tag:'FIRST ISS COMMANDER',category:['station'],detail:'Commanded Expedition 1, the first crew to live aboard the International Space Station in November 2000.'},
  {name:'Yuri Gidzenko',year:'1995–2001',mission:'Mir · ISS Expedition 1',tag:'FIRST ISS EXPEDITION CREW',category:['station'],detail:'Russian cosmonaut who served as Soyuz commander for the first resident ISS crew, alongside William Shepherd and Sergei Krikalev.'},
  {name:'Scott Kelly',year:'1999–2016',mission:'Shuttle · ISS year-long mission',tag:'ONE-YEAR MISSION PARTICIPANT',category:['station','modern'],detail:'Spent almost a year continuously aboard the ISS. His mission enabled a twin study comparing him with his Earth-based identical twin, Mark Kelly.'},
  {name:'Mark Kelly',year:'2001–2011',mission:'Space Shuttle missions',tag:'ASTRONAUT & TWIN-STUDY PARTICIPANT',category:['modern'],detail:'NASA astronaut and former shuttle commander. His twin brother Scott’s year in space created a unique research comparison.'},
  {name:'Christina Koch',year:'2019–2026',mission:'ISS Expedition 59–61 · Artemis II',tag:'ARTEMIS II MISSION SPECIALIST',category:['women','station','modern'],detail:'Participated in the first all-woman spacewalks with Jessica Meir and later flew around the Moon on Artemis II.'},
  {name:'Jessica Meir',year:'2019–2020',mission:'ISS Expedition 61–62',tag:'FIRST ALL-WOMAN SPACEWALK',category:['women','station'],detail:'Biologist and NASA astronaut who, with Christina Koch, completed the first all-woman spacewalk in October 2019.'},
  {name:'Thomas Pesquet',year:'2016–2021',mission:'Proxima · Alpha',tag:'EUROPEAN SPACE AGENCY ASTRONAUT',category:['station','modern'],detail:'French ESA astronaut who performed scientific experiments and spacewalks during two ISS missions.'},
  {name:'Anousheh Ansari',year:'2006',mission:'Soyuz TMA-9',tag:'PRIVATE SPACEFLIGHT PIONEER',category:['women','private'],detail:'Engineer and entrepreneur who became the first Iranian woman in space and the first self-funded woman to visit the ISS.'},
  {name:'Dennis Tito',year:'2001',mission:'Soyuz TM-32',tag:'FIRST SPACE TOURIST',category:['private'],detail:'American engineer and entrepreneur widely recognised as the first self-funded space tourist to visit the ISS.'},
  {name:'Victor Glover',year:'2020–2026',mission:'Crew-1 · Artemis II',tag:'ARTEMIS II PILOT',category:['modern','station'],detail:'NASA pilot and astronaut who served aboard the ISS and later piloted the Artemis II crewed lunar flyby.'},
  {name:'Reid Wiseman',year:'2014 · 2026',mission:'ISS Expedition 41 · Artemis II',tag:'ARTEMIS II COMMANDER',category:['modern','station'],detail:'NASA astronaut who commanded Artemis II, leading the crew on a crewed journey around the Moon and back.'},
  {name:'Jeremy Hansen',year:'2026',mission:'Artemis II',tag:'FIRST CANADIAN ON A LUNAR MISSION',category:['modern'],detail:'Canadian Space Agency astronaut who flew on Artemis II, becoming the first Canadian to travel around the Moon.'},
  {name:'Marcos Pontes',year:'2006',mission:'Soyuz TMA-8 · ISS',tag:'FIRST BRAZILIAN IN SPACE',category:['station'],detail:'Brazilian Air Force pilot and astronaut who flew to the ISS as part of the Centenary Mission.'}
];

const peopleGrid = document.querySelector('#peopleGrid');
const peopleSearch = document.querySelector('#peopleSearch');
const peopleFilter = document.querySelector('#peopleFilter');
function renderPeople(){
  if(!peopleGrid) return;
  const q=(peopleSearch?.value||'').trim().toLowerCase();
  const f=peopleFilter?.value||'all';
  const filtered=profiles.filter(p=>(f==='all'||p.category.includes(f)) && (!q||`${p.name} ${p.mission} ${p.tag} ${p.detail}`.toLowerCase().includes(q)));
  peopleGrid.innerHTML=filtered.map(p=>`<article class="person-card"><div class="person-top"><span class="person-initial">${p.name.split(' ').filter(Boolean).slice(0,2).map(x=>x[0]).join('').replace(/[“”]/g,'')}</span><span class="person-tag">${p.tag}</span></div><h3>${p.name}</h3><div class="person-mission">${p.year} · ${p.mission}</div><p>${p.detail}</p></article>`).join('');
  document.querySelector('#peopleCount').textContent=`SHOWING ${filtered.length} OF ${profiles.length} PROFILE CARDS · SELECTED SPACE TRAVELLERS`; 
}
peopleSearch?.addEventListener('input',renderPeople);
peopleFilter?.addEventListener('change',renderPeople);
renderPeople();

const slider=document.querySelector('#distanceSlider');
function updateClock(){
  if(!slider) return;
  const r=Number(slider.value);
  const rate=Math.sqrt(Math.max(0,1-1/r));
  document.querySelector('#distanceValue').textContent=`${r.toFixed(2)} × radius`;
  document.querySelector('#nearClock').textContent=`${rate.toFixed(2)} s`;
  document.querySelector('#clockMeter').style.width=`${rate*100}%`;
  document.querySelector('#clockExplanation').textContent=`At ${r.toFixed(2)} times the Schwarzschild radius, a stationary clock ticks at about ${(rate*100).toFixed(0)}% of the far-away clock's rate.`;
}
slider?.addEventListener('input',updateClock); updateClock();

// ---- Three.js interactive models ----
const viewer=document.querySelector('#spaceViewer');
const fallback=document.querySelector('#webglFallback');
let renderer,scene,camera,controls,content,activeModel='blackhole',paused=false,animationId=0,solarObjects=[];
const clock=new THREE.Clock();
const modelInfo={
  blackhole:{mode:'LIVE MODEL / BLACK HOLE',title:'A black hole',description:'A dark event horizon surrounded by a hot, glowing accretion disk.'},
  solar:{mode:'LIVE MODEL / SOLAR SYSTEM',title:'Our solar neighbourhood',description:'The Sun, planets and orbital paths—distances and sizes are compressed for visibility.'},
  iss:{mode:'LIVE MODEL / SPACE STATION',title:'An orbital laboratory',description:'A simplified International Space Station model with modules, truss and solar arrays.'}
};
function makeStars(){
  const count=1600,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){
    const radius=35+Math.random()*85,theta=Math.random()*Math.PI*2,phi=Math.acos(2*Math.random()-1);
    positions[i*3]=radius*Math.sin(phi)*Math.cos(theta);
    positions[i*3+1]=radius*Math.cos(phi);
    positions[i*3+2]=radius*Math.sin(phi)*Math.sin(theta);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  const mat=new THREE.PointsMaterial({color:0xcbd8ff,size:.13,transparent:true,opacity:.85,sizeAttenuation:true});
  return new THREE.Points(geo,mat);
}
function makeMaterial(color,emissive=0x000000,roughness=.7){return new THREE.MeshStandardMaterial({color,emissive,emissiveIntensity:emissive?1.1:0,roughness,metalness:.15});}
function addLight(){scene.add(new THREE.AmbientLight(0x9ba9d9,1.5));const key=new THREE.PointLight(0x8bcfff,120,100);key.position.set(8,7,9);scene.add(key);const warm=new THREE.PointLight(0xff9f75,50,60);warm.position.set(-7,-3,-6);scene.add(warm);}
function clearContent(){
  while(content.children.length){const child=content.children[0];content.remove(child);child.traverse?.(obj=>{if(obj.geometry)obj.geometry.dispose();if(obj.material){if(Array.isArray(obj.material))obj.material.forEach(m=>m.dispose());else obj.material.dispose();}});}
  solarObjects=[];
}
function addBlackHole(){
  const hole=new THREE.Group();
  const core=new THREE.Mesh(new THREE.SphereGeometry(1.55,64,64),new THREE.MeshBasicMaterial({color:0x010108}));hole.add(core);
  const innerRing=new THREE.Mesh(new THREE.TorusGeometry(1.76,.045,12,160),new THREE.MeshBasicMaterial({color:0xffdfb5}));innerRing.rotation.x=.12;hole.add(innerRing);
  const diskMat=new THREE.MeshStandardMaterial({color:0xff8c57,emissive:0xff4d2e,emissiveIntensity:1.5,roughness:.3,metalness:.1,side:THREE.DoubleSide});
  const disk=new THREE.Mesh(new THREE.TorusGeometry(2.38,.31,18,180),diskMat);disk.rotation.x=.16;hole.add(disk);
  const outerDisk=new THREE.Mesh(new THREE.TorusGeometry(2.85,.12,10,180),new THREE.MeshStandardMaterial({color:0xffd69a,emissive:0xd64c6a,emissiveIntensity:1.4,roughness:.45,side:THREE.DoubleSide}));outerDisk.rotation.x=.16;hole.add(outerDisk);
  const glow=new THREE.Mesh(new THREE.TorusGeometry(3.14,.018,8,180),new THREE.MeshBasicMaterial({color:0x879dff,transparent:true,opacity:.7}));glow.rotation.x=.16;hole.add(glow);
  const jetMat=new THREE.MeshBasicMaterial({color:0x8acbff,transparent:true,opacity:.22,side:THREE.DoubleSide});
  const jet1=new THREE.Mesh(new THREE.ConeGeometry(.33,3.1,32,1,true),jetMat);jet1.position.y=2.8;hole.add(jet1);
  const jet2=new THREE.Mesh(new THREE.ConeGeometry(.33,3.1,32,1,true),jetMat);jet2.position.y=-2.8;jet2.rotation.z=Math.PI;hole.add(jet2);
  const dust=new THREE.Group();
  for(let i=0;i<170;i++){const a=Math.random()*Math.PI*2,r=2.0+Math.random()*1.05;const s=new THREE.Mesh(new THREE.SphereGeometry(.018+Math.random()*.025,6,6),new THREE.MeshBasicMaterial({color:Math.random()>.5?0xffb77e:0x9ca9ff,transparent:true,opacity:.65}));s.position.set(Math.cos(a)*r,(Math.random()-.5)*.24,Math.sin(a)*r);dust.add(s);}
  hole.add(dust);hole.userData={disk,outerDisk,dust};content.add(hole);content.userData.spin=hole;
}
function makeOrbit(radius){const pts=[];for(let i=0;i<=180;i++){const a=i/180*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*radius,0,Math.sin(a)*radius));}const geo=new THREE.BufferGeometry().setFromPoints(pts);return new THREE.LineLoop(geo,new THREE.LineBasicMaterial({color:0x53638f,transparent:true,opacity:.43}));}
function addSolar(){
  const system=new THREE.Group();content.add(system);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(1.25,48,48),new THREE.MeshStandardMaterial({color:0xffd27e,emissive:0xff9b38,emissiveIntensity:2.2,roughness:.4}));system.add(sun);
  const sunGlow=new THREE.Mesh(new THREE.SphereGeometry(1.48,32,32),new THREE.MeshBasicMaterial({color:0xffa34f,transparent:true,opacity:.09,side:THREE.BackSide}));system.add(sunGlow);
  const specs=[['Mercury',2.0,.12,0x9a9ca6,.8],['Venus',2.8,.2,0xd9b27d,.55],['Earth',3.85,.22,0x4b9fe8,.42],['Mars',4.9,.17,0xc56f58,.34],['Jupiter',6.6,.53,0xd6b58e,.2],['Saturn',8.25,.43,0xd7c28d,.16]];
  for(let i=0;i<specs.length;i++){
    const [name,dist,size,color,speed]=specs[i];system.add(makeOrbit(dist));
    const group=new THREE.Group();group.position.x=dist;const planet=new THREE.Mesh(new THREE.SphereGeometry(size,36,36),makeMaterial(color));group.add(planet);
    if(name==='Earth'){
      const cloud=new THREE.Mesh(new THREE.SphereGeometry(size*1.025,32,32),new THREE.MeshBasicMaterial({color:0xc7efff,transparent:true,opacity:.16,wireframe:true}));cloud.position.set(0,0,0);group.add(cloud);
      const moonPath=new THREE.Group();const moon=new THREE.Mesh(new THREE.SphereGeometry(.065,20,20),makeMaterial(0xc5c7cf));moon.position.x=.52;moonPath.add(moon);group.add(moonPath);solarObjects.push({type:'moon',mesh:moonPath,speed:1.8});
    }
    if(name==='Saturn'){const ring=new THREE.Mesh(new THREE.RingGeometry(size*1.3,size*2.0,64),new THREE.MeshBasicMaterial({color:0xd9c59a,side:THREE.DoubleSide,transparent:true,opacity:.7}));ring.position.x=0;ring.rotation.x=Math.PI/2.5;group.add(ring);}
    system.add(group);solarObjects.push({type:'planet',mesh:group,speed:speed,dist,name});
  }
  const light=new THREE.PointLight(0xffc27d,95,35);light.position.set(0,0,0);system.add(light);content.userData.spin=system;
}
function makePanel(group,x,y,z,rotation=0){
  const panel=new THREE.Mesh(new THREE.BoxGeometry(1.8,.055,1.18),new THREE.MeshStandardMaterial({color:0x244c82,metalness:.55,roughness:.35,emissive:0x10254b,emissiveIntensity:.35}));panel.position.set(x,y,z);panel.rotation.x=rotation;group.add(panel);
  const frame=new THREE.EdgesGeometry(panel.geometry);group.add(new THREE.LineSegments(frame,new THREE.LineBasicMaterial({color:0x86b6ed,transparent:true,opacity:.65})));
  for(let i=0;i<7;i++){const line=new THREE.Mesh(new THREE.BoxGeometry(.012,.065,1.17),new THREE.MeshBasicMaterial({color:0x8cb9ed}));line.position.set(x-.78+i*.26,y+.01,z);group.add(line);}
  const cross=new THREE.Mesh(new THREE.BoxGeometry(1.8,.065,.012),new THREE.MeshBasicMaterial({color:0x8cb9ed}));cross.position.set(x,y+.01,z);group.add(cross);
}
function addISS(){
  const station=new THREE.Group();content.add(station);
  const white=makeMaterial(0xd5dce9,0x18243c,.48),gold=makeMaterial(0xb88b4f,0x38230d,.55),dark=makeMaterial(0x53627f,0,.5);
  const truss=new THREE.Mesh(new THREE.BoxGeometry(8,.16,.16),gold);station.add(truss);
  const main=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,2.7,32),white);main.rotation.z=Math.PI/2;station.add(main);
  for(let i=-1;i<=1;i++){const module=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,1.15,24),white);module.rotation.z=Math.PI/2;module.position.x=i*1.35;station.add(module);}
  const node=new THREE.Mesh(new THREE.SphereGeometry(.48,24,24),white);node.position.x=.05;station.add(node);
  const lab=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,1.4,24),gold);lab.rotation.x=Math.PI/2;lab.position.z=.85;station.add(lab);
  const cupola=new THREE.Mesh(new THREE.SphereGeometry(.34,24,24,0,Math.PI*2,0,Math.PI/2),white);cupola.position.z=1.52;station.add(cupola);
  makePanel(station,-3.2,.08,0);makePanel(station,-3.2,-.08,1.35);makePanel(station,3.2,.08,0);makePanel(station,3.2,-.08,-1.35);
  for(const x of [-2.1,2.1]){const mast=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,2.8,12),dark);mast.rotation.z=Math.PI/2;mast.position.set(x,0,0);station.add(mast);}
  const antenna=new THREE.Mesh(new THREE.SphereGeometry(.18,20,20),makeMaterial(0xf0f1e8));antenna.position.set(-1.6,.42,.5);station.add(antenna);
  const lamp=new THREE.PointLight(0x9dc9ff,18,20);lamp.position.set(2,3,5);station.add(lamp);station.rotation.set(.4,.1,.2);content.userData.spin=station;
}
function buildModel(which){
  activeModel=which;clearContent();
  if(which==='blackhole')addBlackHole();else if(which==='solar')addSolar();else addISS();
  const info=modelInfo[which];document.querySelector('#viewerMode').textContent=info.mode;document.querySelector('#modelTitle').textContent=info.title;document.querySelector('#modelDescription').textContent=info.description;
  document.querySelectorAll('.model-tab').forEach(b=>b.classList.toggle('active',b.dataset.model===which));
  if(controls){camera.position.set(which==='iss'?8:0,which==='iss'?5:5,which==='solar'?13:which==='iss'?9:9);controls.target.set(0,0,0);controls.update();}
}
function animate(){
  animationId=requestAnimationFrame(animate);const delta=Math.min(clock.getDelta(),.05);if(!renderer||!scene||!camera)return;
  if(!paused){
    const spin=content?.userData?.spin;
    if(spin){if(activeModel==='blackhole'){spin.userData.disk.rotation.z+=delta*.16;spin.userData.outerDisk.rotation.z-=delta*.11;spin.userData.dust.rotation.y+=delta*.16;}else if(activeModel==='solar'){for(const item of solarObjects){item.mesh.rotation.y+=delta*.5;if(item.type==='planet')item.mesh.position.set(Math.cos(clock.elapsedTime*item.speed)*item.dist,0,Math.sin(clock.elapsedTime*item.speed)*item.dist);}}else{spin.rotation.y+=delta*.18;spin.rotation.z+=delta*.05;}}
  }
  controls?.update();renderer.render(scene,camera);
}
function init3D(){
  if(!viewer)return;
  try{
    scene=new THREE.Scene();scene.background=new THREE.Color(0x090e20);
    camera=new THREE.PerspectiveCamera(45,viewer.clientWidth/viewer.clientHeight,.1,250);camera.position.set(0,5,9);
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.setSize(viewer.clientWidth,viewer.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;viewer.appendChild(renderer.domElement);
    controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=4;controls.maxDistance=20;controls.enablePan=false;
    scene.add(makeStars());content=new THREE.Group();scene.add(content);addLight();buildModel('blackhole');
    const resize=new ResizeObserver(()=>{if(!renderer)return;const w=viewer.clientWidth,h=viewer.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});resize.observe(viewer);
    animate();
  }catch(err){
  console.error('3D viewer error:', err);
    document.getElementById('fallback').textContent = '3D ERROR: ' + err.message;
  fallback.textContent = '3D ERROR: ' + err.message;
  fallback.hidden = false;
  }
  }
document.querySelectorAll('.model-tab')

document.querySelectorAll('.model-tab').forEach(btn=>btn.addEventListener('click',()=>buildModel(btn.dataset.model)));
document.querySelector('#pauseModel')?.addEventListener('click',e=>{paused=!paused;e.currentTarget.innerHTML=paused?'▶ <span>Resume</span>':'Ⅱ <span>Pause</span>';e.currentTarget.setAttribute('aria-label',paused?'Resume animation':'Pause animation');});
document.querySelector('#resetModel')?.addEventListener('click',()=>{if(!camera||!controls)return;camera.position.set(activeModel==='iss'?8:0,activeModel==='iss'?5:5,activeModel==='solar'?13:activeModel==='iss'?9:9);controls.target.set(0,0,0);controls.update();});
init3D();
