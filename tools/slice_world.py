#!/usr/bin/env python3
"""GPT 월드 시트를 잘라 assets/world/ 에 넣어요.
사용법: python3 tools/slice_world.py world_fire.png world_common.png hero_boy.png ...  (요청 목록의 파일명 그대로)
필요: pip install pillow numpy scipy"""
import sys,os
from PIL import Image
import numpy as np
from scipy import ndimage as ndi
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');out=os.path.join(root,'assets/world');os.makedirs(out,exist_ok=True)
BIO=['fire','sun','electric','wind','nature','water','moon','earth']
L={}
for b in BIO:L['world_'+b]=(3,2,[f'{b}_{n}' for n in ['ground1','ground2','tall','block1','block2','deco']])
L['sheet_gems']=(4,2,[f'gem_{b}' for b in ['fire','water','electric','wind','nature','earth','sun','moon']])
L['world_common']=(3,2,['path','plaza','shop','house','chest','chest_open'])
for g in ['boy','girl']:L['hero_'+g]=(3,4,[f'hero_{g}_{d}_{i}' for d in ['down','left','right','up'] for i in (1,2,3)])
def cutout(rgb):
    a=rgb.astype(int);lab,_=ndi.label(a.min(2)>=238)
    br=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    fg=~np.isin(lab,list(br));d=ndi.distance_transform_edt(fg)
    al=np.where(fg,np.clip(d/2.0,0,1)*255,0);return np.dstack([rgb,al]).astype(np.uint8)
for p in sys.argv[1:]:
    key=os.path.splitext(os.path.basename(p))[0]
    if key not in L:print('skip',p);continue
    cols,rows,names=L[key];im=Image.open(p).convert('RGB');W,H=im.size;cw,ch=W//cols,H//rows
    for i,n in enumerate(names):
        c=im.crop(((i%cols)*cw,(i//cols)*ch,(i%cols+1)*cw,(i//cols+1)*ch))
        if n.startswith('gem_'):
            gd=os.path.join(root,'assets/gems');os.makedirs(gd,exist_ok=True);Image.fromarray(cutout(np.array(c))).resize((256,256),Image.LANCZOS).save(os.path.join(gd,n+'.png'),optimize=True);continue
        ground=n.endswith(('ground1','ground2','tall','path','plaza'))
        if ground:c.convert('RGBA').resize((256,256),Image.LANCZOS).save(os.path.join(out,n+'.png'),optimize=True)   # 바닥은 꽉 찬 타일
        else:Image.fromarray(cutout(np.array(c))).resize((256,256) if not n.startswith('hero') else (192,192),Image.LANCZOS).save(os.path.join(out,n+'.png'),optimize=True)
    print('OK',key,len(names))
if len(sys.argv)<2:print(__doc__)
