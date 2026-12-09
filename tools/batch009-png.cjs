// BATCH 009 deterministic pixel pipeline. No generative edits or master writes.
// Standalone ES-compatible implementation, usable in Node or the connector runtime.
function unbase64(s){
 const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",lookup=new Int16Array(128).fill(-1);for(let i=0;i<64;i++)lookup[abc.charCodeAt(i)]=i;
 let n=0,bits=0,v=0;const bytes=new Uint8Array(Math.ceil(s.length*3/4));for(let i=0;i<s.length;i++){const a=lookup[s.charCodeAt(i)];if(a<0||a===undefined)continue;v=(v<<6)|a;bits+=6;if(bits>=8){bits-=8;bytes[n++]=(v>>bits)&255;}}return bytes.subarray(0,n);
}
function base64(bytes){const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";let chunks=[],s="";for(let i=0;i<bytes.length;i+=3){let a=bytes[i],b=bytes[i+1]||0,c=bytes[i+2]||0;s+=abc[a>>2]+abc[((a&3)<<4)|(b>>4)]+(i+1<bytes.length?abc[((b&15)<<2)|(c>>6)]:"=")+(i+2<bytes.length?abc[c&63]:"=");if(s.length>=32768){chunks.push(s);s=""}}return chunks.join("")+s;}
const crcTable=Uint32Array.from({length:256},(_,v)=>{for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0);return v>>>0});
function crc(b){let c=0xffffffff;for(const v of b)c=(c>>>8)^crcTable[(c^v)&255];return (c^0xffffffff)>>>0}
function adler(b){let a=1,c=0;for(let i=0;i<b.length;i++){a+=b[i];c+=a;if(i%4096===4095){a%=65521;c%=65521}}return (((c%65521)<<16)|(a%65521))>>>0}
const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],de=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
function paeth(a,b,c){let p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c}
function decode(bytes){
 const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),w=dv.getUint32(16),h=dv.getUint32(20);if(dv.getUint32(0)!==0x89504e47||dv.getUint32(4)!==0x0d0a1a0a||bytes[24]!==8||bytes[25]!==6||bytes[28]!==0)throw Error("Expected noninterlaced RGBA8 PNG");
 let z=new Uint8Array(bytes.length),zn=0;for(let p=8;p+12<=bytes.length;){let len=dv.getUint32(p),name=String.fromCharCode(...bytes.slice(p+4,p+8));if(p+12+len>bytes.length||crc(bytes.subarray(p+4,p+8+len))!==dv.getUint32(p+8+len))throw Error("PNG CRC "+name);if(name==="IDAT"){z.set(bytes.subarray(p+8,p+8+len),zn);zn+=len}p+=len+12;if(name==="IEND")break;}
 let pos=2,hold=0,nb=0,op=0;const out=new Uint8Array(h*(w*4+1));
 function read(k){while(nb<k){if(pos>=zn)throw Error("truncated");hold|=z[pos++]<<nb;nb+=8}let x=hold&((1<<k)-1);hold>>>=k;nb-=k;return x;}
 function huff(lens){let counts=new Uint16Array(16),next=new Uint16Array(16),max=0;for(const l of lens)if(l){counts[l]++;max=Math.max(max,l)}let c=0;for(let l=1;l<=15;l++){c=(c+counts[l-1])<<1;next[l]=c}const map=new Int32Array(1<<(max+1)).fill(-1);for(let i=0;i<lens.length;i++){const l=lens[i];if(l)map[(1<<l)|next[l]++]=i;}return {map,max};}
 function sym(t){let c=1;for(let i=0;i<t.max;i++){c=(c<<1)|read(1);let v=t.map[c];if(v>=0)return v;}throw Error("bad Huffman");}
 let last;do{last=read(1);let bt=read(2);if(bt===0){read(nb%8);let len=read(16),nl=read(16);if((len^nl)!==65535)throw Error("stored");while(len--)out[op++]=read(8);continue;}let lit,dist;if(bt===1){lit=huff(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8));dist=huff(new Array(32).fill(5));}else if(bt===2){let nl=read(5)+257,nd=read(5)+1,nc=read(4)+4;const order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],cl=new Array(19).fill(0);for(let i=0;i<nc;i++)cl[order[i]]=read(3);const ct=huff(cl),ll=[];while(ll.length<nl+nd){let k=sym(ct);if(k<16)ll.push(k);else {let count=k===16?read(2)+3:k===17?read(3)+3:read(7)+11;let value=k===16?ll[ll.length-1]:0;while(count--)ll.push(value)}}lit=huff(ll.slice(0,nl));dist=huff(ll.slice(nl));}else throw Error("invalid block");
 while(true){let k=sym(lit);if(k<256){out[op++]=k;continue}if(k===256)break;k-=257;let len=lb[k]+read(le[k]),d=sym(dist),offset=db[d]+read(de[d]);if(offset>op)throw Error("bad distance");while(len--){out[op]=out[op-offset];op++}}}while(!last);
 if(op!==out.length||adler(out)!==new DataView(z.buffer).getUint32(zn-4))throw Error("PNG inflate length/Adler");const rgba=new Uint8Array(w*h*4),stride=w*4;for(let y=0;y<h;y++){let f=out[y*(stride+1)];if(f>4)throw Error("filter");for(let x=0;x<stride;x++){let i=y*stride+x,a=x>=4?rgba[i-4]:0,b=y?rgba[i-stride]:0,c=y&&x>=4?rgba[i-stride-4]:0;rgba[i]=out[y*(stride+1)+1+x]+(f===0?0:f===1?a:f===2?b:f===3?((a+b)>>1):paeth(a,b,c));}}
 return {w,h,rgba};
}
function zlib(data){
 // Fixed-Huffman DEFLATE with bounded greedy hash-chain LZ77.
 const buf=new Uint8Array(data.length*2+100),head=new Int32Array(65536).fill(-1),prev=new Int32Array(32768).fill(-1);let op=2,hold=0,n=0;buf[0]=0x78;buf[1]=0x01;
 function put(v,k){hold|=v<<n;n+=k;while(n>=8){buf[op++]=hold&255;hold>>>=8;n-=8}}
 function rev(v,k){let x=0;while(k--)x=(x<<1)|(v&1),v>>>=1;return x}
 function literal(k){if(k<144)put(rev(48+k,8),8);else if(k<256)put(rev(400+k-144,9),9);else if(k<280)put(rev(k-256,7),7);else put(rev(192+k-280,8),8)}
 function hash(i){return ((data[i]*251+data[i+1])*251+data[i+2])&65535}
 function add(i){if(i+2>=data.length)return -1;let h=hash(i),old=head[h];prev[i&32767]=old;head[h]=i;return old}
 put(1,1);put(1,2);
 for(let i=0;i<data.length;){let p=add(i),best=2,dist=0,tries=0,limit=Math.min(258,data.length-i);while(p>=0&&i-p<=32768&&tries++<24&&best<limit){if(data[p]===data[i]&&data[p+best]===data[i+best]){let j=0;while(j<limit&&data[p+j]===data[i+j])j++;if(j>best){best=j;dist=i-p;}}let q=prev[p&32767];if(q>=p)break;p=q;}
 if(best>=3){let l=lb.length-1;while(lb[l]>best)l--;literal(257+l);put(best-lb[l],le[l]);let d=db.length-1;while(db[d]>dist)d--;put(rev(d,5),5);put(dist-db[d],de[d]);for(let k=1;k<best;k++)add(i+k);i+=best;}else{literal(data[i++])}}
 literal(256);if(n)buf[op++]=hold&255;new DataView(buf.buffer).setUint32(op,adler(data));return buf.subarray(0,op+4);
}
function encode({w,h,rgba}){
 const raw=new Uint8Array(h*(w*4+1)),stride=w*4;for(let y=0;y<h;y++){let j=y*(stride+1);raw[j]=4;for(let x=0;x<stride;x++){let i=y*stride+x;raw[j+1+x]=rgba[i]-paeth(x>=4?rgba[i-4]:0,y?rgba[i-stride]:0,y&&x>=4?rgba[i-stride-4]:0)}}
 const comp=zlib(raw),hdr=new Uint8Array(13),v=new DataView(hdr.buffer);v.setUint32(0,w);v.setUint32(4,h);hdr[8]=8;hdr[9]=6;
 const out=new Uint8Array(8+12+13+12+comp.length+12),dv=new DataView(out.buffer);out.set([137,80,78,71,13,10,26,10]);let p=8;for(const [tag,content] of [["IHDR",hdr],["IDAT",comp],["IEND",new Uint8Array()]]){dv.setUint32(p,content.length);out.set(Array.from(tag,c=>c.charCodeAt(0)),p+4);out.set(content,p+8);dv.setUint32(p+8+content.length,crc(out.subarray(p+4,p+8+content.length)));p+=content.length+12;}return out;
}
const names=["laugh","surprise","shade","embarrassment","determination","sadness"],size=512,scale=.86,top={ "preset-a":12,work:17,party:34 };
function cut(im,i){const rgba=new Uint8Array(size*size*4),x=i%3*size,y=Math.floor(i/3)*size;for(let r=0;r<size;r++)rgba.set(im.rgba.subarray(((y+r)*im.w+x)*4,((y+r)*im.w+x+size)*4),r*size*4);return {w:size,h:size,rgba};}
function stats(im){let b=[512,512,-1,-1],visible=[512,512,-1,-1],n=0,opaque=0,unsafe=0,borderVisible=0,max=0,interior=0,interiorNotOpaque=0;const p=im.rgba;for(let y=0;y<size;y++)for(let x=0;x<size;x++){let i=(y*size+x)*4+3,a=p[i];if(!a)continue;n++;max=Math.max(max,a);if(a===255)opaque++;if(x<48||y<48||x>=464||y>=464)unsafe++;b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)];if(a>32){visible=[Math.min(visible[0],x),Math.min(visible[1],y),Math.max(visible[2],x),Math.max(visible[3],y)];if(x===0||y===0||x===511||y===511)borderVisible++}
 if(x>=2&&x<510&&y>=2&&y<510&&a>=240&&p[i-8]>=240&&p[i+8]>=240&&p[i-4096]>=240&&p[i+4096]>=240){interior++;if(a!==255)interiorNotOpaque++}}
 return {bounds:b,visibleBounds:visible,padding:[b[0],b[1],511-b[2],511-b[3]],nonzero:n,opaque,unsafe,borderVisible,max,interior,interiorNotOpaque,pass:n>0&&opaque>0&&unsafe===0&&borderVisible===0&&interiorNotOpaque===0};}
