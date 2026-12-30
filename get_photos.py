# Запуск: python get_photos.py каталог.xlsx  (нужен интернет и openpyxl)
import openpyxl,json,re,sys,os,time,subprocess,urllib.request
ws=openpyxl.load_workbook(sys.argv[1],data_only=True)['Каталог товаров']
c=json.load(open('photos.json')) if os.path.exists('photos.json') else {}
urls=[u for r in ws.iter_rows(min_row=2,values_only=True) for u in r[2:6] if u and u not in c]
for i,u in enumerate(urls,1):
    try:
        h=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read().decode('utf-8','ignore')
        c[u]=re.search(r'property="og:image" content="([^"]+)"',h).group(1)
    except Exception as e: print('Не удалось:',u,e)
    if i%20==0 or i==len(urls):
        json.dump(c,open('photos.json','w'));print(i,'/',len(urls))
    time.sleep(.4)
subprocess.run([sys.executable,'build.py',sys.argv[1]])
