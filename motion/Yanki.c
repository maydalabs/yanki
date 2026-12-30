// Yankı. Vector motion graphics with Core Graphics and Core Text.
// 40 beats at 120 bpm, streamed straight into the video encoder.
#include <CoreGraphics/CoreGraphics.h>
#include <CoreText/CoreText.h>
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#define W 1280
#define H 720
#define INK 0x191b1a
#define PAPER 0xf8f7f2
#define LIGHT 0xffffff
#define ORANGE 0xff572e
#define GREEN 0x147459
#define SLATE 0x575953
#define STONE 0xe7e6df
#define BOLD "HelveticaNeue-Bold"
#define REG "HelveticaNeue-Medium"
#define MONO "Menlo-Regular"
#define SERIF "Georgia-Italic"
#define RGB(c) ((c>>16)&255)/255.,((c>>8)&255)/255.,(c&255)/255.
typedef unsigned int Color;
static unsigned char px[W*H*4];
static CGContextRef c;
static CGColorSpaceRef sRGB;
double sat(double p){return p<0?0:p>1?1:p;}
double smooth(double p){p=sat(p);return p*p*(3-2*p);}
double ease(double p){return 1-pow(1-sat(p),4);}
double mix(double x,double y,double p){return x+(y-x)*p;}
void push(void){CGContextSaveGState(c);}
void pop(void){CGContextRestoreGState(c);}
void transform(double x,double y,double a,double z){
 CGContextTranslateCTM(c,x,H-y);CGContextRotateCTM(c,-a);CGContextScaleCTM(c,z,z);CGContextTranslateCTM(c,0,-H);
}
void ink(Color k,double o){CGContextSetRGBFillColor(c,RGB(k),sat(o));}
void pen(double w,Color k,double o){CGContextSetRGBStrokeColor(c,RGB(k),sat(o));CGContextSetLineWidth(c,w);}
void box(double x,double y,double w,double h,double r,Color k,double o){
 CGRect b=CGRectMake(x,H-y-h,w,h);ink(k,o);
 if(!r){CGContextFillRect(c,b);return;}
 CGPathRef d=CGPathCreateWithRoundedRect(b,r,r,NULL);CGContextAddPath(c,d);CGContextFillPath(c);CGPathRelease(d);
}
void circle(double x,double y,double r,Color k,double o){
 if(r<.01)return; ink(k,o);CGContextFillEllipseInRect(c,CGRectMake(x-r,H-y-r,r*2,r*2));
}
void begin(double x,double y){CGContextMoveToPoint(c,x,H-y);}
void add(double x,double y){CGContextAddLineToPoint(c,x,H-y);}
void line(double x,double y,double a,double b,double w,Color k,double o){
 pen(w,k,o);begin(x,y);add(a,b);CGContextStrokePath(c);
}
void tri(double x,double y,double a,double b,double e,double f,Color k,double o){
 ink(k,o);begin(x,y);add(a,b);add(e,f);CGContextFillPath(c);
}
void ring(double x,double y,double r,double w,Color k,double o){
 if(r<.01)return; pen(w,k,o);
 CGContextStrokeEllipseInRect(c,CGRectMake(x-r,H-y-r,2*r,2*r));
}
void clip(double x,double y,double w,double h){CGContextClipToRect(c,CGRectMake(x,H-y-h,w,h));}
CFStringRef str(const char* t){return CFStringCreateWithCString(NULL,t,kCFStringEncodingUTF8);}
double text(const char* t,double x,double y,double size,const char* face,Color k,double a,double align,double kern){
 if(a<=0)return 0;
 CFStringRef raw=str(t),family=str(face);
 CTFontRef font=CTFontCreateWithName(family,size,NULL);
 CFNumberRef spacing=CFNumberCreate(NULL,kCFNumberDoubleType,&kern);
 const void* keys[]={kCTFontAttributeName,kCTForegroundColorFromContextAttributeName,kCTKernAttributeName};
 const void* vals[]={font,kCFBooleanTrue,spacing};
 CFDictionaryRef at=CFDictionaryCreate(NULL,keys,vals,3,&kCFTypeDictionaryKeyCallBacks,&kCFTypeDictionaryValueCallBacks);
 CFAttributedStringRef attr=CFAttributedStringCreate(NULL,raw,at);
 CTLineRef l=CTLineCreateWithAttributedString(attr); double w=CTLineGetTypographicBounds(l,NULL,NULL,NULL);
 ink(k,a);CGContextSetTextMatrix(c,CGAffineTransformIdentity);CGContextSetTextPosition(c,x-align*w,H-y);CTLineDraw(l,c);
 CFRelease(l);CFRelease(attr);CFRelease(at);CFRelease(spacing);CFRelease(font);CFRelease(family);CFRelease(raw);return w;
}
void headline(const char* t,double x,double y,double size,Color k,double a){text(t,x,y,size,BOLD,k,a,0,-.052*size);}
void mono(const char* t,double x,double y,double size,Color k,double a,double align){text(t,x,y,size,MONO,k,a,align,.7);}
void phrase(const char*t,double x,double y,double size,Color k,double a){text(t,x,y,size,REG,k,a,0,-.027*size);}
void reveal(const char* t,double start,double now,double x,double y,double size,const char* face,Color k,double fade){
 double q=ease((now-start)/.58);
 push();clip(x-15,y-size*1.1,900,size*1.36);
 text(t,x,y+(1-q)*size*1.3,size,face,k,q*fade,0,-.05*size);pop();
}
void logo(double x,double y,double z,Color k){
 push();transform(x,y,0,z);
 for(int i=0;i<3;i++){
  pen(4.2,ORANGE,1);
  CGContextAddArc(c,-3,H,9+8*i,-1.12,1.12,0);CGContextStrokePath(c);
 }
 headline("Yankı",33,12,35,k,1);pop();
}
// Continuous counter showing which objects are being counted.
void chrome(double t,int dark){
 Color fg=dark?PAPER:INK;
 logo(67,57,1,fg);
 mono("KURGUSAL VERİ",1215,64,18,fg,.83,1);
 circle(1040,57,4,ORANGE,1);
 line(66,99,1214,99,1,fg,.19);
 double times[]={0,3,5.5,9,12.5,16,20};
 const char* keys[]={"12  YANIT","6  SİNYAL","5  FİRMA","4  İLGİLİ","3  BUGÜN"};
 double left=66,span=217,step=233;
 for(int i=0;i<5;i++){
  double x=left+i*step,p=sat((t-times[i])/(times[i+1]-times[i]));
  int now=t>=times[i]&&t<times[i+1];
  line(x,629,x+span,629,2,fg,.13);
  if(p)line(x,629,x+span*p,629,3,now?ORANGE:fg,now?1:.5);
  if(t>=times[i] && (i!=3||t>=10.59))mono(keys[i],x,668,19,fg,now?1:t>=16?(i>=3?1:.6):.72,0);
  if(t>=16&&i>=3)line(x,629,x+span,629,3,i==4?ORANGE:GREEN,1);
 }
}
// An envelope can unfold a letter showing a short request.
void mail(double x,double y,double z,double rot,double flap,Color k,Color contrast,const char* note){
 if(z<.01)return;
 push();transform(x,y,rot,z);
 box(-55,-37,115,80,8,INK,.07);
 box(-58,-40,116,80,8,k,1);
 double f=1-2*sat(flap*2.0),u=ease((flap-.48)*2);
 if(f<0)tri(-56,-38,0,-38+44*f,56,-38,k,.94);
 if(u){
  box(-47,-28-34*u,94,62,5,LIGHT,1);
  text(note,0,-38+34*(1-u),17,BOLD,INK,1,.5,-.45);
  line(-28,-29+34*(1-u),28,-29+34*(1-u),2,k,.42);
 }
 tri(-57,-35,0,8,-57,34,k,1);
 tri(57,-35,0,8,57,34,k,1);
 tri(-57,35,57,35,0,-8,k,1);
 box(-51,30,100,9,0,k,1);
 tri(-56,35,0,-8,56,35,INK,.08);
 line(-56,33,-11,-1,2,contrast,.55);line(56,33,11,-1,2,contrast,.55);
 if(f>0)tri(-56,-36,0,-36+44*f,56,-36,k,1);
 line(-56,-36,0,-36+44*f,2.2,contrast,.94);
 line(56,-36,0,-36+44*f,2.2,contrast,.94);
 pop();
}
void heading(const char* num,const char* noun,const char* a,const char* b,double t,double from,double to,Color k,int dark){
 double f=ease((t-from)/.45),q=smooth((t-to+.24)/.24),op=f*(1-q);
 Color fg=dark?PAPER:INK;
 push();transform(0,(1-f)*50-q*35,0,1);
 double w=text(num,58,390,260,BOLD,k,op,0,-15);
 headline(noun,80+w,389,74,fg,op);
 phrase(a,71,471,36,fg,op);
 phrase(b,71,518,36,fg,op);
 pop();
}
void opening(double t){
 double op=1-smooth((t-2.68)/.32);
 if(t<3){
  reveal("12 Yanıt Geldi.",-.23,t,64,296,87,BOLD,INK,op);
  reveal("Kaçı Gerçekten",.30,t,64,396,84,BOLD,INK,op);
  reveal("İlgilendi?",.63,t,64,504,103,SERIF,ORANGE,op);
 }
 if(t>=3)heading("6","sinyal","Fiyat, numune veya","görüşme talebi.",t,3,5.5,GREEN,0);
 // Index in the filtered inbox for each reply in source order.
 int signal[]={-1,0,-1,1,-1,-1,2,-1,3,4,5,-1};
 const char* notes[]={"Fiyat","Teklif","Fiyat","Numune","Nisan","Teklif"};
 for(int j=0;j<12;j++){
  int i=signal[j],r=j/4,col=j%4;
  double p=ease((t+.31-j*.052)/.62),on=smooth((t-2.85-.037*j)/.57),out=smooth((t-5.20-j*.007)/.21);
  double dx=765+130*col,dy=244+121*r;
  double y=dy-(1-p)*(155+14*j)+4*sin(3*t+j)*op;
  if(i>=0){
   double x=mix(dx,720+185*(i%3),on);
   y=mix(y,283+202*(i/3),on)-out*77;
   double flap=smooth((t-3.4-i*.067)/.48);
   mail(x,y,p*(1-out)*(1+on*.26),(1-on)*(.025*sin(t*3+j)+.38*(1-p)),flap,j==1||j==3||on>0?ORANGE:INK,PAPER,notes[i]);
  }else{
   mail(dx,y+on*201,p*(1-on),.33*on+.025*sin(t*3+j)+.38*(1-p),0,STONE,INK,"");
  }
 }
}
void slip(double x,double y,double rot,double scale,Color k,const char* from,const char* small,const char* msg,int slash){
 if(scale<.01)return;
 push();transform(x,y,rot,scale);
 box(-280,-78,570,172,20,INK,.06);
 box(-285,-85,570,170,20,LIGHT,1);
 circle(-235,-39,22,k,1);
 if(slash){ring(-235,-39,12,2.6,LIGHT,1);line(-243,-47,-227,-31,2.6,LIGHT,1);}
 else{
  box(-247,-47,24,16,2,LIGHT,1);
  line(-246,-46,-235,-37,2,k,1);line(-224,-46,-235,-37,2,k,1);
 }
 headline(from,-198,-30,30,INK,1);
 mono(small,253,-33,17,SLATE,1,1);
 line(-253,-2,253,-2,1,INK,.15);
 phrase(msg,-252,50,29,INK,1);
 pop();
}
void duplicate(double t){
 double p=ease((t-5.48)/.58),q=ease((t-5.89)/.58);
 double m=smooth((t-7.10)/.58),end=smooth((t-8.58)/.41);
 heading("5","firma","Luma Home iki kez","fiyat istedi.",t,5.5,9,GREEN,0);
 double angle=.047;
 slip(895+145*(1-p),mix(257,351,m),-angle*(1-m),p*(1-end),GREEN,"Luma Home","10.02","500 adet için teklif alabilir miyiz?",0);
 slip(905+146*(1-q)-10*m,mix(467,351,m),angle*(1-m),q*(1-end),GREEN,"Luma Home","13.39","1.000 adet için de fiyat verir misiniz?",0);
 if(m>.90&&end<.999){
   double on=ease((t-7.48)/.35);
   push();transform(895,351,0,1-end);
   box(-262,10,529,53,5,LIGHT,1);
   phrase("500 adet   /   1.000 adet",-252,50,29,INK,1);
   box(129,-61,132,42,20,0xdff2e7,1);
   text("2 talep",195,-33,22,BOLD,GREEN,on,.5,-.5);
   pop();
   double vis=ease((t-7.47)/.53)*(1-end);
   if(vis>.01){
    push();transform(895,480-(1-vis)*26,0,vis);
    box(-124,-33,248,66,33,GREEN,1);
    line(-90,-1,-80,9,4,LIGHT,1);line(-80,9,-63,-10,4,LIGHT,1);
    text("Tek firma",22,11,32,BOLD,LIGHT,1,.5,-1.1);pop();
   }
 }
}
void optout(double t){
 double p=ease((t-9.00)/.52),q=ease((t-10.05)/.56),exit=smooth((t-12.10)/.38);
 double result=ease((t-10.58)/.52);
 if(t<10.59)heading("5","firma","Atlas önce fiyat istedi.","",t,9,10.59,PAPER,1);
 else heading("4","firma","Atlas vazgeçti.","Takip durdu.",t,10.59,12.5,ORANGE,1);
 double x=899;
 slip(x+75*(1-p),358-114*q,0,p*(1-exit),GREEN,"Atlas","09.28","Fiyat listenizi paylaşır mısınız?",0);
 box(x-287,157,574,175,19,INK,.54*q);
 slip(x+75*(1-q),443+113*(1-q),0,q*(1-exit),ORANGE,"Atlas","14.20","Lütfen bir daha yazmayın.",1);
 if(result>0){
  line(649,507,649+333*result,507,5,ORANGE,result*(1-exit));
  double r=fmod(t-10.58,.85)/.85;
  ring(664,404,22+r*38,2,ORANGE,result*(1-exit)*(1-r));
 }
}
void later(double t){
 double on=ease((t-12.42)/.7),flip=smooth((t-13.35)/.58),exit=smooth((t-15.63)/.37);
 heading("3","firma","Üçüne bugün dön.","Forma’yla nisanda görüş.",t,12.5,16,ORANGE,0);
 slip(898+108*(1-on),270,-.022,on*(1-exit),GREEN,"Forma","13.07","Teklifinizi nisanda görüşelim.",0);
 double v=ease((t-12.96)/.42)*(1-exit);
 if(v<=.01)return;
 push();transform(900,477,0,v);
 double x=-119;
 box(x+4,-87,238,182,13,INK,.12);
 box(x,-92,238,182,13,LIGHT,1);
 box(x,-92,238,51,13,flip>.5?GREEN:ORANGE,1);
 box(x,-67,238,26,0,flip>.5?GREEN:ORANGE,1);
 for(int i=-1;i<=1;i+=2){
  circle(68*i,-74,7.4,INK,.28);
  box(68*i-4.5,-103,9,33,4.5,INK,1);
 }
 mono("TAKVİM",0,-55,20,LIGHT,1,.5);
 push();clip(x,-39,238,126);
 text("Bugün",0,44-128*flip,60,BOLD,INK,1,.5,-3.45);
 text("Nisan",0,44+128*(1-flip),60,BOLD,GREEN,1,.5,-3.45);
 pop();
 for(int i=-1;i<=1;i+=2){
  for(int j=-1;j<=1;j++)line(145*i,0+j*12,145*i+31*i,0+j*31,5,ORANGE,(1-fabs(flip-1))*(1-smooth((t-14.17)/.55)));
 }
 pop();
}
void endcard(double t){
 double on=ease((t-15.95)/.6),b=ease((t-16.32)/.6);
 double p=ease((t-16.88)/.6),q=ease((t-17.48)/.54);
 for(int i=0;i<4;i++){
  double x=265+248*i,y=215+24*(1-on);
  double k=ease((t-15.98-i*.092)/.52);
  mail(x,y,1.11*k,0,0,i==3?ORANGE:GREEN,PAPER,"");
  double tick=ease((t-16.64-i*.08)/.45);
  circle(x+54,y+35,tick*23,PAPER,1);circle(x+54,y+35,tick*19,INK,1);
  if(i==3){
   ring(x+54,y+35,10*tick,2.3,LIGHT,tick);line(x+54,y+35,x+54,y+29,2,LIGHT,tick);line(x+54,y+35,x+58,y+37,2,LIGHT,tick);
  }else{
   line(x+46,y+35,x+52,y+41,2.9,LIGHT,tick);
   line(x+52,y+41,x+62,y+29,2.9,LIGHT,tick);
  }
 }
 text("4 firma ilgili.",640,390+30*(1-on),101,BOLD,INK,on,.5,-5.2);
 text("Bugün 3’üne dön.",640,491+30*(1-b),96,SERIF,GREEN,b,.5,-4.2);
 double w=text("Kararları incele",619,575+21*(1-p),31,BOLD,INK,p,.5,-1);
 double x=619+w*.5+19+sin(5*t)*4,y=565+21*(1-p);
 line(x,y,x+31,y,3,ORANGE,p);
 for(int i=-1;i<=1;i+=2)line(x+20,y+11*i,x+31,y,3,ORANGE,p);
 mono("Mehmet Emin Mayda  /  Outfound için bağımsız çalışma",640,65,17,INK,q,.5);
}
void frame(double t){
 int dark=t>=9&&t<12.5;
 box(0,0,W,H,0,dark?INK:PAPER,1);
 chrome(t,dark);
 if(t<5.5)opening(t);
 else if(t<9)duplicate(t);
 else if(t<12.5)optout(t);
 else if(t<16)later(t);
 else endcard(t);
 if(t>8.65&&t<9)circle(898,351,1000*smooth((t-8.65)/.35),INK,1);
 if(t>12.15&&t<12.5)circle(665,404,920*smooth((t-12.15)/.35),PAPER,1);
 CGContextFlush(c);
 if(fwrite(px,sizeof px,1,stdout)!=1)exit(1);
}
int main(int n,char** argv){
 sRGB=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
 c=CGBitmapContextCreate(px,W,H,8,4*W,sRGB,kCGImageAlphaPremultipliedLast|kCGBitmapByteOrder32Big);
 if(!c)return 2;
 CGContextSetLineJoin(c,kCGLineJoinRound);CGContextSetLineCap(c,kCGLineCapRound);
 if(n==1){for(int i=0;i<480;i++)frame(i/24.);}
 else for(int i=1;i<n;i++)frame(atof(argv[i]));
 CGContextRelease(c);CGColorSpaceRelease(sRGB);
 return 0;
}
