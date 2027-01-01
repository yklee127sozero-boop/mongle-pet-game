#!/usr/bin/env python3
"""GPT 모션 아틀라스(속성 1장 = 7종 x 4단계 x 6프레임)를 잘라서 게임 폴더에 넣어요.
구조: 12열 x 14행, 셀 256x256 (투명 배경).
  한 종 = 2행.  위 행 = 1·2단계(6컷씩), 아래 행 = 3·4단계.
  6컷 = 대기1~4(4번은 눈깜빡) + 공격준비 + 발사
사용법:  python3 tools/slice_atlas.py fire fire_motion_atlas.png  water water_motion_atlas.png ...
결과:   assets/frames/{속성}{번호}_s{단계}_{1..6}.png  + assets/monsters/{속성}{번호}_s{단계}.png(1번 프레임)
필요: pip install pillow numpy"""
import sys, os
from PIL import Image
import numpy as np

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CELL = 256
COLS_PER_STAGE = 6
LINES_PER_ATLAS = 7


def quant(im):
    """RGBA 팔레트 압축 (만화풍이라 눈에 거의 안 띔, 용량 1/3)"""
    q = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    return q


def cut_atlas(el, path, small=True):
    atlas = Image.open(path).convert('RGBA')
    W, H = atlas.size
    assert W == CELL * 12 and H == CELL * 14, f'크기가 3072x3584가 아니에요: {W}x{H}'
    A = np.array(atlas)
    os.makedirs(os.path.join(root, 'assets/frames'), exist_ok=True)
    os.makedirs(os.path.join(root, 'assets/monsters'), exist_ok=True)
    n_done = 0
    for n in range(LINES_PER_ATLAS):
        for s in range(4):
            r = 2 * n + s // 2
            c0 = (s % 2) * COLS_PER_STAGE
            key = f'{el}{n + 1}_s{s + 1}'
            cells = []
            for f in range(COLS_PER_STAGE):
                x0 = (c0 + f) * CELL
                cells.append(A[r * CELL:(r + 1) * CELL, x0:x0 + CELL])
            # 6컷의 합집합 경계 (프레임 간 위치는 GPT가 이미 맞춰줌)
            alpha = np.max([c[..., 3] for c in cells], axis=0) > 24
            ys, xs = np.where(alpha)
            bx0, bx1, by0, by1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
            pad = 2
            box = (max(0, bx0 - pad), max(0, by0 - pad), min(CELL, bx1 + pad), min(CELL, by1 + pad))
            for f, c in enumerate(cells):
                im = Image.fromarray(c, 'RGBA').crop(box)
                out = os.path.join(root, f'assets/frames/{key}_{f + 1}.png')
                (quant(im) if small else im).save(out, optimize=True)
                if f == 0:
                    (quant(im) if small else im).save(os.path.join(root, f'assets/monsters/{key}.png'), optimize=True)
            n_done += 1
    print('OK', el, n_done, '스테이지')


if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) < 2 or len(a) % 2:
        print(__doc__)
    else:
        for i in range(0, len(a), 2):
            cut_atlas(a[i], a[i + 1])
