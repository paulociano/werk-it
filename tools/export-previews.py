"""Build runtime copies only. Requires ImageMagick, Pillow for QA."""
from pathlib import Path
from PIL import Image
import json, subprocess, hashlib
assets=json.loads(Path('docs/BATCH_013_020_INTAKE_QA.json').read_text())['assets']
root=Path('public/assets')
outputs=[]
frames=['laugh','surprise','shade','embarrassment','determination','sadness']
for a in assets:
    path=Path(a['actualPath'])
    im=Image.open(path)
    im.load()
    assert subprocess.check_output(['git','hash-object',str(path)],text=True).strip()==a['sha']
    key=path.stem.split('_master')[0]
    batch=int(a['id'][1:4])
    def export(name,size,*args):
        dst=root/(name+'.webp')
        dst.parent.mkdir(parents=True,exist_ok=True)
        subprocess.run(['convert',str(path),*args,'-resize',str(size)+'x'+str(size)+'>','-strip','-quality','83',str(dst)],check=True)
        result=Image.open(dst)
        result.load()
        outputs.append(dict(source=a['id'],path=str(dst),size=result.size,bytes=dst.stat().st_size,sha256=hashlib.sha256(dst.read_bytes()).hexdigest()))
        return result
    if batch==20: continue
    if batch==19:
        export('cast/'+key,600)
    elif 'environments' in str(path):
        export('environments/'+key,960)
    elif 'expressions' in key or im.size==(1536,1024):
        assert im.mode=='RGBA'
        alpha=im.getchannel('A')
        for stripe in [(511,0,513,1024),(1023,0,1025,1024),(0,511,1536,513)]:
            assert alpha.crop(stripe).getextrema()[1]<=4, key
        if 'expressions' in key:
            labels={'bia':['smile','skeptic','surprise','concern','determination','laugh'],'bruno':['smile','awkward','surprise','defensive','concern','relief']}.get(key.split('_')[0],frames)
            for i,label in enumerate(labels):
                out=export('characters/'+key+'/'+label,384,'-crop',f'512x512+{i%3*512}+{i//3*512}','+repage','-bordercolor','none','-border','48')
                box=out.getchannel('A').getbbox()
                assert box and min(box[0],box[1],384-box[2],384-box[3])>=24
        else:
            import tempfile
            with tempfile.TemporaryDirectory() as folder:
                subprocess.run(['convert',str(path),'-crop','512x512','+repage','-bordercolor','none','-border','40','-resize','192x192',folder+'/%d.png'],check=True)
                dst=root/'sheets'/(key+'.webp')
                dst.parent.mkdir(exist_ok=True)
                subprocess.run(['montage',*[folder+'/'+str(i)+'.png' for i in range(6)],'-background','none','-tile','3x2','-geometry','192x192+0+0','-quality','86',str(dst)],check=True)
                sheet=Image.open(dst)
                assert sheet.size==(576,384)
                for i in range(6):
                    x=i%3*192;y=i//3*192
                    box=sheet.getchannel('A').crop((x,y,x+192,y+192)).getbbox()
                    assert box and min(box[0],box[1],192-box[2],192-box[3])>=8
                outputs.append(dict(source=a['id'],path=str(dst),size=sheet.size,bytes=dst.stat().st_size,sha256=hashlib.sha256(dst.read_bytes()).hexdigest()))
    else:
        export('characters/'+key,512 if batch==15 else 288)
Path('docs/runtime-previews.json').write_text(json.dumps({'approval':'technical preview only','files':outputs},indent=2)+'\n')
