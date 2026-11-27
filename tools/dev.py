"""Primer arranque y desarrollo local de San Vicente."""
import argparse,hashlib,os,secrets,subprocess,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
backend=root/'backend';frontend=root/'frontend'
python=backend/('.venv/Scripts/python.exe' if os.name=='nt' else '.venv/bin/python')
npm='npm.cmd' if os.name=='nt' else 'npm'
def run(args,cwd=root):subprocess.run([str(x) for x in args],cwd=cwd,check=True)
def main():
    parser=argparse.ArgumentParser();parser.add_argument('--prepare-only',action='store_true');parser.add_argument('--port',type=int,default=8002);opts=parser.parse_args()
    if not python.exists():run([sys.executable,'-m','venv',backend/'.venv'])
    req=backend/'requirements.txt';stamp=backend/'.venv/requirements.sha256';digest=hashlib.sha256(req.read_bytes()).hexdigest()
    if not stamp.exists() or stamp.read_text()!=digest:
        run([python,'-m','pip','install','-r',req]);stamp.write_text(digest)
    lock=frontend/'package-lock.json';inputs=lock if lock.exists() else frontend/'package.json'
    npmstamp=frontend/'node_modules/.san-vicente-inputs';digest=hashlib.sha256(inputs.read_bytes()).hexdigest()
    if not npmstamp.exists() or npmstamp.read_text()!=digest:
        run([npm,'ci' if lock.exists() else 'install'],frontend)
        npmstamp.write_text(hashlib.sha256((frontend/'package-lock.json').read_bytes()).hexdigest())
    env=backend/'.env'
    if not env.exists():env.write_text('DJANGO_DEBUG=true\nDJANGO_SECRET_KEY='+secrets.token_urlsafe(50)+'\nDJANGO_ALLOWED_HOSTS=127.0.0.1,localhost\n',encoding='utf-8')
    run([npm,'run','build'],frontend)
    for command in ['migrate','prepare_local','prepare_content','import_legacy','check']:run([python,'manage.py',command],backend)
    run([python,'manage.py','refine_public_content','--apply'],backend)
    if not opts.prepare_only:
        print(f'\nWeb: http://127.0.0.1:{opts.port}/\nGestión: http://127.0.0.1:{opts.port}/gestion/\n',flush=True)
        run([python,'manage.py','runserver',f'127.0.0.1:{opts.port}'],backend)
if __name__=='__main__':
    try:main()
    except subprocess.CalledProcessError as e:
        print(f'El paso anterior falló (código {e.returncode}). Revisa su mensaje.',file=sys.stderr);sys.exit(e.returncode)
    except KeyboardInterrupt:pass