function normalize(frame,look){
 const p=frame.rgba,N=size*size,seen=new Uint8Array(N),queue=new Int32Array(N);let largest=new Int32Array(0);
 // Largest 8-connected alpha>8 silhouette; detached low-alpha noise is not part of bust.
 for(let i=0;i<N;i++){if(seen[i]||p[i*4+3]<=8)continue;let r=0,w=1;queue[0]=i;seen[i]=1;while(r<w){let j=queue[r++],x=j%size,y=(j/size)|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(x+dx<0||x+dx>=size||y+dy<0||y+dy>=size)continue;let k=j+dy*size+dx;if(!seen[k]&&p[k*4+3]>8){seen[k]=1;queue[w++]=k}}}if(w>largest.length)largest=queue.slice(0,w)}
 if(largest.length<10000)throw Error("No isolated bust");const mask=new Uint8Array(N);for(const i of largest)mask[i]=1;
 const src=new Uint8Array(p.length);let detached=0,removedLow=0;for(let i=0;i<N;i++){let a=p[i*4+3];if(!a)continue;if(!mask[i]){if(a>8)detached++;else removedLow++;continue}let j=i*4;src[j]=p[j];src[j+1]=p[j+1];src[j+2]=p[j+2];src[j+3]=a>=240?255:Math.round(a*255/253);}
 const result=new Uint8Array(p.length),ty=54-top[look]*scale;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){let xx=(x-256)/scale+256,yy=(y-ty)/scale,ix=Math.floor(xx),iy=Math.floor(yy),fx=xx-ix,fy=yy-iy;if(ix<0||iy<0||ix>=511||iy>=511)continue;let a=0,r=0,g=0,b=0;for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){let j=((iy+dy)*size+ix+dx)*4,k=(dx?fx:1-fx)*(dy?fy:1-fy)*src[j+3];a+=k;r+=k*src[j];g+=k*src[j+1];b+=k*src[j+2];}let alpha=Math.round(a);if(!alpha)continue;let j=(y*size+x)*4;result[j]=Math.round(r/a);result[j+1]=Math.round(g/a);result[j+2]=Math.round(b/a);result[j+3]=alpha>=240?255:alpha;}
 return {w:size,h:size,rgba:result,detached,removedLow,scale,ty};
}
function process(im,look){if(im.w!==1536||im.h!==1024||!Object.hasOwn(top,look))throw Error("Batch dimensions or look invalid");const frames=[],atlas={w:1536,h:1024,rgba:new Uint8Array(1536*1024*4)},report=[];for(let i=0;i<6;i++){const raw=cut(im,i),before=stats(raw);if(before.borderVisible)throw Error("Visible source clipping; reject "+names[i]);const f=normalize(raw,look),after=stats(f);if(!after.pass)throw Error("Final gate failed "+names[i]+" "+JSON.stringify(after));frames.push(f);report.push({expression:names[i],before,after,detached:f.detached,removedLow:f.removedLow,scale:f.scale,ty:f.ty});for(let y=0;y<512;y++)atlas.rgba.set(f.rgba.subarray(y*2048,(y+1)*2048),((Math.floor(i/3)*512+y)*1536+i%3*512)*4);}return {atlas,frames,report};}
function verifiedPNG(im){const b=encode(im),d=decode(b);if(d.w!==im.w||d.h!==im.h||d.rgba.length!==im.rgba.length||d.rgba.some((v,i)=>v!==im.rgba[i]))throw Error("PNG round trip mismatch");return b;}
function preview(frames){const w=768,h=576,rgba=new Uint8Array(w*h*4);for(let i=0;i<6;i++){for(let k=0;k<2;k++){let s=k?64:128,x0=i%3*256+(k?168:8),y0=Math.floor(i/3)*288+16;for(let y=0;y<256;y++)for(let x=0;x<128;x++){let j=((Math.floor(i/3)*288+16+y)*w+i%3*256+k*128+x)*4;if(j>=rgba.length)continue;let c=y<128?24:236;rgba[j]=c;rgba[j+1]=c;rgba[j+2]=c;rgba[j+3]=255;}for(let bg=0;bg<2;bg++)for(let y=0;y<s;y++)for(let x=0;x<s;x++){let xx=Math.floor((x+.5)*512/s),yy=Math.floor((y+.5)*512/s),j=(yy*512+xx)*4,d=((y0+bg*128+y)*w+x0+x)*4,a=frames[i].rgba[j+3]/255,c=bg?236:24;for(let z=0;z<3;z++)rgba[d+z]=Math.round(frames[i].rgba[j+z]*a+c*(1-a));rgba[d+3]=255;}}}return {w,h,rgba};}
const api={unbase64,base64,decode,encode,process,verifiedPNG,preview,names,stats,cut};
if(typeof module!=="undefined")module.exports=api;
return api;
