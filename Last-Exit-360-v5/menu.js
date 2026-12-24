// Painted title and dust on the opening screen
function stampTitle(){
 const c=document.getElementById('logo').getContext('2d')
 c.clearRect(0,0,1600,815)
 let seed=3711
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function title(text,x,y,w,h,top,bottom,shear){
  c.save()
  c.font='450px Poster,Impact,sans-serif'
  let m=c.measureText(text),a=m.actualBoundingBoxAscent,d=m.actualBoundingBoxDescent
  const gradient=c.createLinearGradient(0,y,0,y+h)
  gradient.addColorStop(0,top);gradient.addColorStop(1,bottom)
  c.transform(1,0,-shear,1,x+shear*(y+h),0)
  c.fillStyle=gradient
  c.translate(0,y)
  c.scale(w/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/(a+d))
  c.fillText(text,m.actualBoundingBoxLeft,a)
  c.restore()
 }
 title('LAST EXIT',41,27,1471,454,'#fffcf1','#e0daca',.14)
 title('360',500,511,529,284,'#ff7424','#fb370a',.17)
 c.fillStyle='#ff5315'
 for(let j=0;j<3;j++)for(let s of [-1,1]){
  let y=542+j*78,l=488-j*14,r=1113-j*14
  c.beginPath()
  let edge=s<0?80+j*45:1536-j*68
  c.moveTo(edge,y);c.lineTo(s<0?l:r,y);c.lineTo((s<0?l:r)-10,y+51);c.lineTo(edge,y+10);c.closePath();c.fill()
 }
 c.globalCompositeOperation='destination-out'
 for(let i=0;i<17500;i++){
  let r=Math.pow(rand(),6)*6+.35,x=rand()*1600,y=rand()*815
  c.globalAlpha=.15+.85*rand()
  c.fillRect(x,y,r,r*rand())
  if(i%21===0){
   c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+r*.7);c.lineTo(x+rand()*94,y-r*2);c.fill()
   for(let j=0;j<20;j++) c.fillRect(x+rand()*26,y+rand()*12,rand()*6,rand()*3)
  }
 }
 c.globalAlpha=1;c.globalCompositeOperation='source-over'
}
document.fonts.load('450px Poster').then(stampTitle,stampTitle)
for(let i=0;i<51;i++){
 const a=document.createElement('i')
 a.style.cssText='left:'+Math.random()*95+'%;top:'+(25+Math.random()*87)+'%;--size:'+(1+Math.random()*6)+'px;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(4+Math.random()*8)+'s'
 document.getElementById('embers').append(a)
}
