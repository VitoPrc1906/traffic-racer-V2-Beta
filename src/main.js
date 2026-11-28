import * as THREE from 'three';import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';import './style.css';
const $=id=>document.getElementById(id),db={get(k,d){try{return JSON.parse(localStorage.getItem('trv_'+k))??d}catch{return d}},set(k,v){localStorage.setItem('trv_'+k,JSON.stringify(v))}};
const cars=[
['HYPERCAR',0xe8edf4,0,1.55,'hypercar.glb'],
['TRACK DAY',0xd72d35,500,1.45,'track-day-coupe.glb'],
['MID ENGINE',0x238bd8,950,1.5,'mid-engine-sports-coupe.glb'],
['WIDEBODY',0x343b4a,1600,1.4,'widebody-drift-coupe.glb'],
['CLASSIC V8',0xc7fa35,2600,1.25,'classic-v8-fastback.glb'],
['ELECTRIC',0xffa52b,4200,1.35,'electric-sports-saloon.glb'],
['V12 GRAND',0xb8b8c8,5500,1.5,'v12-grand-coupe.glb'],
['TARGA',0x36a89b,6500,1.4,'targa-sports-car.glb'],
['RALLY',0xe8e0c5,7500,1.3,'rally-hatchback.glb'],
['SUPER SALOON',0x5c6e91,9000,1.45,'super-saloon.glb'],
['DRAG COUPE',0xc94b30,11000,1.6,'drag-coupe.glb'],
['POCKET ROCKET',0x8bce62,14000,1.25,'pocket-rocket-hatch.glb']
];
let credits=db.get('credits',0),owned=db.get('owned',[0]),chosen=db.get('chosen',0),best=db.get('best',0),score=0,velocity=0,nitro=100,steer=0,boost=false,playing=false,last=performance.now(),spawn=0,coinTimer=0,gyroBase=null,controlMode=db.get('controlMode','touch'),gyroListening=false;
$('coins').textContent=credits;$('wallet').textContent=credits;$('best').textContent=best;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8ca9bb);scene.fog=new THREE.Fog(0x8ca9bb,85,320);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,600);camera.position.set(0,6.8,15);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;$('game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd7e9f5,0x343b32,1.5));let sun=new THREE.DirectionalLight(0xffe7c7,2.4);sun.position.set(-15,25,10);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-25;sun.shadow.camera.right=25;sun.shadow.camera.top=35;sun.shadow.camera.bottom=-35;scene.add(sun);
const mat=(c,r=.65,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}),asphalt=mat(0x242a30,.98),white=mat(0xe5e7e6),soil=mat(0x465944),railmat=mat(0x9ca6ad,.35,.7),rubber=mat(0x0b0d10),glass=mat(0x132738,.16,.55);
function asphaltTexture(){let c=document.createElement('canvas');c.width=512;c.height=512;let x=c.getContext('2d');x.fillStyle='#343a40';x.fillRect(0,0,512,512);for(let i=0;i<18000;i++){let v=35+Math.random()*45;x.fillStyle=`rgba(${v},${v},${v},${Math.random()*.22})`;x.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}let t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,40);t.colorSpace=THREE.SRGBColorSpace;return t}
asphalt.map=asphaltTexture();asphalt.needsUpdate=true;
let ground=new THREE.Mesh(new THREE.PlaneGeometry(800,800),soil);ground.rotation.x=-Math.PI/2;ground.position.set(0,-.16,-300);scene.add(ground);
function curveX(z){
  return 0;
}

const roadGeometry=new THREE.BufferGeometry();
const roadVertices=[];
const roadIndices=[];

for(let z=-640;z<=20;z+=2){
  const x=curveX(z);
  roadVertices.push(x-8.5,0.015,z,x+8.5,0.015,z);
}

for(let i=0;i<330;i++){
  const a=i*2;
  roadIndices.push(a,a+2,a+1,a+1,a+2,a+3);
}

roadGeometry.setAttribute('position',new THREE.Float32BufferAttribute(roadVertices,3));
roadGeometry.setIndex(roadIndices);
roadGeometry.computeVertexNormals();

