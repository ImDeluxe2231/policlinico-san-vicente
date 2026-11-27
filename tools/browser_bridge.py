"""Adaptador de revisión: ejecuta Django sin abrir puertos de red."""
import base64,json,os,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE','config.settings')
review_database=os.environ.get('PSV_REVIEW_DATABASE')
if review_database:
    root=Path(__file__).resolve().parents[1]
    target=Path(review_database).resolve()
    if not target.is_relative_to((root/'revision').resolve()) or target.suffix!='.sqlite3':
        raise ValueError('La base de revisión debe estar dentro de revision/.')
    from django.conf import settings
    settings.DATABASES={'default':{'ENGINE':'django.db.backends.sqlite3','NAME':target,'OPTIONS':{'timeout':20}}}
import django
django.setup()
from django.test import Client
request=json.loads(sys.stdin.read())
headers={'HTTP_HOST':'127.0.0.1:8002'}
for key,value in request['headers'].items():
    if key.lower() not in ['content-type','content-length','host']:
        headers['HTTP_'+key.upper().replace('-','_')]=value
response=Client(enforce_csrf_checks=True).generic(request['method'],request['path'],data=request['body'] or '',content_type=request['headers'].get('content-type','application/octet-stream'),**headers)
body=b''.join(response.streaming_content) if response.streaming else response.content
result_headers=dict(response.headers)
if response.cookies:result_headers['Set-Cookie']='\n'.join(cookie.OutputString() for cookie in response.cookies.values())
print(json.dumps({'status':response.status_code,'headers':result_headers,'body':base64.b64encode(body).decode()}))
