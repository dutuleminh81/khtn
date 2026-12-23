// Giải nén lưới 3D nhúng trong tệp dữ liệu
import {T} from './lib.js';
import {inflateSync} from 'fflate';
export function moLuoi(DS,DL){let raw=null,vt=null;const kho={},ds=Object.fromEntries(DS.map((d,i)=>[d[0],i]));
// giải nén lưới: chỉ số mã "đỉnh mới", toạ độ mã hiệu; tính pháp tuyến và độ lõm (để tô rãnh sẫm hơn)
  const mo=()=>{const s=atob(DL),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i);raw=inflateSync(b);vt=[];let p=0;const bo=n=>{while(n)if(raw[p++]<128)n--};for(const d of DS){vt.push(p);bo(d[2]*3+d[1]*3)}}
  return ten=>{if(kho[ten])return kho[ten];if(!raw)mo();const [,n,t,q,...lo]=DS[ds[ten]];let p=vt[ds[ten]];const vi=()=>{let r=0,k=0,b;do{b=raw[p++];r|=(b&127)<<k;k+=7}while(b>127);return r},I=new Uint32Array(t*3),P=new Float32Array(n*3);let hw=0;for(let i=0;i<t*3;i++){const c=vi();I[i]=hw-c;if(!c)hw++}const c=[0,0,0];for(let i=0;i<n;i++)for(let k=0;k<3;k++){const z=vi();c[k]+=z&1?-(z+1)/2:z/2;P[i*3+k]=c[k]*q+lo[k]}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(new T.BufferAttribute(I,1));g.computeVertexNormals();
  const N=g.attributes.normal.array,S=new Float32Array(n*4),A=new Float32Array(n);for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=I[i+k],b=I[i+(k+1)%3];for(let j=0;j<3;j++){S[a*4+j]+=P[b*3+j]-P[a*3+j];S[b*4+j]+=P[a*3+j]-P[b*3+j]}const l=Math.hypot(P[b*3]-P[a*3],P[b*3+1]-P[a*3+1],P[b*3+2]-P[a*3+2]);S[a*4+3]+=l;S[b*4+3]+=l}
  for(let i=0;i<n;i++)A[i]=S[i*4+3]?(S[i*4]*N[i*3]+S[i*4+1]*N[i*3+1]+S[i*4+2]*N[i*3+2])/S[i*4+3]:0;
  const C=new Float32Array(n*3);for(let i=0;i<n;i++){const v=Math.min(1.12,Math.max(.42,1-A[i]*1.5));C[i*3]=v;C[i*3+1]=v*.985;C[i*3+2]=v*.97}g.setAttribute('color',new T.BufferAttribute(C,3));g.computeBoundingBox();g.userData.h=g;return kho[ten]=g}}