let road=new THREE.Mesh(roadGeometry,asphalt);
road.receiveShadow=true;
scene.add(road);
let trackEdges=[];
for(let z=-638;z<20;z+=4){
  const group=new THREE.Group();
  for(let side of [-1,1]){
    const edge=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,4),white);
    edge.position.set(side*8.6,.02,0);
    group.add(edge);
    const beam=new THREE.Mesh(new THREE.BoxGeometry(.16,.34,4),railmat);
    beam.position.set(side*8.85,.68,0);
    group.add(beam);
    for(let pz of [-1.5,1.5]){
      const post=new THREE.Mesh(new THREE.BoxGeometry(.13,.8,.15),railmat);
      post.position.set(side*8.85,.35,pz);
      group.add(post);
    }
  }
  group.position.set(curveX(z),0,z);
  scene.add(group);
  trackEdges.push(group);
}
let dashes=[];
for(let z=-640;z<25;z+=13)for(let offset of [-2.83,2.83]){
  let d=new THREE.Mesh(new THREE.BoxGeometry(.14,.025,5.5),white);
  d.position.set(curveX(z)+offset,.03,z);
  d.userData.offset=offset;
  scene.add(d);
  dashes.push(d);
}
// A more sculpted, low-poly-but-proportioned vehicle mesh with hood, fenders, windows, bumpers, mirrors and lights.
function makeCar(color=0xe8edf4,type='car'){let g=new THREE.Group(),truck=type==='truck',van=type==='van',w=truck?2.25:1.9,len=truck?6:van?4.2:3.8;
let body=new THREE.Mesh(new THREE.BoxGeometry(w,truck?1.35:van?1.3:.48,len),mat(color,.27,.48));body.position.y=truck?1.12:van?1:.68;g.add(body);
if(!truck){let hood=new THREE.Mesh(new THREE.BoxGeometry(w*.94,.17,len*.3),mat(color,.24,.5));hood.position.set(0,truck?1.8:1.02,-len*.32);g.add(hood);let cabin=new THREE.Mesh(new THREE.BoxGeometry(w*.76,truck?1.2:.68,len*.43),glass);cabin.position.set(0,truck?1.95:1.16,.08);g.add(cabin);let roof=new THREE.Mesh(new THREE.BoxGeometry(w*.7,.11,len*.3),mat(color,.23,.45));roof.position.set(0,truck?2.57:1.53,.08);g.add(roof);for(let side of [-1,1]){let mirror=new THREE.Mesh(new THREE.BoxGeometry(.22,.13,.3),mat(color));mirror.position.set(side*w*.55,1.18,-.35);g.add(mirror)}}else{let cab=new THREE.Mesh(new THREE.BoxGeometry(w*.95,1.45,1.5),glass);cab.position.set(0,1.55,-2.1);g.add(cab)}
let bumper=new THREE.Mesh(new THREE.BoxGeometry(w*1.03,.18,.16),mat(0x20252a,.45,.3));bumper.position.set(0,.46,-len/2-.04);g.add(bumper);
let wheelGeo=new THREE.CylinderGeometry(.39,.39,.24,20);wheelGeo.rotateZ(Math.PI/2);for(let side of [-1,1])for(let z of (truck?[-2.2,0,2.2]:[-1.15,1.15])){let tire=new THREE.Mesh(wheelGeo,rubber);tire.position.set(side*(w/2+.02),.42,z);tire.castShadow=true;g.add(tire);let hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.25,16),mat(0x8d969d,.25,.8));hub.rotation.z=Math.PI/2;hub.position.copy(tire.position);g.add(hub)}
let head=mat(0xfff2d2,.15),tail=mat(0xff1e1e,.18);for(let side of [-1,1]){let l=new THREE.Mesh(new THREE.BoxGeometry(.38,.13,.06),head);l.position.set(side*w*.31,.76,-len/2-.05);g.add(l);let t=new THREE.Mesh(new THREE.BoxGeometry(.35,.13,.06),tail);t.position.set(side*w*.31,.76,len/2+.05);g.add(t)}
g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
let playerLaneX=0;
let player=makeCar(cars[chosen][1]);
player.position.set(curveX(5)+playerLaneX,0,5);
scene.add(player);

const carLoader=new GLTFLoader();
const carModelCache=new Map();
let carLoadToken=0;

