import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function salaAroeira() {
  const estrutura = new T.Group(), marcenaria = new T.Group(), moveis = new T.Group();
  const mats = new Map<string,T.MeshStandardMaterial>();
  function material(cor:string) {
    if (!mats.has(cor)) mats.set(cor,new T.MeshStandardMaterial({color:cor,roughness:.84}));
    return mats.get(cor)!;
  }
  // Tramas repetíveis: o carvalho, o tapete e o bouclé recebem padrões distintos.
  function superficie(cor:string,tipo:"fibra"|"madeira"|"pedra") {
    const tela=document.createElement("canvas");tela.width=tela.height=128;
    const ctx=tela.getContext("2d")!;ctx.fillStyle="#faf8f5";ctx.fillRect(0,0,128,128);
    let seed=43;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    for(let i=0;i<1800;i++){
      const x=rnd()*128,y=rnd()*128;
      ctx.fillStyle="rgba(80,63,45,"+(.04+rnd()*.16)+")";
      ctx.fillRect(x,y,tipo==="madeira"?8+rnd()*36:1+rnd()*2,tipo==="pedra"?.7:.9+rnd());
    }
    if(tipo==="fibra"){ctx.fillStyle="rgba(120,103,85,.13)";for(let i=0;i<128;i+=4){ctx.fillRect(i,0,1,128);ctx.fillRect(0,i,128,1);}}
    const tex=new T.CanvasTexture(tela);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,3);
    material(cor).map=tex;
  }
  superficie("#c4af8d","fibra");superficie("#ede3cb","fibra");superficie("#41413b","fibra");superficie("#af8357","madeira");superficie("#e2d2b7","pedra");
  function peca(g:T.Object3D, geo:T.BufferGeometry, cor:string, x:number,y:number,z:number) {
    const m=new T.Mesh(geo,material(cor)); m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;
  }
  function caixa(g:T.Object3D, x:number,y:number,z:number,w:number,h:number,d:number,cor:string,r=0) {
    return peca(g,r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d),cor,x,y,z);
  }
  function redondo(g:T.Object3D,x:number,y:number,z:number,rx:number,ry:number,rz:number,cor:string) {
    const m=peca(g,new T.SphereGeometry(1,28,18),cor,x,y,z);m.scale.set(rx,ry,rz);return m;
  }
  function cilindro(g:T.Object3D,x:number,y:number,z:number,rt:number,rb:number,h:number,cor:string) {
    return peca(g,new T.CylinderGeometry(rt,rb,h,40),cor,x,y,z);
  }
  function haste(g:T.Object3D,a:T.Vector3,b:T.Vector3,r:number,cor:string) {
    const meio=a.clone().lerp(b,.5);const m=cilindro(g,meio.x,meio.y,meio.z,r,r,a.distanceTo(b),cor);
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());
  }
  const madeira="#af8357",creme="#ede3cb",cinza="#41413b",barro="#aa6449";
  caixa(estrutura,0,-.13,0,6.4,.26,5.4,"#99744f",.035);
  for(let i=0;i<22;i++) caixa(estrutura,-3.05+i*.29,.008,0,.284,.025,5.35,["#c39d76","#c6a27c","#ba936d","#cfaa83"][i%4]);
  // Parede do fundo com vão em arco de verdade, visível também pelo avesso.
  const perfil=new T.Shape();perfil.moveTo(-3.2,0);perfil.lineTo(-1.42,0);perfil.lineTo(-1.42,1.73);
  perfil.bezierCurveTo(-1.42,2.62,.06,2.62,.06,1.73);perfil.lineTo(.06,0);perfil.lineTo(3.2,0);
  perfil.lineTo(3.2,2.85);perfil.lineTo(-3.2,2.85);perfil.closePath();
  peca(estrutura,new T.ExtrudeGeometry(perfil,{depth:.2,bevelEnabled:false,curveSegments:28}),"#e4d5bd",0,0,-2.7);
  caixa(estrutura,-.68,1.2,-2.99,1.6,2.4,.08,"#945a40");
  caixa(estrutura,-.68,1.37,-2.93,.69,1.03,.055,"#dac5a3");
  caixa(estrutura,-.68,1.37,-2.89,.53,.84,.035,"#b8c4b7");
  caixa(estrutura,-.68,1.37,-2.86,.035,.84,.02,creme);
  caixa(estrutura,-.68,1.37,-2.86,.53,.035,.02,creme);
  // Janela em três módulos e banco corrido na lateral direita.
  caixa(estrutura,3.12,.34,0,.15,.68,5.36,creme);
  for(const z of [-2.55,-.88,.88,2.55]) caixa(estrutura,3.12,1.68,z,.13,2.05,.075,creme);
  for(const y of [.77,1.44,2.03,2.69]) caixa(estrutura,3.12,y,0,.10,.055,5.18,creme);
  for(const z of [-1.7,0,1.7]) caixa(estrutura,3.12,1.72,z,.07,1.88,.035,creme);
  // Cortinas recolhidas deixam o vão e o banco visíveis.
  for(const ponta of [-2.42,2.08])for(let i=0;i<6;i++){
    const dobra=redondo(estrutura,3.01-.03*Math.cos(i),1.76,ponta+i*.055,.045,.94,.057,i%2?"#e5dac8":"#d9cdb9");
    dobra.rotation.x=.015*Math.sin(i);
  }
  caixa(estrutura,1.06,1.03,-2.56,.8,2.06,.10,"#baaa90");
  caixa(estrutura,1.06,1.01,-2.48,.69,1.94,.06,"#deceb6");
  caixa(estrutura,1.06,1.56,-2.44,.42,.47,.025,"#aebbae");
  caixa(estrutura,1.06,1.56,-2.42,.03,.47,.02,creme);
  redondo(estrutura,1.29,.90,-2.42,.035,.035,.035,"#8f784c");
  caixa(marcenaria,2.78,.26,0,.82,.49,4.95,creme,.025);
  caixa(marcenaria,2.76,.56,0,.87,.17,4.98,barro,.07);
  for(const [z,c] of [[-1.75,barro],[-1.15,creme],[1.26,barro],[1.86,cinza]] as const) {
    const alm=caixa(marcenaria,2.98,.88,z,.21,.63,.59,c,.09);alm.rotation.z=-.16;
  }
  caixa(marcenaria,-3.11,1.3,.02,.12,2.6,5.17,"#896747");
  for(const z of [-2.48,-1.24,0,1.24,2.48]) caixa(marcenaria,-2.94,1.34,z,.46,2.68,.055,madeira);
  for(let nivel=0;nivel<5;nivel++) {
    const y=.13+nivel*.59;
    caixa(marcenaria,-2.92,y,0,.49,.055,5.04,madeira);
    for(let nicho=0;nicho<4;nicho++){
      const z=-2.30+nicho*1.24;
      if((nivel+nicho)%3===0){redondo(marcenaria,-2.87,y+.14,z+.35,.125,.14,.14,"#d8c9ab");continue;}
      for(let j=0;j<4;j++){const h=.19+.045*((j+nivel)%4);caixa(marcenaria,-2.85,y+h/2+.03,z+j*.085,.24,h,.073,["#746e5c","#aa765a","#dbcfb3","#77795e"][j]);}
    }
  }
  caixa(moveis,-.05,.045,.6,4.03,.055,3.32,"#c4af8d",.02);
  // Concha contínua estofada: a curva do encosto acompanha o assento.
  function concha(g:T.Group,rx:number,rz:number,h:number,cor:string) {
    const pontos:number[]=[], idx:number[]=[];const n=54,l=16;
    for(let i=0;i<=n;i++){
      const t=-.23+(Math.PI+.46)*i/n,extremo=Math.pow(Math.sin(Math.PI*i/n),.6);
      for(let j=0;j<=l;j++){
        const a=j/l*2*Math.PI,rr=.135*Math.cos(a);
        pontos.push((rx+rr)*Math.cos(t),h*(.62+.38*extremo)+(.19+.09*extremo)*Math.sin(a),-(rz+rr)*Math.sin(t));
        if(i<n&&j<l){const k=i*(l+1)+j;idx.push(k,k+1,k+l+1,k+1,k+l+2,k+l+1);}
      }
    }
    const geom=new T.BufferGeometry();geom.setAttribute("position",new T.Float32BufferAttribute(pontos,3));geom.setIndex(idx);const uv=[];for(let i=0;i<=n;i++)for(let j=0;j<=l;j++)uv.push(i/n,j/l);geom.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geom.computeVertexNormals();
    material(cor).side=T.DoubleSide;peca(g,geom,cor,0,0,0);
  }
  const sofa=new T.Group(); moveis.add(sofa);sofa.position.set(-1.22,.05,-.45);sofa.rotation.y=.35;
  redondo(sofa,0,.36,0,1.47,.29,.62,creme);concha(sofa,1.38,.48,.8,creme);
  for(const x of [-.78,.68]){const a=caixa(sofa,x,.74,-.31,.48,.48,.14,"#c6ad8e",.10);a.rotation.z=x*.18;}
  function cadeira(x:number,z:number,ang:number,cor:string,palha:boolean) {
    const g=new T.Group();moveis.add(g);g.position.set(x,.04,z);g.rotation.y=ang;
    for(const a of [-.36,.36])for(const b of [-.32,.32])haste(g,new T.Vector3(a,.46,b),new T.Vector3(a*1.18,.03,b*1.16),.041,madeira);
    redondo(g,0,.48,0,.54,.17,.46,cor);
    if(palha){
      const enc=caixa(g,0,.82,-.4,.96,.57,.10,"#b79662",.05);enc.rotation.x=-.12;
      for(let k=0;k<17;k++)caixa(g,-.414+k*.051,.82,-.33,.014,.46,.012,"#d5b780");
      for(const a of [-.53,.53])caixa(g,a,.76,-.01,.10,.075,.89,madeira,.03);
    } else concha(g,.48,.39,.77,cor);
  }
  cadeira(1.13,.88,-2.27,cinza,false);cadeira(-.90,1.73,2.90,"#c8ac81",true);
  cilindro(moveis,.04,.23,.42,.29,.33,.38,"#c2aa86");cilindro(moveis,.04,.48,.42,.79,.76,.11,"#e2d2b7");
  caixa(moveis,-.12,.57,.53,.45,.044,.32,"#aa9379");redondo(moveis,.23,.62,.32,.13,.11,.13,"#9d856b");
  // Pendente de papel com nervuras e plantas nos dois cantos do fundo.
  haste(moveis,new T.Vector3(0,2.17,-.45),new T.Vector3(0,2.84,-.45),.011,"#776e59");
  redondo(moveis,0,2.08,-.45,.47,.25,.47,"#f2dfb7");
  for(let i=-3;i<=3;i++){const y=i*.057,r=.471*Math.sqrt(1-(y/.25)**2);const anel=peca(moveis,new T.TorusGeometry(r,.005,5,44),"#c6b18b",0,2.08+y,-.45);anel.rotation.x=Math.PI/2;}
  for(const x of [-2.30,1.70]){
    const z=-1.9;cilindro(moveis,x,.25,z,.25,.19,.47,"#be8763");
    haste(moveis,new T.Vector3(x,.36,z),new T.Vector3(x,1.76,z),.033,"#8a7350");
    for(let i=0;i<27;i++){const a=i*2.4,r=.13+.21*(i%4)/3,y=.85+i*.032;
      const tip=new T.Vector3(x+Math.cos(a)*r,y+.17,z+Math.sin(a)*r);
      haste(moveis,new T.Vector3(x,y-.1,z),tip,.009,"#79754e");
      const f=redondo(moveis,tip.x,tip.y,tip.z,.11,.041,.062,["#657052","#515e42","#7b835e"][i%3]);f.rotation.y=a;}
  }
  return {estrutura,marcenaria,moveis};
}
