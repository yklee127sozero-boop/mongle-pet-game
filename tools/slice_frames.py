#!/usr/bin/env python3
"""GPT 애니메이션 시트(4열x2행, 6컷)를 잘라서 게임 폴더에 넣어요.
사용법:  python3 tools/slice_frames.py  시트1.png 시트2.png ...
  - 파일명은 {계열}_s{단계}.png  (예: fire1_s1.png)
  - 결과: assets/frames/{계열}_s{단계}_{1..6}.png  + assets/monsters/{계열}_s{단계}.png(1번 프레임)
필요: pip install pillow numpy scipy"""
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage as ndi
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def cut(path):
    key=os.path.splitext(os.path.basename(path))[0]
    im=Image.open(path).convert('RGB');W,H=im.size;a=np.array(im).astype(int)
    lab,_=ndi.label(a.min(2)>=236)
    br=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    fg=~np.isin(lab,list(br));dist=ndi.distance_transform_edt(fg)
    alpha=np.where(fg,np.clip(dist/2.5,0,1)*255,0)
    rgba=np.dstack([a,alpha]).astype(np.uint8)
    e=(alpha>0)&(alpha<255);k=1-alpha[e]/255
    for c in range(3):
        ch=rgba[...,c].astype(float);ch[e]=np.clip((ch[e]-253*k)/(1-k+1e-6),0,255);rgba[...,c]=ch.astype(np.uint8)
    full=Image.fromarray(rgba,'RGBA');cw=W//4;rh=H//2
    cells=[(i*cw,0,(i+1)*cw,rh) for i in range(4)]+[(i*cw,rh,(i+1)*cw,H) for i in range(2)]
    fr=[]
    for c in cells:
        f=full.crop(c);b=np.array(f)[...,3]>40;ys,xs=np.where(b)
        bot=ys.max();low=b[bot-max(1,int((bot-ys.min())*.06)):bot+1];fr.append((f,bot,np.where(low)[1].mean()))
    CW,CH=cw*3//2,rh*3//2;BX,BY=int(CW*.38),int(CH*.93)
    canv=[]
    for f,bot,lx in fr:
        c=Image.new('RGBA',(CW,CH),(0,0,0,0));c.paste(f,(int(BX-lx),int(BY-bot)),f);canv.append(c)
    box=[Image.alpha_composite(Image.new('RGBA',(CW,CH)),c).getbbox() for c in canv]
    x0=min(b[0] for b in box);y0=min(b[1] for b in box);x1=max(b[2] for b in box);y1=max(b[3] for b in box)
    os.makedirs(os.path.join(root,'assets/frames'),exist_ok=True);os.makedirs(os.path.join(root,'assets/monsters'),exist_ok=True)
    for i,c in enumerate(canv):
        c.crop((x0,y0,x1,y1)).save(os.path.join(root,f'assets/frames/{key}_{i+1}.png'),optimize=True)
    canv[0].crop((x0,y0,x1,y1)).save(os.path.join(root,f'assets/monsters/{key}.png'),optimize=True)
    print('OK',key)
for p in sys.argv[1:]:cut(p)
if len(sys.argv)<2:print(__doc__)