async function loadCarModel(index){
  if(!carModelCache.has(index)){
    const path=import.meta.env.BASE_URL+'models/cars/'+cars[index][4];
    carModelCache.set(index,carLoader.loadAsync(path).then(gltf=>{
      const model=gltf.scene;model.rotation.y=Math.PI;
      model.updateMatrixWorld(true);
      let bounds=new THREE.Box3().setFromObject(model);
      const size=bounds.getSize(new THREE.Vector3());
      const largest=Math.max(size.x,size.z);
      if(!largest || !Number.isFinite(largest)) throw new Error('Ungültige Modellgröße');
      model.scale.setScalar(4.4/largest);
      model.updateMatrixWorld(true);
      bounds.setFromObject(model);
      const center=bounds.getCenter(new THREE.Vector3());
      model.position.x-=center.x;
      model.position.y-=bounds.min.y;
      model.position.z-=center.z;
      model.updateMatrixWorld(true);
      model.traverse(o=>{
        if(o.isMesh){
          o.castShadow=true;
          o.receiveShadow=true;
          if(o.material){
            const materials=Array.isArray(o.material)?o.material:[o.material];
            materials.forEach(m=>{if(m)m.needsUpdate=true});
          }
        }
      });
      return model;
    }).catch(error=>{
      carModelCache.delete(index);
      throw error;
    }));
  }
  const source=await carModelCache.get(index);
  const clone=source.clone(true);
  clone.traverse(o=>{
    if(o.isMesh){
      o.castShadow=true;
      o.receiveShadow=true;
    }
  });
  return clone;
}

async function setPlayerCar(index){
  const token=++carLoadToken;
  try{
    const model=await loadCarModel(index);
    if(token!==carLoadToken)return;
    const replacement=new THREE.Group();
    replacement.add(model);
    replacement.position.set(curveX(5)+playerLaneX,0,5);
    replacement.rotation.copy(player.rotation);
    const oldPlayer=player;
    scene.add(replacement);
    player=replacement;
    scene.remove(oldPlayer);
    console.log('Fahrzeug geladen:',cars[index][0]);
  }catch(error){
    console.error('Fehler beim Laden des Fahrzeugs:',cars[index][4],error);
    if(token===carLoadToken)message('Auto konnte nicht geladen werden');
  }
}
setPlayerCar(chosen);
let roadProps=[];
const curbRed=mat(0xd52b32,.72);
const curbWhite=mat(0xf1f1e9,.72);

