// 그림을 기기 안에서 ASTC 4x4로 바꾸는 일꾼. 해상도는 그대로, 메모리는 1/4. 블록마다 색 축 하나, 끝점 8비트, 가중치 8단계
function encode(px,W,H){ // px: RGBA, 결과: 블록 16바이트
  const bw=(W+3)>>2,bh=(H+3)>>2,out=new Uint8Array(bw*bh*16),R=new Float32Array(16),G=new Float32Array(16),B=new Float32Array(16),w=new Uint8Array(16),q=new Uint8Array(6); let o=0,se=0;
  for(let by=0;by<bh;by++)for(let bx=0;bx<bw;bx++,o+=16){ let mr=0,mg=0,mb=0;
    for(let y=0;y<4;y++){const Y=Math.min(H-1,by*4+y)*W;for(let x=0;x<4;x++){const p=(Y+Math.min(W-1,bx*4+x))*4,i=y*4+x;mr+=R[i]=px[p];mg+=G[i]=px[p+1];mb+=B[i]=px[p+2];}} mr/=16;mg/=16;mb/=16;
    let rr=0,rg=0,rb=0,gg=0,gb=0,bb=0; for(let i=0;i<16;i++){const r=R[i]-mr,g=G[i]-mg,b=B[i]-mb;rr+=r*r;rg+=r*g;rb+=r*b;gg+=g*g;gb+=g*b;bb+=b*b;}
    let ax=rr+rg+rb,ay=rg+gg+gb,az=rb+gb+bb; if(Math.abs(ax)+Math.abs(ay)+Math.abs(az)<1e-3){ax=rr>=gg&&rr>=bb?1:0;ay=ax?0:gg>=bb?1:0;az=ax||ay?0:1;} for(let k=0;k<5;k++){const x=rr*ax+rg*ay+rb*az,y=rg*ax+gg*ay+gb*az,z=rb*ax+gb*ay+bb*az,l=Math.max(Math.abs(x),Math.abs(y),Math.abs(z));if(l<1e-6)break;ax=x/l;ay=y/l;az=z/l;} { const l=Math.hypot(ax,ay,az)||1;ax/=l;ay/=l;az/=l; }
    let lo=1e9,hi=-1e9; for(let i=0;i<16;i++){const t=(R[i]-mr)*ax+(G[i]-mg)*ay+(B[i]-mb)*az;if(t<lo)lo=t;if(t>hi)hi=t;}
    let r0=mr+ax*lo,g0=mg+ay*lo,b0=mb+az*lo,r1=mr+ax*hi,g1=mg+ay*hi,b1=mb+az*hi;
    for(let pass=0;;pass++){ q[0]=r0<0?0:r0>255?255:r0+.5;q[2]=g0<0?0:g0>255?255:g0+.5;q[4]=b0<0?0:b0>255?255:b0+.5;q[1]=r1<0?0:r1>255?255:r1+.5;q[3]=g1<0?0:g1>255?255:g1+.5;q[5]=b1<0?0:b1>255?255:b1+.5;
      if(q[1]+q[3]+q[5]<q[0]+q[2]+q[4]){for(let k=0;k<6;k+=2){const t=q[k];q[k]=q[k+1];q[k+1]=t;}}
      const dr=q[1]-q[0],dg=q[3]-q[2],db=q[5]-q[4],dd=dr*dr+dg*dg+db*db,inv=dd?7/dd:0; for(let i=0;i<16;i++){const t=((R[i]-q[0])*dr+(G[i]-q[2])*dg+(B[i]-q[4])*db)*inv+.5;w[i]=t<0?0:t>7?7:t;}
      if(pass===1||!dd) break; let a=0,b=0,c=0,xr=0,xg=0,xb=0; for(let i=0;i<16;i++){const t=w[i]/7,s=1-t;a+=s*s;b+=s*t;c+=t*t;xr+=s*R[i];xg+=s*G[i];xb+=s*B[i];} const det=a*c-b*b;if(det<1e-4)break; const yr=mr*16-xr,yg=mg*16-xg,yb=mb*16-xb;
      r0=(c*xr-b*yr)/det;r1=(a*yr-b*xr)/det;g0=(c*xg-b*yg)/det;g1=(a*yg-b*xg)/det;b0=(c*xb-b*yb)/det;b1=(a*yb-b*xb)/det; }
    for(let i=0;i<16;i++){const t=w[i]/7,r=q[0]+(q[1]-q[0])*t-R[i],g=q[2]+(q[3]-q[2])*t-G[i],b=q[4]+(q[5]-q[4])*t-B[i];se+=r*r+g*g+b*b;}
    // 머리 17비트: 가중치 4x4·8단계(0x53), 구획 1, 끝점 형식 8(RGB)
    const h=0x53|(8<<13); out[o]=h&255;out[o+1]=h>>8&255; let acc=h>>16&1,n=1,p=o+2; for(let k=0;k<6;k++){acc|=q[k]<<n;out[p++]=acc&255;acc>>=8;} out[p]|=acc&1;
    for(let i=0;i<16;i++)for(let j=0;j<3;j++)if(w[i]>>j&1){const bit=127-(3*i+j);out[o+(bit>>3)]|=1<<(bit&7);} }
  encode.mse=se/(bw*bh*48); return out; }
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope) self.onmessage=async({data:{id,blob,astc}})=>{ try{
  const bm=await createImageBitmap(blob,{colorSpaceConversion:'none'}); let W=bm.width,H=bm.height,src=bm,use=astc; const lv=[],tr=[];
  for(;;){ const c=new OffscreenCanvas(W,H),g=c.getContext('2d',{willReadFrequently:true}); g.imageSmoothingQuality='high'; if(src===bm){g.translate(0,H);g.scale(1,-1);} g.drawImage(src,0,0,W,H); if(src===bm) bm.close(); else src.width=src.height=1; const d=g.getImageData(0,0,W,H).data, e=use&&encode(d,W,H); if(e&&!lv.length&&encode.mse>16) use=false; const a=use?e:new Uint8Array(d.buffer); lv.push({width:W,height:H,data:a}); tr.push(a.buffer); src=c; if(W===1&&H===1) break; W=Math.max(1,W>>1);H=Math.max(1,H>>1); } src.width=src.height=1;
  self.postMessage({id,lv,astc:use},tr); }catch(e){ self.postMessage({id,err:String(e.message||e)}); } };
