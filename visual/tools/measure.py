#!/usr/bin/env python3
"""Shared geometry measurement. Same code runs on reference PNG and web PNG.
Input: PNG with a red baseline marker (bottom edge of the red mark = baseline) and black ink.
Output metrics in em of the font size. Usage: measure.py file.png EM_PX"""
import sys, json, numpy as np
from PIL import Image

def clusters(rows):
    out=[]; s=p=rows[0]
    for r in rows[1:]:
        if r!=p+1: out.append((int(s),int(p))); s=r
        p=r
    out.append((int(s),int(p))); return out

def measure(path, em):
    im=np.array(Image.open(path).convert('RGB')).astype(int)
    r,g,b=im[...,0],im[...,1],im[...,2]
    red=(r>180)&(g<110)&(b<110)
    ink=((r+g+b)/3<128)&~red
    ry=np.where(red.any(1))[0]
    base=int(ry.max())+1                      # baseline row (edge below marker)
    rows=np.where(ink.any(1))[0]; cols=np.where(ink.any(0))[0]
    cl=clusters(rows)
    top=cl[0]
    m={'width_em':(cols.max()+1-cols.min())/em,
       'rise_em':(base-rows.min())/em,
       'drop_em':(rows.max()+1-base)/em}
    # accent: topmost cluster is an accent if it is short and separated from the rest
    if len(cl)>1 and (top[1]-top[0]+1)/em<0.3:
        m['accent_h_em']=(top[1]-top[0]+1)/em
        m['accent_gap_em']=(cl[1][0]-top[1]-1)/em
    return {k:round(float(v),4) for k,v in m.items()}

if __name__=='__main__':
    print(json.dumps(measure(sys.argv[1],float(sys.argv[2])),indent=1))
