// Strict B007 atlas gate. Pure RGBA inspection, no mutation.
export function auditAtlas(pixels,width,height,margin=40){
 const size=512,cols=3,rows=2;
 if(!Number.isInteger(margin)||margin<0||margin>=size/2)throw new RangeError('Invalid margin');
 if(width!==cols*size||height!==rows*size||pixels.length!==width*height*4)throw new Error('Expected 1536×1024 RGBA pixels');
 const frames=[];
 for(let i=0;i<cols*rows;i++){
  let minX=size,minY=size,maxX=-1,maxY=-1,vx=size,vy=size,vX=-1,vY=-1,nonzero=0,opaque=0,maxAlpha=0,unsafe=0;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const a=pixels[((Math.floor(i/cols)*size+y)*width+i%cols*size+x)*4+3];
   if(!a)continue;
   nonzero++;maxAlpha=Math.max(maxAlpha,a);if(a===255)opaque++;
   minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);
   if(a>32){vx=Math.min(vx,x);vy=Math.min(vy,y);vX=Math.max(vX,x);vY=Math.max(vY,y);}
   if(x<margin||y<margin||x>=size-margin||y>=size-margin)unsafe++;
  }
  const visible=maxAlpha>32;
  frames.push({index:i,bounds:nonzero?[minX,minY,maxX,maxY]:null,visibleBounds:visible?[vx,vy,vX,vY]:null,padding:nonzero?[minX,minY,size-1-maxX,size-1-maxY]:null,nonzero,opaque,maxAlpha,unsafe,pass:visible&&unsafe===0});
 }
 return {width,height,margin,frames,pass:frames.every(f=>f.pass)};
}
