"""Join every playable lesson to a unique, independently inventoried article."""
import argparse
import hashlib
import json
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

from inventory import base_url, inventory

BASE = dict(py=102, algo=99, park=196, ai=542)
PACKS = ['py', 'algo', 'park', 'ai', 'cert', 'project', 'manual', 'interview', 'practice', 'sheet', 'compare', 'glossary', 'incident', 'field']


# M8 saves address chapters by position. Only append, never reorder or
# silently reassign an existing article to a different source URL.
PINNED_ORDER = {
    'py': (123, '5b21177ac394e464c49614107c922eed696b771e6ee460eeac3c9b1c81b8965a'),
    'algo': (100, 'e3de9eb0cdad969e06b7d7ee3ef300e036b65fcb7a23ede3e982c89b3c31f873'),
    'park': (347, 'e1a3da10d161c5aa44a33d34a1d764a87adfd43f05b96646d7cbfba677890b22'),
    'ai': (2090, '9f257d8ddecc6b9543169c6b0d9238e04338768f4ea70aee3e5bab9a21319d0f'),
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def valid_text(value):
    return isinstance(value, str) and value.strip() and '\x00' not in value


def check_puzzle(lesson, label):
    require(all(valid_text(lesson.get(k)) for k in ['learn', 'goal', 'hint']), label + ' missing briefing')
    cards = lesson['items']
    kind = lesson['kind']
    if 'explain' in lesson:
        notes = lesson['explain']
        require(isinstance(notes, list) and len(notes) == len(cards) and all(map(valid_text, notes)),
                label + ' invalid explanations')
    require(kind in ('patch', 'match', 'order', 'sort'), label + ' unknown puzzle')
    require(2 <= len(cards) <= 12, label + ' length')
    if kind == 'order':
        values = cards + ([lesson['trap']] if lesson.get('trap') else [])
        require(all(map(valid_text, values)) and len(set(values)) == len(values), label + ' ambiguous moves')
        return
    for row in cards:
        require(isinstance(row, list) and all(map(valid_text, row)), label + ' malformed row')
        if kind == 'patch':
            require(len(row) >= 3 and len(set(row[1:])) == len(row)-1, label + ' ambiguous options')
        else:
            require(len(row) == 2, label + ' pair')
    require(len(set(r[0] for r in cards)) == len(cards), label + ' duplicate prompt')
    if kind == 'sort':
        require(len(set(r[1] for r in cards)) >= 2, label + ' single bin')
    if kind == 'match':
        require(len(set(r[1] for r in cards)) == len(cards), label + ' duplicate destination')


def load(complete=False):
    catalog = json.JSONDecoder().raw_decode(Path('catalog.js').read_text(encoding='utf8').split('=', 1)[1])[0]
    directory = inventory()
    expected = {base_url(k) + path: (k, name) for k, name, path in directory}
    require(len(expected) == len(directory), 'duplicate source')
    lessons = {k: [] for k in BASE}
    for name in PACKS:
        path = Path('lessons') / (name + '.json')
        if not path.exists():
            continue
        key = name if name in BASE else 'ai'
        pack = json.loads(path.read_text(encoding='utf8'))
        for lesson in pack:
            i = len(lessons[key])
            label = f'{key}:{i}'
            check_puzzle(lesson, label)
            if i >= BASE[key]:
                ref = lesson.pop('ref')
                require(len(ref) == 3 and all(map(valid_text, ref)), label + ' invalid source')
                catalog[key].append(ref)
            require('ref' not in lesson, label + ' unexpected reference')
            lessons[key].append(lesson)
    covered = set()
    seen = set()
    for k, refs in catalog.items():
        for i, (_, _, url) in enumerate(refs):
            src = unquote(url)
            require(src in expected and expected[src][0] == k and src not in seen, f'{k}:{i} unknown or duplicate {url}')
            seen.add(src)
            if i < len(lessons[k]):
                covered.add(src)
    if complete:
        for k, (size, digest) in PINNED_ORDER.items():
            urls = '\n'.join(ref[2] for ref in catalog[k][:size])
            require(hashlib.sha256(urls.encode()).hexdigest() == digest, f'{k} changed an existing chapter ID')
        require(covered == expected.keys(), 'missing ' + str(len(expected.keys()-covered)) + ' articles')
    total = Counter(name for _, name, _ in directory)
    done = Counter(expected[url][1] for url in covered)
    print(' '.join(f'{name} {done[name]}/{total[name]}' for name in total))
    print(f'Indexed {len(seen)}, playable {len(covered)}, inventory {len(directory)}')
    return catalog, lessons


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--complete', action='store_true', help='require every inventoried source to have a puzzle')
    load(ap.parse_args().complete)

