# Scompatta il file prodotto dal pulsante «Aggiorna GitHub» del sito. Se qualcosa non torna si ferma senza toccare il sito.
import glob, json, re, sys

packs = sorted(glob.glob('aggiornamento-sito*.json'))
data = max((json.load(open(p, encoding='utf-8')) for p in packs), key=lambda d: d['t'])
files = data['files']
assert data['sito'] == 'medlegale', 'file di un altro sito'
for name, text in files.items():
    assert re.fullmatch(r'[a-z][a-z-]*\.(html|js|css)', name), f'nome non ammesso: {name}'
    assert isinstance(text, str) and text.strip(), f'vuoto: {name}'
    assert not name.endswith('.html') or text.rstrip().endswith('</html>'), f'incompleto: {name}'
for name in glob.glob('*.html') + glob.glob('*.js') + glob.glob('*.css'):
    assert name in files, f'manca: {name}'
assert '<script type="application/json" id="spiegazioni-testo">' in files['index.html'], 'manca il blocco delle spiegazioni'
for name, text in files.items():
    open(name, 'w', encoding='utf-8', newline='\n').write(text.replace('\r\n', '\n'))
print(len(files), 'file aggiornati')
