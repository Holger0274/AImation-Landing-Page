"""Reproduce the blog's local text comparison with tiktoken 0.13.0. No model calls."""
import json
from pathlib import Path
import sys
import tiktoken

codec = tiktoken.get_encoding('o200k_base')
task = 'Platte A17, Revision C. Verlängern Sie die Platte rechts von 100 auf 110 mm. Geben Sie die X-Position der beiden rechten Bohrungsachsen an und nennen Sie die geltende Regel. Bei widersprüchlichen Angaben fragen Sie nach.'
rule = 'Konstruktionsregel K17, Stand 3, freigegeben für A17 ab Revision C. Bei unveränderter Gegenplatte bleiben die rechten Bohrungsachsen 80 mm von der linken Anlagekante entfernt. Die Gegenplatte bleibt in diesem Auftrag unverändert.'
records = [
    'Montagebericht zur Vorserie. Nach dem Anbau des Seitendeckels konnte der Monteur den Maulschlüssel an der hinteren Schraube nur noch ein Stück weit drehen. Der Schichtleiter hat für die zweite Serie einen gekürzten Schlüssel anfertigen lassen.',
    'Änderungsbesprechung. Für den nächsten Prototyp baut die Werkstatt zuerst den Steckerhalter ein. Das Kabel lässt sich nach dem Einsetzen der Querstrebe kaum noch unter dem Deckel hindurchführen. Im nächsten Versuch soll die Lasche nach außen zeigen.',
    rule,
    'Arbeitsvorbereitung. Die erste Aufspannung erfolgt auf der unbearbeiteten Unterseite. Die seitlichen Spannbacken dürfen die Dichtfläche nicht berühren. Vor dem zweiten Arbeitsgang die Auflageflächen reinigen.',
    'Versuchsbericht. Beim ersten Muster hat die Leitung nach mehreren Temperaturwechseln am Gehäuserand gescheuert. Der zweite Halter mit abgerundeter Kante hat die Sichtprüfung bestanden. Die Dauerprüfung steht noch aus.',
    'Verpackungsanweisung. Jeweils zwei Platten mit einer Zwischenlage aus Wellpappe in die Mehrwegbox legen. Das Etikett mit der Revisionsnummer muss von der Gangseite lesbar sein.',
]
def sample(parts):
    text = '\n\n'.join([task, *parts])
    return {'text': text, 'tokens': len(codec.encode(text))}

result = {
    'hinweis': 'Fiktive Unterlagen. Nur Eingabetext, keine Modellantwort, keine Claude-Verbrauchsdaten.',
    'tokenizer': 'tiktoken / o200k_base',
    'akte': sample(records),
    'auswahl': sample([rule]),
}
path = Path(__file__).resolve().parents[1] / 'public/belege/architektur/tokenvergleich.json'
if '--write' in sys.argv:
    path.write_text(json.dumps(result, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
else:
    assert json.loads(path.read_text(encoding='utf-8')) == result
print('Akte:', result['akte']['tokens'], 'Auswahl:', result['auswahl']['tokens'])
