// Orthographic ray tracer for the W01 illustration. Units are mm, +X along the shaft.
// 0: front, 1: oblique, 2: inspection overlay with the groove shifted by +2 mm.
// The groove root diameter is the reference model assumption. No centre bores.
// Output on stdout: unpremultiplied RGBA, 7 px/mm. See build.mjs.
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <cstdlib>
using namespace std;
struct P { double x=0,y=0,z=0;
 P operator+(P b)const{return {x+b.x,y+b.y,z+b.z};}
 P operator-(P b)const{return {x-b.x,y-b.y,z-b.z};}
 P operator*(double s)const{return {x*s,y*s,z*s};}
 double dot(P b)const{return x*b.x+y*b.y+z*b.z;}
 P unit()const{return *this*(1/sqrt(dot(*this)));}};
double sat(double t){return clamp(t,0.,1.);}
double gauss(double u,double k){u/=k;return exp(-u*u);}
vector<P> prof;
void point(double x,double r){prof.push_back({x,r,0});}
void groove(double x,double r,int side,bool f){
 double b=r-.3,u=2.5-.3/tan(M_PI/12),w=f?8*M_PI/180:0;
 double c=f?.8/cos(w)-1.5*tan(w):.8;
 vector<P> a={{x,b+(f?2.3:.8)}};
 for(int i=0;i<=36;i++){
 double t=M_PI+w+(M_PI/2-w)*i/36.;
 a.push_back({x+side*(c+.8*cos(t)),b+.8+.8*sin(t)});}
 a.push_back({x+side*u,b});a.push_back({x+side*2.5,r});
 if(side<0)reverse(a.begin(),a.end());prof.insert(prof.end(),a.begin(),a.end());
}
void geometry(int shift){
 point(0,0);point(0,23);point(2,25);groove(42,25,-1,false);point(42,26.5);
 groove(105,26.5,-1,true);point(105,30);point(130,30);groove(130,25,1,true);
 point(154+shift,25);point(154+shift,24);point(156+shift,24);point(156+shift,25);point(177,25);point(180,25-3*tan(M_PI/9));
 for(int i=0;i<=36;i++){double t=M_PI+M_PI*i/72;point(181+cos(t),23.5+sin(t));}
 point(260,22.5);point(262,20.5);point(262,0);
}
struct Slot{double a,b,r,d;};
Slot keys[2]={{52.5,92.5,8,20.5},{193,249,7,17}};
bool removed(P p){for(auto k:keys){double u=p.x-clamp(p.x,k.a,k.b);if(p.z>k.d && u*u+p.y*p.y<k.r*k.r)return true;}return false;}
struct Hit{P p,n;double t=-1e4;int slot=0;};
Hit trace(P o,P v){
 Hit h;
 auto take=[&](P p,P n,double t,int s=0){if(t>h.t&&n.dot(v)>0&&(s||!removed(p)))h={p,n.unit(),t,s};};
 for(size_t i=1;i<prof.size();i++){
  P a=prof[i-1],b=prof[i];
  if(abs(a.x-b.x)<1e-8){
   if(abs(v.x)<1e-9) continue;
   double t=(a.x-o.x)/v.x; P p=o+v*t;
   double rr=hypot(p.y,p.z);
   if(rr>=min(a.y,b.y)&&rr<=max(a.y,b.y))take(p,{a.y-b.y,0,0},t);
   continue;
  }
  if(o.x+abs(v.x)*110<min(a.x,b.x)||o.x-abs(v.x)*110>max(a.x,b.x)) continue;
  double m=(b.y-a.y)/(b.x-a.x),r=a.y+m*(o.x-a.x);
  double A=v.y*v.y+v.z*v.z-m*m*v.x*v.x,B=o.y*v.y+o.z*v.z-r*m*v.x,C=o.y*o.y+o.z*o.z-r*r;
  double D=B*B-A*C;if(D<0)continue;
  for(double s:{1.,-1.}){double t=(-B+s*sqrt(D))/A;P p=o+v*t;
   if(p.x<min(a.x,b.x)||p.x>max(a.x,b.x))continue;
   if(hypot(p.y,p.z)<min(a.y,b.y)-1e-6||hypot(p.y,p.z)>max(a.y,b.y)+1e-6)continue;
   take(p,P{-m*hypot(p.y,p.z),p.y,p.z}*(b.x>a.x?1:-1),t);
  }
 }
 for(auto k:keys){
  double rad=k.r==8?26.5:22.5;
  double t=(k.d-o.z)/v.z;P p=o+v*t;
  if(hypot(p.x-clamp(p.x,k.a,k.b),p.y)<=k.r)take(p,{0,0,1},t,1);
  if(abs(v.y)>1e-8)for(double s:{1.,-1.}){
   t=(s*k.r-o.y)/v.y;p=o+v*t;
   if(p.x>=k.a&&p.x<=k.b&&p.z>=k.d&&hypot(p.y,p.z)<=rad)take(p,{0,-s,0},t,2);
  }
  if(abs(v.x)+abs(v.y)>1e-8)for(double x:{k.a,k.b}){
   double A=v.x*v.x+v.y*v.y,B=(o.x-x)*v.x+o.y*v.y,C=(o.x-x)*(o.x-x)+o.y*o.y-k.r*k.r,D=B*B-A*C;if(D<0)continue;
   t=(-B-sqrt(D))/A;p=o+v*t;
   if((x==k.a?p.x<=x:p.x>=x)&&p.z>=k.d&&hypot(p.y,p.z)<=rad)take(p,{x-p.x,-p.y,0},t,2);
  }
 }
 return h;
}
P shade(Hit h,P v,P up,int shift){
 P n=h.n,p=h.p;double x=p.x, r=hypot(p.y,p.z), a=atan2(p.y,p.z),ang=asin(clamp(n.dot(up),-1.,1.));
 double ray=x*17.53+sin(x*38.3)*2.1, noise=sin(ray)*.016+sin(54*x+.55*sin(a*22))*.010+sin(13.71*x)*.009;
 double b=.115+.16*gauss(ang-.2,.65)+.39*gauss(ang-.82,.40)+.38*gauss(ang-.61,.19)+.2*gauss(ang-.56,.044)
 +.24*gauss(ang-1.25,.12)+.40*gauss(ang-1.48,.055)+.26*gauss(ang+.81,.26)+.33*gauss(ang+.99,.068)+.43*gauss(ang+1.36,.1);
 b*=.88+.12*sin(x*.047+a*.28); b+=noise+.09*gauss(x-130,27);
 if(abs(n.x)>.06){
   double t=atan2(p.y,p.z);
   b=.16+.18*abs(sin(t-.3))+.42*pow(abs(sin(t-1.07)),7)+.13*sin(3*t)+sin(19*r)*.03+.16*gauss(r-22.8,.26);
   if(abs(n.x)<.98)b=.25+.67*pow(abs(cos(t+.4+n.x*1.1)),4)+.04*sin(39*r);
 }
 if(h.slot){
   auto k=keys[x>150];double distance=k.r-hypot(p.x-clamp(x,k.a,k.b),p.y);
   b=h.slot==1?(.09+.2*(p.y+k.r)/(2*k.r)+.025*cos(x*.1)+.012*sin(p.y*26))*(.45+.55*sat(distance/2.5)):.17+.32*pow(max(0.,n.dot(up)),2)+.18*abs(n.x);
   if(h.slot==1)b+=.19*gauss(distance,.14);
 } else {
   for(auto k:keys){double d=hypot(p.x-clamp(x,k.a,k.b),p.y)-k.r; if(p.z>k.d)b+=.52*gauss(d,.21);}
   for(double s:{42.,105.,130.,154.+shift,156.+shift,180.})b*=1-.32*exp(-abs(x-s)*.9);
   if(x>154+shift&&x<156+shift)b*=.46;
 }
 double pink=.52*gauss(x-130,1.8)*gauss(ang+.34,.83)+.33*gauss(ang+1.16,.09)*gauss(x-144,103);
 if(abs(x)<1e-6) pink=.23*gauss(a+.1,.4);
 return {b*.91+b*b*.074+pink,b*.995+.013,b*1.045+.035+pink*.52};
}
int main(int argc,char**argv){
 if(argc!=2)return 1; int mode=atoi(argv[1]),shift=mode==2?2:0;geometry(shift);bool iso=mode==1; int ss=2, W=262*7,H=60*7;
 double th=iso?.52:0,ph=iso?.34:0;
 P v={-sin(th),cos(th)*sin(ph),cos(th)*cos(ph)},right={cos(th),sin(th)*sin(ph),sin(th)*cos(ph)},up={0,cos(ph),-sin(ph)};
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  P rgb;int hits=0;
  for(int dy=0;dy<ss;dy++)for(int dx=0;dx<ss;dx++){
    P o=P{131,0,0}+right*((x+(dx+.5)/ss)/7.-131)+up*(30-(y+(dy+.5)/ss)/7.);
    auto hit=trace(o,v);
    if(hit.t>-1e3){rgb=rgb+shade(hit,v,up,shift);hits++;}
  }
  rgb=rgb*(1./max(1,hits));for(double f:{rgb.x,rgb.y,rgb.z,hits/double(ss*ss)})putchar(int(sat(f)*255+.5));
 }
}
