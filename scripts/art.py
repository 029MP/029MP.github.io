from pathlib import Path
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
