#include <cstdio>
#include <vector>
#include <cmath>
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <array>
using namespace std;
using f=float;
const f pi=M_PI;
struct V{
 f x=0,y=0,z=0;
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(f a)const{return{x*a,y*a,z*a};}
 f dot(V b)const{return x*b.x+y*b.y+z*b.z;}
 V cross(V b)const{return{y*b.z-z*b.y,z*b.x-x*b.z,x*b.y-y*b.x};}
 V unit()const{return *this*(1.f/sqrtf(max(1.e-12f,dot(*this))));}
};
V Z={0,0,1},X={1,0,0},Y={0,1,0};
f sat(f u){return clamp(u,0.f,1.f);}
f ease(f u){u=sat(u);return u*u*(3-2*u);}
f phase(f a,f b,f t){return ease((t-a)/(b-a));}
V axis(f a){return{cosf(a),sinf(a),0};}
V lerp(V a,V b,f t){return a+(b-a)*t;}
enum {SHELL=1,EDGE,GRAPHITE,BLACK,STEEL,BRASS,SEAL,INSET,LASER,HILITE,GREY};
struct Pixel{f d=-10000;V n;int mat=0;};
vector<Pixel> buf;
int W,H;
V cam,R,U,O;
f scale,az,el;
V origin{},ax=X,ay=Y,up=Z;
V project(V a){V p=a-O;return{W*.5f+scale*p.dot(R),H*.5f-scale*p.dot(U),p.dot(cam)};}
V local(V p){return origin+ax*p.x+ay*p.y+up*p.z;}
V normal(V n){return ax*n.x+ay*n.y+up*n.z;}
// G01, units in mm. Illustrative geometry only, not a production drawing.
// Keep mounting axes fixed when comparing the two screw sizes.
const V screws[]={{-49,-27.5},{-49,27.5},{5,-27.5},{5,27.5},{49,27.5},{49,-27.5}};
const f pitchX=4.35f;
f diameter=3;
int holes=0,mode=0; float spread=0;
void tri(V a,V b,V c,V n0,V n1,V n2,int mat){
 V u=b-a,v=c-a;
 f det=u.x*v.y-u.y*v.x;
 if(fabsf(det)<1.e-7f)return;
 int x0=max(0,(int)ceilf(min({a.x,b.x,c.x}))),x1=min(W-1,(int)floorf(max({a.x,b.x,c.x})));
 int y0=max(0,(int)ceilf(min({a.y,b.y,c.y}))),y1=min(H-1,(int)floorf(max({a.y,b.y,c.y})));
 f inv=1.f/det;
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
 f p=((x-a.x)*v.y-(y-a.y)*v.x)*inv,q=((y-a.y)*u.x-(x-a.x)*u.y)*inv;
 if(p<-.00001||q<-.00001||p+q>1.00001)continue;
 f d=a.z+p*u.z+q*v.z;
 auto &px=buf[y*W+x];if(d<=px.d)continue;
 if(holes){
 V h=O+R*((x-W*.5f)/scale)+U*((H*.5f-y)/scale)+cam*d;
 bool drop=false;
 if(holes&1)for(V s:screws){auto l=h-s;if(l.x*l.x+l.y*l.y<diameter*diameter*.55f*.55f){drop=true;break;}}
 if((holes&2)&&((h.x+20)*(h.x+20)+h.y*h.y<8*8))drop=true;
 if(holes&4){
 if(hypotf(h.x+20,h.y)<12.2||hypotf(h.x-25,h.y)<6.4)drop=true;
 if(hypotf(h.x-5,fmax(0.f,27.5f-fabsf(h.y)))<5.35)drop=true;
 for(float x:{-37.5f,37.5f})for(float y:{-25.5f,25.5f})if(hypotf(h.x-x,h.y-y)<1.28)drop=true;
 for(int k=-2;k<=2;k++)for(f y:{-24.5f,-20.5f})if(hypotf(h.x-23-k*pitchX,h.y-y)<.68)drop=true;
 }
 if(holes&8 && h.y<-34 && hypotf(fmaxf(0,fabsf(h.x-23)-11.85f),fmaxf(0,fabsf(h.z-14)-3.5f))<1.6f)drop=true;
 if(drop)continue;
 }
 V n=n0*(1-p-q)+n1*p+n2*q;if(n.dot(cam)<0)n=n*(-1);
 px={d,n.unit(),mat};
 }
}
struct Point{V a,n;};
using Loop=vector<Point>;
void strip(const Loop&A,const Loop&B,int m){
 for(int i=0;i<A.size();i++){int j=(i+1)%A.size();
 tri(A[i].a,A[j].a,B[i].a,A[i].n,A[j].n,B[i].n,m);
 tri(B[j].a,B[i].a,A[j].a,B[j].n,B[i].n,A[j].n,m);}
}
void cap(const Loop&A,V cen,int m){
 V n=up;cen=project(local(cen));
 for(int i=0;i<A.size();i++)tri(cen,A[i].a,A[(i+1)%A.size()].a,n,n,n,m);
}
Loop contour(f x,f y,f a,f b,f r,f z,f tilt,int N=14){
 Loop Q;Q.reserve((N+1)*4);
 for(int k=0;k<4;k++){
 V o={x+(k==0||k==3?a-r:r-a),y+(k<2?b-r:r-b),z};
 for(int i=0;i<=N;i++){
 V d=axis((k+(f)i/N)*pi*.5f);
 Q.push_back({project(local(o+d*r)),normal(d*cosf(tilt)+Z*sinf(tilt))});
 }}return Q;
}
void shape(f x,f y,f a,f b,f r,f z0,f z1,f e,int m,f wall=0,f draft=0,int N=12,f coreDraft=0){
 // Mode 8 passes the very same dimensions to the mechanical CAD exporter.
 if(mode==8){
   printf("profile %d %d %g %g %g %g %g %g %g %g %g %g %g\n",
          m,holes,x,y,a,b,r,z0,z1,wall,draft,coreDraft,up.y);
   return;
 }
 e=min({e,(z1-z0)*.47f,r*.95f,wall>0?wall*.46f:100.f});
 auto loop=[&](f d,f z,f t){return contour(x,y,a-d,b-d,max(.001f,r-d),z,t,N);};
 auto side=[&](f d,int sign){
 Loop last;
 for(int k=0;k<2;k++)for(int j=0;j<=4;j++){
 f t=pi*.5f*(k-1+j/4.f),h=k?z1-e:z0+e;
 f offset=d+sign*e*(1-cosf(t))+(k?0:(sign<0?coreDraft:draft));
 auto l=loop(offset,h+e*sinf(t),sign*t);
 if(last.size())strip(last,l,m);
 last=std::move(l);
 }};
 side(0,1);
 if(wall>0){side(wall,-1);
 strip(loop(e,z1,pi/2),loop(wall-e,z1,pi/2),m);
 strip(loop(e+draft,z0,-pi/2),loop(wall-e+coreDraft,z0,-pi/2),m);
 }else{cap(loop(e,z1,pi/2),{x,y,z1},m);cap(loop(e+draft,z0,-pi/2),{x,y,z0},m);}
}
void cyl(f x,f y,f r,f a,f b,int m,f inner=0,f e=.27f,f taper=0){
 shape(x,y,r,r,r,a,b,e,m,inner>0?r-inner:0,taper,r>12?28:12);
}
void rail(V p,V q,f z0,f z1,f w,int mat=SHELL,f endz=-1){
 V d=(q-p).unit(),t=Z.cross(d);if(endz<0)endz=z1;
 if(mode==8){
   printf("rib %d 0 %g %g %g %g %g %g %g %g\n",mat,p.x,p.y,q.x,q.y,z0,z1,endz,w);
   return;
 }
 Loop last;
 for(int k=0;k<=7;k++){
 f a=(k==0?0:(k-1)*pi/6.f);
 f z=k?z1-w*.5f+w*.5f*sinf(a):z0;
 f ze=k?endz-w*.5f+w*.5f*sinf(a):z0;
 f half=w*.5f*cosf(a)*(k?1:1.16);
 V n=t*cosf(a)+Z*sinf(a);
 Loop l={ {project(local(p+t*half+Z*z)),normal(n)},{project(local(q+t*half+Z*ze)),normal(n)} };
 if(k){tri(last[0].a,last[1].a,l[0].a,last[0].n,last[1].n,l[0].n,mat);
 tri(l[0].a,last[1].a,l[1].a,l[0].n,last[1].n,l[1].n,mat);}
 if(k==0||k==7){
 V pa=p+Z*z0-t*(w*.58f),pb=q+Z*z0-t*(w*.58f),na=t*(-1);
 if(!k)for(int j=0;j<2;j++){auto center=j?q:p;auto norm=j?d:d*(-1);f h=(j?endz:z1)-w*.5f;
 V A=project(local(center+Z*z0-t*(w*.58f))),B=project(local(center+Z*z0+t*(w*.58f))),C=project(local(center+Z*h-t*(w*.5f))),D=project(local(center+Z*h+t*(w*.5f)));
 tri(A,B,C,norm,norm,norm,mat);tri(C,B,D,norm,norm,norm,mat);
 }
 if(k==7){V a=project(local(pa)),b=project(local(pb));tri(l[0].a,l[1].a,a,na,na,na,mat);tri(a,b,l[1].a,na,na,na,mat);}
 }
 last=l;
 }
}
void mount(f x,f y){
 f s=x>0?1:-1;
 cyl(x,y,9,0,7,SHELL,3.55,.65);
 shape(x-s*8.6,y,4.5,8,2,0,7,.6,SHELL);
 for(f j:{-6.f,6.f})rail({x-s*12,y+j},{x-s*4,y+j},4,19,2,SHELL,7);
}
void socket(V a,f z,f inner,f r,f shift){
 Loop last;
 for(int j=0;j<=2;j++){
 Loop l;for(int n=0;n<72;n++){
 f p=2*pi*n/72;V d=axis(p+shift);
 f b=j==0?r:(inner*(1+.155f*cosf(6*p)));
 V P=a+d*b+Z*(z-(j==2?1.7f:0.f));
 l.push_back({project(local(P)),Z});}
 if(j)strip(last,l,j==1?STEEL:BLACK);last=std::move(l);}
 cap(last,a+Z*(z-1.7),BLACK);
}
// Schematic formed-thread fastener with a continuous helical crest.
void screw(V a,f z,f turn){
 f d=diameter,root=.34f*d,pitch=.37f*d,length=d==3?14:16;
 cyl(a.x,a.y,root,z-length,z+.1f,STEEL,0,.24);
 f last=(length-.52f*d)/pitch;
 Loop previous;
 for(int i=0;i<=int(last*28);++i){
   f t=i/28.f,amp=sat(t*.74f)*sat((last-t)*2);
   V radial=axis(t*2*pi+turn);
   Loop section;
   for(int j:{-1,0,1}){
     V tip=a+radial*(j?root-.04f:root+.16f*d*amp)+Z*(z-length+.14f*d+pitch*t+j*.065f*d);
     section.push_back({project(local(tip)),(radial+Z*(j*1.65f)).unit()});
   }
   if(i)strip(previous,section,STEEL);
   previous=std::move(section);
 }
 cyl(a.x,a.y,1.08f*d,z,z+.16f*d,STEEL,root-.1f,.14);
 cyl(a.x,a.y,.89f*d,z+.12f*d,z+.75f*d,STEEL,.35f*d,.35);
 socket(a,z+.75f*d+.01f,.39f*d,.83f*d,turn);
}
void boss(V c){
 // Blind pilot, relieved mouth and one drafted web to the long wall.
 // No insert. The radius at the sealing face equals the screw diameter.
 f d=diameter,shoulder=29-.35f*d,side=c.y>0?1:-1;
 shape(c.x,c.y,d,d,d,3.2f,shoulder,.085f,SHELL,.6f*d,-.21f,16,.11f);
 cyl(c.x,c.y,d,shoulder-.04f,29,SHELL,.525f*d,.105f);
 rail({c.x,c.y+side*(d-.35f)},{c.x,side*35.4f},3.22f,26.8f,1.58f,SHELL,25.8f);
}
void outputShaft(){
 cyl(-20,0,7.5,-2,42,STEEL,0,.28);
}
void connector(){
 origin={23,-39,14};ay=Z;up=Y*(-1);
 // Side window. Rounded core, flat shoulder on outside.
 shape(0,0,15.4,7.2,3.55,-4.18,.58,.13,SHELL,2.1);
 shape(0,0,18,8.5,4,-.92,.76,.19,EDGE,4.7);
 if(mode==1 || mode==2 || mode==8){
 if(mode==2){
 shape(0,0,13.23,4.99,1.57,10.5,30.5,.28,STEEL);
 shape(0,0,17.1,7.95,2.1,30.4,34.8,.46,GRAPHITE);
 shape(0,0,19,10.3,1.45,34.6,49,.55,STEEL);
 shape(0,0,9.3,4.8,1.12,49,49.34,.19,INSET);
 for(float x:{-14.f,14.f})for(float y:{-6.f,6.f})cyl(x,y,1.7,48.95,49.51,BLACK);
 }
 origin={};ay=Y;up=Z;return;
 }
 origin.y-=spread;
 shape(0,0,16.9,8,3.8,.78,1.31,.2,BLACK,1.65);
 shape(0,0,12.88,4.53,1.35,-3.05,1.55,.22,GRAPHITE);
 for(int i=-2;i<=2;i++)for(f j:{-2.7f,2.7f})shape(i*pitchX,j,.52,.34,.16,-7.51,-2.62,.12,BRASS);
 shape(0,0,20,9.85,3.4,1.27,3.8,.55,GRAPHITE);
 shape(0,0,19,9.3,3,3,18,.5,SHELL,2.3);
 shape(0,0,19.7,10,3.1,14.4,17.4,.48,EDGE,2.9);
 shape(0,0,16.9,7.1,1.5,3.6,6,.22,BLACK);
 for(int i=-2;i<=2;i++)for(f j:{-2.7f,2.7f}){
 shape(i*pitchX,j,1.68,1.72,.4,5.9,7,.15,INSET);
 shape(i*pitchX,j,.98,.44,.28,6.6,14.8,.15,BRASS);}
 shape(0,9.75,6,1.3,.55,4,12,.45,GRAPHITE);
 shape(0,11.02,6,.62,.35,9,12,.22,EDGE);
 origin={};ay=Y;up=Z;
}
void lower(){
 holes=2;shape(0,0,60.9,38.9,11.3,0,3.4,1.18,SHELL,0,.6);holes=0;
 holes=8;shape(0,0,61,39,11.5,.4,26.8,.8,SHELL,4.2,.62,16,.33);holes=0;
 shape(0,0,63,41,13,24.5,27,.56,GRAPHITE,6.17);
 shape(0,0,63,41,13,26.5,29,.46,EDGE,2.28);
 shape(0,0,58.4,36.4,8.4,26.55,29,.22,SHELL,1.55);
 shape(0,0,60.9,38.9,10.9,26.7,27.23,.1,BLACK,2.8);
 for(f x:{-69.f,69.f})for(f y:{-21.f,21.f})mount(x,y);
 for(f j:{-1.f,1.f}){
 for(f x:{-45.f,-38.f,-31.f,-24.f,-17.f,-10.f,-3.f,4.f,13.f,21.f,29.f,37.f,45.f}){
 if(j<0&&x>0&&x<46)continue;
 shape(x,38.8*j,1.03,1.85,.66,3,25.9,.45,SHELL,0,.41,5);
 }
 for(f y:{-30.f,-13.f,-5.f,3.f,11.f,29.f})shape(j*60.7,y,1.88,1,.62,4,25.5,.38,SHELL,0,.39,4);
 }
 V a={-20,0},b={25,0};
 for(int j=0;j<12;j++){V d=axis((j+.5f)*pi/6);rail(a+d*12,a+d*26,3.1,15,1.85,SHELL,9);}
 cyl(-20,0,27,3,10,SHELL,24.8,.42);
 cyl(-20,0,13.4,3,16,SHELL,9.85,.52);
 if(mode==0||mode==5||mode==7){
 cyl(-20,0,10.6,2.5,16.3,STEEL,8,.35);
 cyl(-20,0,8.1,-.3,15.95,BLACK,7.6,.15);
 cyl(-20,0,17.85,3.3,5.7,GRAPHITE,16.45,.23);
 }
 for(int j=0;j<8;++j){V d=axis(j*pi/4);rail(b+d*7,b+d*17,3.2,12,1.7,SHELL,8);}
 cyl(25,0,18,3.1,8.7,SHELL,16.2,.39);
 cyl(25,0,8.3,3,13.8,SHELL,4.8,.39);
 if(mode==0||mode==5||mode==7)cyl(25,0,5.15,4,14,STEEL,3.3,.22);
 for(f j:{-1.f,1.f}){
 rail({-57,16*j},{-41,16*j},3.2,14,1.8,SHELL,9);
 rail({-20,26*j},{-20,36*j},3.2,8,1.8,SHELL,15);
 rail({43,12*j},{57,12*j},3,8,1.74,SHELL,16);
 for(f x:{-37.5f,37.5f}){
 f y=25.5f*j;
 cyl(x,y,2.95,3.22,18.88,SHELL,1.29,.21,-.19f);
 cyl(x,y,1.12,16,21.5,SHELL,0,.18);
 cyl(x,y,1.42,16,18.88,SHELL,0,.09);
 rail({x,y+2.6f*j},{x,36.3f*j},3.22,14,1.42,SHELL,11);
 }
 }
 rail({-57,0},{-46,0},3,17,1.75,SHELL,9);
 rail({42,0},{57,0},3,8,1.75,SHELL,17);
 for(auto c:screws)boss(c);
 if(mode==0 || mode==5 || mode==7)outputShaft();
 connector();
}
void lid(f h){
 origin=Z*h;
 holes=3;
 shape(0,0,63,41,13,29.0,32.8,.72,SHELL);
 shape(0,0,60.9,38.9,11.3,32,35.6,1.1,GRAPHITE);
 holes=0;
 for(auto a:screws){
 cyl(a.x,a.y,diameter*1.26f,35.3,36.5,SHELL,diameter*.55f,.29);
 cyl(a.x,a.y,diameter*.55f+.06f,29.0,36.4,GRAPHITE,diameter*.55f,.02);
 }
 V a={-20,0};
 for(int i=0;i<16;++i){
 auto d=axis((i+.5f)*pi/8.f);
 rail(a+d*14.5,a+d*30,35.4,40.5,1.85,SHELL,37.7);
 }
 cyl(-20,0,31.5,35.45,38.35,SHELL,28.75,.56);
 cyl(-20,0,15.2,35.45,41.45,SHELL,10,.64);
 cyl(-20,0,12,40.95,41.78,INSET,9.3,.24);
 cyl(-20,0,10.22,29.25,41.9,STEEL,8,.35);
 cyl(-20,0,8.05,29.44,41.3,BLACK,7.77,.12);
 shape(34,0,21,19,3.8,35.4,36.62,.43,EDGE,1.57);
 shape(34,0,19.5,17.5,2.3,35.5,36,.22,INSET);
 for(int j=-3;j<=3;j++)shape(34,j*4.25,16,.91,.85,35.85,38.9,.68,SHELL,0,-.12f,6);
 for(f j:{-1.f,1.f}){
 rail({7,14*j},{16,23*j},35.5,37.6,1.8);
 rail({16,23*j},{45,23*j},35.5,37.6,1.8);
 rail({-49,11*j},{-56,11*j},35.5,38,1.9,SHELL,36.6);}
 origin={};
}
f noise(int x,int y){unsigned k=x*123997u+y*87413u;k^=k>>16;k*=0x7feb352d;k^=k>>15;return (k&65535)/65535.f-.5f;}
f gauss(f v){return expf(-v*v);}
V light(int x,int y,const Pixel&p){
 V n=p.n;
 f fres=powf(1-sat(n.dot(cam)),3),ao=0;
 static const array<V,32> dirs=[](){array<V,32> r;for(int i=0;i<32;++i){V a=axis(i*2.39996323f);r[i]=a*(.4f+14*(i+.1f)*(i+.1f)/1024);}return r;}();
 f rand=noise(x,y);f ang=rand*6.28,ca=cosf(ang),sa=sinf(ang);
 for(auto v:dirs){
 int dx=roundf((v.x*ca-v.y*sa)*scale),dy=roundf((v.x*sa+v.y*ca)*scale);
 if(x+dx<0||y+dy<0||x+dx>=W||y+dy>=H)continue;
 auto&other=buf[(y+dy)*W+x+dx];if(!other.mat)continue;
 f z=other.d-p.d;if(fabsf(z)>40)continue;
 V D=R*(dx/scale)-U*(dy/scale)+cam*z;
 f l=sqrtf(.0001f+D.dot(D));ao+=sat((D.dot(n)-.045f)/l-.035f)/(1+.085f*l);
 }
 f occ=max(.16f,1-ao*.079f);
 V refl=n*(2*n.dot(cam))-cam;
 V L=V{-.55,-.4,.95}.unit(),B=V{.4,.72,.75}.unit(),E=V{1,-.38,.36}.unit();
 f diffuse=.26+.65*sat(n.dot(L))+.27*sat(n.dot(B))+.23*sat(n.dot(E));
 f spec=gauss((1-refl.dot(L))*2.8f)*.38+gauss((1-refl.dot(B))*5.2f)*.68+.46*gauss((1-refl.dot(E))*7.f);
 spec+=.34*gauss((refl.x+.7f)*8)*sat(refl.z+.3f)+.36*gauss((refl.y-.83)*9);
 f pink=gauss((refl.x-.78f)*5.5f)*sat(.55f-refl.z)*.47f+.25f*sat(-n.z)*sat(n.x);
 f base=1;
 switch(p.mat){case GRAPHITE:base=.78;break;case BLACK:base=.23;break;case EDGE:base=1.28;break;case INSET:base=.45;break;}
 V col=V{67,77,85}*(base*diffuse)+V{124,150,178}*((spec*.64f+fres*.48f)*sqrtf(base))+V{188,8,105}*pink;
 if(p.mat==STEEL||p.mat==BRASS){
 f st=.35f+.35f*diffuse+spec*.6f+fres*.38f+.23f*cosf(13*refl.x+2*refl.z)+.22f*sinf(9*refl.y);
 col=(p.mat==STEEL?V{142,152,165}:V{212,137,64})*st+V{72,80,87}*(gauss((refl.z-.45)*12)+spec*.27f);
 }
 if(p.mat==GREY)col=V{14,91,79}*(diffuse+.15)+V{81,158,161}*(spec*.42+fres*.33);
 if(p.mat==LASER)col=V{26,143,122}*(diffuse+.22)+V{98,183,181}*spec;
 if(p.mat==HILITE)col=V{249,14,146}*(1+spec*.5f);
 if(p.mat==SEAL)col=V{249,3,129}*(diffuse+.19f)+V{60,90,120}*(spec+fres*.68);
 col=col*(occ*(1+.064*rand));
 return col;
}
int main(int argc,char**argv){
 f t=atof(argv[1]);W=atoi(argv[2]);H=W*43/60;
 buf.resize(W*H);mode=argc>3?atoi(argv[3]):0;

 diameter=argc>4 && atoi(argv[4])==4?4:3;
 if(mode==8){
   puts("base");
   lower();
   puts("cover");
   lid(0);
   puts("axes");
   for(auto p:screws)printf("%g %g\n",p.x,p.y);
   return 0;
 }
 if(mode==6){
 // Orthographic macro of the front boss. Show its single web clear of
 // the ribs on the bearing pockets and the uninterrupted sealing land.
 az=54*pi/180;el=65*pi/180;
 cam={sin(az)*cos(el),-cos(az)*cos(el),sin(el)};
 R={cos(az),sin(az),0};U=cam.cross(R);
 O={5,-29.4f,28.7f};scale=W/28.f;
 lower();
 }else if(mode!=5 && mode!=7){
 f release=phase(.095,.244,t),lift=phase(.224,.437,t),peek=phase(.46,.625,t),back=phase(.79,.966,t);
 f close=peek-back;
 f h=54*lift+close*201,seal=lift*23+close*165;
 az=(-36+43*phase(.0,.51,t)+16*peek-49*back)*pi/180.f;
 el=(32-12*lift+32*peek-28*back)*pi/180.f;
 cam={sin(az)*cos(el),-cos(az)*cos(el),sin(el)};
 R={cos(az),sin(az),0};U=cam.cross(R);
 O={0,-3,20+36*lift};O=lerp(O,{2,-3,15},close);
 O.y-=spread*.25f;scale=W/(200.f+33*lift-49*close+spread*.65f);
 if(mode>0){
 az=-40*pi/180;el=23*pi/180;cam={sin(az)*cos(el),-cos(az)*cos(el),sin(el)};
 R={cos(az),sin(az),0};U=cam.cross(R);
 O={5,-18,14};scale=W/196.f;
 if(mode==3)spread=36;
 }else spread=29*phase(.25,.426,t)*(1-phase(.448,.575,t))+29*phase(.815,.93,t);
 lower();
 if(!mode){
 shape(0,0,60.66,38.66,10.66,27.28+seal,29.31+seal,.91,SEAL,2.15);
 lid(h);
 for(V a:screws)screw(a,36.5+h+release*20,2*pi*release*20/(diameter*.37f));
 }

 }else{
 spread=8*phase(0,.15,t);
 float lift=phase(.15,1,t);
 az=23*pi/180;el=52*pi/180;
 cam={sin(az)*cos(el),-cos(az)*cos(el),sin(el)};
 R={cos(az),sin(az),0};U=cam.cross(R);
 O={2,-3,15};scale=W/184.f;
 // The loupe is the same parallel projection at a higher sample density.
 // In the 1200 x 860 view it covers x=474..834 and y=183..441.
 if(mode==7){
   O=O+R*(54*184.f/1200)+U*(118*184.f/1200);
   scale*=1200.f/360;
 }
 lower();
 origin=Z*(18.88f+lift*32);
 holes=4;
 shape(0,0,41,30.5,4,0,1.58,.13,GREY);
 holes=0;
 cyl(-20,0,12.5,0,1.58,GREY,12.19,.07);
 cyl(25,0,6.65,0,1.58,GREY,6.39,.07);
 // Board-side socket, two rows aligned with the feedthrough. The plug
 // withdraws horizontally before the board is lifted for illustration.
 shape(23,-26.35,10.94,7.35,1.1,-9.6,0,.35,BLACK);
 for(int k=-2;k<=2;k++)for(f s:{-1.f,1.f}){
   f x=23+k*pitchX,y=-22.5f+2*s,z=14-18.88f-2.7f*s;
   shape(x,(-33.7f+y)*.5f,.64,(y+33.7f)*.5f,.14,z-.49,z+.49,.08,BRASS);
   shape(x,y,.4,.4,.07,z,3.3,.09,STEEL);
 }
 auto wire=[](V a,V b,float w=.28f,int m=LASER){rail(a,b,1.49,1.78,w,m);};
 auto chip=[](float x,float y,float a,float b,int n){
 shape(x,y,a,b,.32,1.78,3.24,.17,BLACK);
 for(int j=0;j<n;j++)for(float s:{-1.f,1.f}){
 float u=(j+.5f)*2/n-1;
 shape(x+s*(a+.6f),y+u*b,.79,.24,.1,1.6,2.4,.15,STEEL);
 if(n>=8)shape(x+u*a,y+s*(b+.6f),.24,.79,.1,1.6,2.4,.15,STEEL);
 }cyl(x-a+.92,y-b+.94,.41,3.21,3.27,EDGE);
 };
 // U1 is the actuator controller. Only the diagnostic path is highlighted.
 chip(11,5,4.35,4.35,10);
 chip(-20,20,4.2,2.7,6);chip(-20,-20,4.1,2.7,6);chip(27,14,3.2,2.8,5);
 for(int j=0;j<3;j++){
   f y=5.44f+j*.87f;
   wire({16,y},{21-j*.4f,y});wire({21-j*.4f,y},{27-j*.4f,y+6});
   wire({-35+j*.85f,-14},{-35+j*.85f,-18-j*.61f});
   wire({-35+j*.85f,-18-j*.61f},{-32+j*.85f,-21-j*.61f});
   wire({-32+j*.85f,-21-j*.61f},{-25,-21-j*.61f});
 }
 for(float x:{-36.f,-32.f,-28.f,-13.f,-10.f,14.f,18.f,22.f,26.f,30.f})for(float s:{-1.f,1.f})for(int j=0;j<3;j++){
 float y=s*(23.9+j*2.35);
 if(x<-32||x==-10||(s<0&&x>0)||(s>0&&x>25))continue;
 shape(x,y,1.45,.57,.07,1.6,2.12,.15,STEEL);shape(x,y,.76,.61,.09,1.62,2.24,.11,j==1?BRASS:BLACK);
 }
 for(int j=0;j<8;j++){
 float x=19+j*1.95;
 cyl(x,20,0.64,1.53,1.71,BRASS,.26,.04);
 }
 for(float s:{-1.f,1.f})for(int j=0;j<5;j++){
 float x=23+(j-2)*pitchX,y=-22.5+s*2.0;
 cyl(x,y,1.53,1.54,1.77,BRASS,.68,.07);

 }
 for(float y:{-13.f,0.f,13.f}){
 cyl(-36.5,y,3.35,1.55,5.94,GRAPHITE,0,.4);
 cyl(-36.5,y,3.1,5.86,6.1,STEEL,0,.1);
 cyl(36.5,y,2.87,1.55,5.61,BLACK,0,.32);cyl(36.5,y,2.53,5.6,5.84,STEEL,0,.08);
 }
 // Q1, illustrative three-terminal low-side switch. Gate and source on
 // the left, drain on the right. Gate pulldown and source return to ground.
 shape(11,-8.5,1.05,1.69,.2,1.76,3.01,.19,BLACK);
 for(V pad:{V{9.55,-9.5},V{9.55,-7.5},V{12.45,-8.5}}){
   shape(pad.x,pad.y,.75,.32,.11,1.58,2.32,.11,STEEL);
 }
 cyl(10.43,-9.65,.21,2.99,3.03,EDGE);
 auto via=[&](f x, f y){
   cyl(x,y,.44,1.56,1.84,BRASS,.2,.05);
   cyl(x,y,.19,1.55,1.81,BLACK,0,.02);
 };
 wire({9.55,-7.5},{8.27,-7.5});via(8.27,-7.5);
 shape(5.5,-9.5,1.08,.46,.08,1.58,2.04,.08,STEEL);
 shape(5.5,-9.5,.65,.49,.07,1.61,2.18,.08,BLACK);
 wire({4.59,-9.5},{3.47,-9.5});via(3.47,-9.5);
 wire({6.4,-9.5},{7.25,-9.5});
 wire({9.695,.25},{9.695,-3.05},.46,HILITE);
 wire({9.695,-3.05},{7.25,-5.495},.46,HILITE);
 wire({7.25,-5.495},{7.25,-9.5},.46,HILITE);
 wire({7.25,-9.5},{9.5,-9.5},.46,HILITE);
 // The second pad of the inner row is X1/A2, viewed from the component side.
 wire({12.45,-8.5},{14.55,-8.5},.54,HILITE);
 wire({14.55,-8.5},{18.65,-12.6},.54,HILITE);
 wire({18.65,-12.6},{18.65,-19.35},.54,HILITE);
 }
 vector<unsigned char> data(4*W*H,0);int xmin=W,xmax=0,ymin=H,ymax=0;
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
 int i=y*W+x;auto&p=buf[i];if(!p.mat)continue;
 xmin=min(xmin,x);xmax=max(xmax,x);ymin=min(ymin,y);ymax=max(ymax,y);
 V c=light(x,y,p);
 int o=i*4;
 for(f v:{c.x,c.y,c.z})data[o++]=(unsigned char)clamp(v,0.f,255.f);
 data[o]=255;
 }
 auto record=[](V point){V q=project(point);fprintf(stderr," %.4f %.4f",q.x*1200/W,q.y*1200/W);};
 fprintf(stderr,"%d %d %d %d",xmin,xmax,ymin,ymax);
 record(local({11,-8.5,3.03}));record(local({18.65,-20.5,3.3}));
 record({5,-27.5,29});
 fprintf(stderr,"\n");
 fwrite(data.data(),1,data.size(),stdout);
}
