# Запуск: python build.py каталог.xlsx  -> products.js
import openpyxl,json,re,sys,os
ws=openpyxl.load_workbook(sys.argv[1],data_only=True)['Каталог товаров']
cache=json.load(open('photos.json')) if os.path.exists('photos.json') else {}
RULES=[('perfume',r'парфюм|туалетная вода|духи|eau de|спрей.*(женщин|мужчин)|мист для тела'),
('hair',r'волос|шампун|hair|shampoo'),
('tools',r'кист[ьи]|спонж|расч[её]ск|аппарат|щипцы|косметичк|brush set|зеркал|точилк'),
('makeup',r'тональ|пудра|помад|тени|туш|румян|бронзер|хайлайт|консил|корректор|кушон|карандаш|блеск|подводк|праймер|фиксатор|скульпт|тинт|бальзам для губ|для губ|для бровей|контур|palette|foundation|lip|blush'),
('body',r'для тела|для рук|для ног|body|hand|дезодорант|гель для душа'),
('face',r'лица|сыворот|крем|тонер|маска|пенк|очищ|патч|эссенц|эмульс|spf|пилинг|serum|toner|мицел|гидрофил')]
out=[]
for r in list(ws.iter_rows(values_only=True))[1:]:
    sku,name,*ph=r[:6];brand,price=r[6],r[7]
    if not sku or not name or not price: continue
    b=str(brand or '').replace('`',"'").replace('-',' ').strip()
    title=re.sub(re.escape(b),'',str(name),flags=re.I).strip(' ,-') or str(name)
    cat=next((c for c,p in RULES if re.search(p,str(name),re.I)),'other')
    stock=sum(int(x) for x in r[8:13] if str(x).isdigit())
    out.append({'id':str(sku),'brand':b.upper(),'name':title,'price':int(price),'cat':cat,
      'img':[cache.get(u,u) for u in ph if u],'stock':stock,'pre':int(r[13] or 0),'isNew':False,'popular':False,'desc':''})
open('products.js','w',encoding='utf-8').write('window.PRODUCTS='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';')
from collections import Counter
print(len(out),Counter(p['cat'] for p in out),sum(not p['stock'] for p in out))
