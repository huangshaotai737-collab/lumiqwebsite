// Product transforms match the saved layouts exactly. Only copy shifts vertically, by at most 10px.
const presets = [
  {width:600,variants:[{height:768, x:0, y:0, scale:100, align:0}]},
  {width:820,variants:[{height:768, x:6, y:42, scale:100, align:10}]},
  {width:1024,variants:[{height:625, x:16, y:27, scale:97, align:4.4382}, {height:768, x:5, y:34, scale:100, align:10}]},
  {width:1280,variants:[{height:800, x:-10, y:51, scale:99, align:10}]},
  {width:1366,variants:[{height:768, x:3, y:48, scale:96, align:10}]},
  {width:1440,variants:[{height:900, x:-9, y:47, scale:100, align:10}]},
  {width:1680,variants:[{height:1050, x:-8, y:40, scale:100, align:9.3146}]},
  {width:1920,variants:[{height:1080, x:-13, y:67, scale:100, align:10}]},
  {width:2560,variants:[{height:1300, x:-6, y:87, scale:100, align:10}, {height:1440, x:-9, y:90, scale:100, align:10}]},];

type Layout = {x:number;y:number;scale:number;copyY:number};
function blend(a:Layout,b:Layout,t:number):Layout {
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,scale:a.scale+(b.scale-a.scale)*t,copyY:a.copyY+(b.copyY-a.copyY)*t};
}

/** Interpolate height first, then width, preserving every approved viewport anchor. */
export function getOlaCoverLayout(width:number,height:number):Layout {
  const atHeight = (group:typeof presets[number]):Layout => {
    const positions=group.variants.map(v=>({height:v.height,x:v.x,y:v.y,scale:v.scale/100,copyY:v.align}));
    if(height<=positions[0].height)return positions[0];
    for(let i=1;i<positions.length;i++) {
      const a=positions[i-1],b=positions[i];
      if(height<=b.height)return blend(a,b,(height-a.height)/(b.height-a.height));
    }
    return positions[positions.length-1];
  };
  if(width<=presets[0].width)return atHeight(presets[0]);
  for(let i=1;i<presets.length;i++) {
    const a=presets[i-1],b=presets[i];
    if(width<=b.width)return blend(atHeight(a),atHeight(b),(width-a.width)/(b.width-a.width));
  }
  return atHeight(presets[presets.length-1]);
}