for(let z=-640;z<20;z+=5){
  const group=new THREE.Group();
  for(let side of [-1,1]){
    const block=new THREE.Mesh(
      new THREE.BoxGeometry(.42,.055,2.5),
      (Math.floor((z+640)/5)%2===0)?curbRed:curbWhite
    );
    block.position.set(side*8.05,.055,0);
    block.receiveShadow=true;
    group.add(block);
  }
  group.position.z=z;
  scene.add(group);
  roadProps.push(group);
}
function tree(x,z){let group=new THREE.Group(),trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.19,1.7,8),mat(0x60442e));trunk.position.y=.85;group.add(trunk);for(let i=0;i<3;i++){let cone=new THREE.Mesh(new THREE.ConeGeometry(1.05-i*.15,2.4,9),mat([0x234a36,0x2e5c40,0x376a49][i]));cone.position.y=2.1+i*.45;group.add(cone)}group.position.set(x,0,z);scene.add(group);roadProps.push(group)}
function lamp(x,z){let group=new THREE.Group(),pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,5,8),railmat);pole.position.y=2.5;group.add(pole);let arm=new THREE.Mesh(new THREE.BoxGeometry(1.5,.08,.08),railmat);arm.position.set(x<0?.7:-.7,4.8,0);group.add(arm);let light=new THREE.Mesh(new THREE.BoxGeometry(.55,.13,.3),mat(0xffedc1,.25));light.position.set(x<0?1.35:-1.35,4.75,0);group.add(light);group.position.set(x,0,z);scene.add(group);roadProps.push(group)}
for(let z=-620;z<15;z+=25){tree(-12-Math.random()*4,z);tree(12+Math.random()*4,z-12);if(z%50===0){lamp(-9,z);lamp(9,z-24)}}
let traffic=[],coins=[];function addTraffic(){let lane=[-4.8,0,4.8][Math.floor(Math.random()*3)],r=Math.random(),v=r>.88?makeCar(0xd7dce0,'truck'):r>.65?makeCar(0xe8e5dc,'van'):makeCar([0x9d2427,0x234c78,0xc8cbd0,0x252a30,0x9a864e][Math.floor(Math.random()*5)]);v.userData.lane=lane;v.position.set(curveX(-225)+lane,0,-225);v.userData.v=19+Math.random()*32;scene.add(v);traffic.push(v)}
function addCoin(){let c=new THREE.Mesh(new THREE.TorusGeometry(.43,.12,12,24),mat(0xffc943,.22,.75));c.rotation.y=Math.PI/2;c.userData.lane=[-4.8,0,4.8][Math.floor(Math.random()*3)];c.position.set(curveX(-220)+c.userData.lane,1.3,-220);scene.add(c);coins.push(c)}
function message(s){$('toast').textContent=s;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1300)}
function renderGarage(){$('cars').innerHTML='';cars.forEach((c,i)=>{let d=document.createElement('div');d.className='car'+(i===chosen?' active':'');d.innerHTML=`<div class="swatch" style="background:linear-gradient(130deg,#${c[1].toString(16)},#101723)"></div><b>${c[0]}</b><small>POWER × ${c[3].toFixed(2)}</small><button>${owned.includes(i)?(i===chosen?'SELECTED':'SELECT'):c[2]+' CREDITS'}</button>`;d.querySelector('button').onclick=()=>{if(owned.includes(i)){chosen=i;db.set('chosen',i);setPlayerCar(i);$('carname').textContent=c[0];renderGarage()}else if(credits>=c[2]){credits-=c[2];owned.push(i);db.set('credits',credits);db.set('owned',owned);$('coins').textContent=credits;$('wallet').textContent=credits;renderGarage()}else message('Nicht genug Credits')};$('cars').append(d)})}
$('garage').onclick=()=>{$('garageScreen').classList.remove('hidden');renderGarage()};$('closeGarage').onclick=()=>$('garageScreen').classList.add('hidden');
function start(){score=0;velocity=0;nitro=100;traffic.forEach(x=>scene.remove(x));traffic=[];coins.forEach(x=>scene.remove(x));coins=[];playing=true;$('menu').classList.add('hidden');$('garageScreen').classList.add('hidden')}
$('start').onclick=start;$('pause').onclick=()=>{if(playing){playing=false;$('menu').classList.remove('hidden')}else start()};
function steerSet(v){steer=v}for(let [id,n] of [['left',-1],['right',1]]){$(id).onpointerdown=e=>{e.preventDefault();steerSet(n)};$(id).onpointerup=()=>steerSet(0);$(id).onpointercancel=()=>steerSet(0)}$('boost').onpointerdown=()=>boost=true;$('boost').onpointerup=()=>boost=false;
addEventListener('keydown',e=>{if(['ArrowLeft','a','A'].includes(e.key))steerSet(-1);if(['ArrowRight','d','D'].includes(e.key))steerSet(1);if(e.key==='Shift')boost=true});addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight','a','A','d','D'].includes(e.key))steerSet(0);if(e.key==='Shift')boost=false});
$('settings').onclick=()=>{
  $('settingsScreen').classList.remove('hidden');
  $('menu').classList.add('hidden');
};
$('closeSettings').onclick=()=>{
  $('settingsScreen').classList.add('hidden');
  $('menu').classList.remove('hidden');
};

function updateControlSettings(){
  $('tiltMode').classList.toggle('active',controlMode==='tilt');
  $('touchMode').classList.toggle('active',controlMode==='touch');
  $('controlHint').textContent=controlMode==='tilt'
    ?'Neige dein Handy nach links oder rechts.'
    :'Benutze die Links- und Rechtstasten zum Lenken.';
}

function selectControl(mode){
  controlMode=mode;
  db.set('controlMode',mode);
  gyroBase=null;
  steer=0;
  updateControlSettings();
  if(mode==='tilt' && playing) gyro();
}

