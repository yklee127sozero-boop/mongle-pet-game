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
# 속성 월드 시트 (3열x2행, 세로 묶음): 1열=바닥 2종, 2열=풀숲 2종, 3열=장애물 2종  (행 우선 순서로 이름을 나열)
for b in BIO:L['world_'+b]=(3,2,[f'{b}_{n}' for n in ['ground1','tall','block1','ground2','deco','block2']])
L['sheet_gems']=(4,2,[f'gem_{b}' for b in ['fire','water','electric','wind','nature','earth','sun','moon']])
L['world_common']=(4,2,['path','plaza','town_grass','town_dirt','shop','house','chest','chest_open'])
L['balls']=(3,1,['ball_red','ball_blue','ball_gold'])
for g in ['boy','girl']:L['hero_'+g]=(3,4,[f'hero_{g}_{d}_{i}' for d in ['down','left','right','up'] for i in (1,2,3)])
def cutout(rgb):
    a=rgb.astype(int);lab,_=ndi.label(a.min(2)>=238)
    br=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    fg=~np.isin(lab,list(br));d=ndi.distance_transform_edt(fg)
    al=np.where(fg,np.clip(d/2.0,0,1)*255,0);return np.dstack([rgb,al]).astype(np.uint8)
for p in sys.argv[1:]:
    key=os.path.splitext(os.path.basename(p))[0]
    if key in('ui_nav','ui_kit'):   # 메뉴 아이콘 8개 / 버튼·패널 6개 (흰 배경 -> 투명, 여백 없이 잘라 저장)
        ud=os.path.join(root,'assets/ui');os.makedirs(ud,exist_ok=True);src=Image.open(p).convert('RGBA');bg=Image.new('RGBA',src.size,(255,255,255,255));bg.alpha_composite(src);rgb=bg.convert('RGB')
        cols,rows,nm=(4,2,['nav_home','nav_study','nav_battle','nav_gems','nav_monsters','nav_dex','nav_setup','coin']) if key=='ui_nav' else (3,2,['btn_pink','btn_blue','btn_gray','panel','popup','btn_green'])
        W,H=rgb.size;cw,ch=W//cols,H//rows
        for i,n in enumerate(nm):
            c=rgb.crop(((i%cols)*cw,(i//cols)*ch,(i%cols+1)*cw,(i//cols+1)*ch));im=Image.fromarray(cutout(np.array(c)));bb=im.getbbox()
            if bb:im=im.crop(bb)
            im.thumbnail((160,160) if key=='ui_nav' else (640,640),Image.LANCZOS);im.save(os.path.join(ud,n+'.png'),optimize=True)
        print('OK',key);continue
    if key=='rotate':   # 돌려 주세요 화면 그림 (투명 배경)
        td=os.path.join(root,'assets/title');os.makedirs(td,exist_ok=True);src=Image.open(p).convert('RGBA');bg=Image.new('RGBA',src.size,(255,255,255,255));bg.alpha_composite(src)
        im=Image.fromarray(cutout(np.array(bg.convert('RGB'))));im=im.crop(im.getbbox());im.thumbnail((800,800),Image.LANCZOS);im.save(os.path.join(td,'rotate.png'),optimize=True);print('OK rotate');continue
    if key=='app_icon':   # 앱 아이콘: 꽉 찬 정사각형 1장 -> 192/512
        idr=os.path.join(root,'assets/icons');os.makedirs(idr,exist_ok=True);im=Image.open(p).convert('RGB');w,h=im.size;m=min(w,h);im=im.crop(((w-m)//2,(h-m)//2,(w-m)//2+m,(h-m)//2+m))
        for n in(192,512):im.resize((n,n),Image.LANCZOS).save(os.path.join(idr,f'icon-{n}.png'),optimize=True)
        print('OK app_icon');continue
    if key in('title_bg','logo'):   # 타이틀 화면: 배경은 jpg, 로고는 투명 배경으로
        td=os.path.join(root,'assets/title');os.makedirs(td,exist_ok=True);src=Image.open(p).convert('RGBA')
        if key=='title_bg':
            bg=Image.new('RGBA',src.size,(255,255,255,255));bg.alpha_composite(src);im=bg.convert('RGB');im.thumbnail((1600,1600),Image.LANCZOS);im.save(os.path.join(td,'title_bg.jpg'),quality=84,optimize=True)
        else:
            bg=Image.new('RGBA',src.size,(255,255,255,255));bg.alpha_composite(src);im=Image.fromarray(cutout(np.array(bg.convert('RGB'))));bb=im.getbbox();im=im.crop(bb);im.thumbnail((900,500),Image.LANCZOS);im.save(os.path.join(td,'logo.png'),optimize=True)
        print('OK',key);continue
    if key not in L:print('skip',p);continue
    cols,rows,names=L[key];src=Image.open(p).convert('RGBA');bg=Image.new('RGBA',src.size,(255,255,255,255));bg.alpha_composite(src);im=bg.convert('RGB');W,H=im.size;cw,ch=W//cols,H//rows
    for i,n in enumerate(names):
        c=im.crop(((i%cols)*cw,(i//cols)*ch,(i%cols+1)*cw,(i//cols+1)*ch))
        if key.startswith('world_') and key!='world_common':   # 속성 월드: 전부 꽉 찬 타일 (테두리 솔기 제거)
            m=max(3,cw//120);c.crop((m,m,cw-m,ch-m)).convert('RGBA').resize((256,256),Image.LANCZOS).save(os.path.join(out,n+'.png'),optimize=True);continue
        if n.startswith('ball_'):
            bd=os.path.join(root,'assets/balls');os.makedirs(bd,exist_ok=True);Image.fromarray(cutout(np.array(c))).resize((192,192),Image.LANCZOS).save(os.path.join(bd,n+'.png'),optimize=True);continue
        if n.startswith('gem_'):
            gd=os.path.join(root,'assets/gems');os.makedirs(gd,exist_ok=True);Image.fromarray(cutout(np.array(c))).resize((256,256),Image.LANCZOS).save(os.path.join(gd,n+'.png'),optimize=True);continue
        ground=n.endswith(('ground1','ground2','tall','path','plaza','town_grass','town_dirt'))
        if ground:c.convert('RGBA').resize((256,256),Image.LANCZOS).save(os.path.join(out,n+'.png'),optimize=True)   # 바닥은 꽉 찬 타일
        else:Image.fromarray(cutout(np.array(c))).resize((256,256),Image.LANCZOS).save(os.path.join(out,n+'.png'),optimize=True)
    print('OK',key,len(names))
if len(sys.argv)<2:print(__doc__)
