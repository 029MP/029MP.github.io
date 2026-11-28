from pathlib import Path
import math, random
root=Path(__file__).resolve().parents[1]/'public/art'
def svg(w,h,body):
 return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'+body+'</svg>'
def text(x,y,t,color='#91b8bc',size=12):
 return f'<text x="{x}" y="{y}" fill="{color}" font-family="monospace" font-size="{size}">{t}</text>'
bg='<rect width="100%" height="100%" fill="#102025"/><defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#42656c"/></pattern></defs><rect width="100%" height="100%" fill="url(#g)"/>'
def rack(x,y,color):
 return f'<g transform="translate({x} {y})"><path d="M-40 0 0-20 40 0 0 21Z" fill="{color}" stroke="#80afa8"/><path d="M-40 0 0 21v13l-40-20Z" fill="#274743" stroke="#608b85"/><path d="M40 0 0 21v13l40-20Z" fill="#192d30" stroke="#608b85"/><path d="m-31 9 15 8" stroke="#a2e6cd"/></g>'
body=bg
for x,y,u,v in [(128,108,235,161),(235,161,345,105),(345,105,458,158),(345,105,454,51)]:
 body+=f'<path d="M{x} {y}L{u} {v}" stroke="#68b5ad" stroke-width="2" stroke-dasharray="5 5"/>'
for x,y,n in [(120,86,'REST'),(234,139,'BULLMQ'),(344,82,'REDIS'),(458,133,'WORKER'),(454,31,'DB')]:
 body+=rack(x,y,'#3c635d')+text(x-18,y+49,n)
(root/'tavalodto.svg').write_text(svg(580,220,body))
rng=random.Random(29)
body='<defs><radialGradient id="night"><stop stop-color="#263247"/><stop offset="1" stop-color="#121821"/></radialGradient><radialGradient id="moon" cx="33%" cy="26%"><stop stop-color="#f1e5cb"/><stop offset=".62" stop-color="#a69c8e"/><stop offset="1" stop-color="#49454c"/></radialGradient><clipPath id="clip"><circle cx="238" cy="106" r="64"/></clipPath></defs><rect width="100%" height="100%" fill="url(#night)"/>'
for i in range(125):
 x,y=rng.randrange(580),rng.randrange(220);body+=f'<circle cx="{x}" cy="{y}" r="{rng.uniform(.35,1.4):.1f}" fill="#e4d9c1" opacity="{rng.uniform(.25,.9):.2f}"/>'
for ry in [59,84]:body+=f'<ellipse cx="290" cy="108" rx="{ry*2.4}" ry="{ry*.6}" transform="rotate(-16 290 108)" fill="none" stroke="#8194aa" stroke-width=".7" stroke-dasharray="3 5"/>'
body+='<circle cx="238" cy="106" r="64" fill="url(#moon)"/><g clip-path="url(#clip)">'
for i in range(90):
 x,y=rng.randrange(178,300),rng.randrange(43,170);rr=rng.uniform(1,8);body+=f'<ellipse cx="{x}" cy="{y}" rx="{rr:.1f}" ry="{rr*.72:.1f}" fill="#554f51" opacity=".18" stroke="#e0d8c4" stroke-width=".6"/>'
body+='</g><path d="m373 60 3 13 14 4-14 3-3 14-4-14-13-3 13-4Z" fill="#fae7b2"/>'
(root/'moon-star.svg').write_text(svg(580,220,body))