$('tiltMode').onclick=()=>selectControl('tilt');
$('touchMode').onclick=()=>selectControl('touch');
$('calibrate').onclick=()=>{
  gyroBase=null;
  message('Neigung wird neu kalibriert');
};
updateControlSettings();

function listen(){
  if(gyroListening)return;
  gyroListening=true;
  addEventListener('deviceorientation',e=>{
    if(controlMode!=='tilt')return;
    if(e.gamma!==null && e.gamma!==undefined){
      if(gyroBase===null)gyroBase=e.gamma;
      let g=(e.gamma-gyroBase)/22;
      steer=Math.abs(g)>.1?THREE.MathUtils.clamp(g,-1,1):0;
    }
  });
}

function gyro(){
  if(controlMode!=='tilt')return;
  try{
    if(typeof DeviceOrientationEvent!=='undefined' &&
       typeof DeviceOrientationEvent.requestPermission==='function'){
      DeviceOrientationEvent.requestPermission().then(p=>{
        if(p==='granted')listen();
        else message('Neigungszugriff nicht erlaubt');
      }).catch(()=>message('Neigungssteuerung nicht verfügbar'));
    }else listen();
  }catch{
    message('Neigungssteuerung nicht verfügbar');
  }
}
$('start').addEventListener('click',gyro);
function animate(t){requestAnimationFrame(animate);let dt=Math.min((t-last)/1000,.04);last=t;if(playing){let boostOn=boost&&nitro>0;velocity=THREE.MathUtils.lerp(velocity,boostOn?cars[chosen][3]*280:cars[chosen][3]*190,dt*1.3);if(boostOn)nitro=Math.max(0,nitro-27*dt);else nitro=Math.min(100,nitro+7*dt);playerLaneX=THREE.MathUtils.clamp(playerLaneX+steer*dt*9,-5.6,5.6);player.position.x=curveX(player.position.z)+playerLaneX;player.rotation.z=THREE.MathUtils.lerp(player.rotation.z,-steer*.09,dt*5);let move=velocity/3.6*dt;spawn+=dt;coinTimer+=dt;score+=move*.6;dashes.forEach(o=>{o.position.z+=move;if(o.position.z>18)o.position.z-=665;o.position.x=curveX(o.position.z)+o.userData.offset});roadProps.forEach(o=>{o.position.z+=move;if(o.position.z>28)o.position.z-=665});traffic.forEach((v,i)=>{v.position.z+=(velocity/3.6-v.userData.v/3.6)*dt*1.8;v.position.x=curveX(v.position.z)+v.userData.lane;if(v.position.z>18){scene.remove(v);traffic.splice(i,1);score+=30}});if(spawn>1.0){spawn=0;addTraffic()}if(coinTimer>2.6){coinTimer=0;addCoin()}coins.forEach((c,i)=>{c.position.z+=move;c.position.x=curveX(c.position.z)+c.userData.lane;c.rotation.z+=dt*2;if(Math.abs((c.position.x-curveX(c.position.z))-playerLaneX)<1.35&&Math.abs(c.position.z-player.position.z)<2){credits+=10;db.set('credits',credits);$('coins').textContent=credits;$('wallet').textContent=credits;scene.remove(c);coins.splice(i,1);message('+10 CREDITS')}else if(c.position.z>18){scene.remove(c);coins.splice(i,1)}});for(let v of traffic){if(Math.abs((v.position.x-curveX(v.position.z))-playerLaneX)<2.3&&Math.abs(v.position.z-player.position.z)<3.0){playing=false;best=Math.max(best,Math.floor(score));db.set('best',best);$('best').textContent=best;$('menu').classList.remove('hidden');$('menu').querySelector('h1').innerHTML='RACE<br><em>OVER.</em>';$('menu').querySelector('p').textContent='Score: '+Math.floor(score);$('start').textContent='NOCHMAL FAHREN';break}}$('score').textContent=Math.floor(score);$('speed').textContent=Math.floor(velocity);$('nitrobar').style.width=nitro+'%'}camera.position.x=THREE.MathUtils.lerp(camera.position.x,curveX(5)+playerLaneX*.25,dt*2.5);camera.lookAt(curveX(-8)+playerLaneX*.22,1,-8);renderer.render(scene,camera)}
requestAnimationFrame(animate);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))});$('carname').textContent=cars[chosen][0];