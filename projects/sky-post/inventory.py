"""Freeze the article-level scope from git trees, independent of puzzle data."""
import argparse
import re
import subprocess
from pathlib import Path

PINS = {
    'py': ('jackfrued/Python-100-Days', '44b2575bf42a02d0a38d9dada3f60335c95c5ec2'),
    'algo': ('krahets/hello-algo', 'e6bd76fb753374929829a9cfb1d330d4c85ad82e'),
    'park': ('Jack-Cherish/PythonPark', '68ce4fdd3896a461d8c1a7024921a708ba28087d'),
    'ai': ('rohitg00/ai-engineering-from-scratch', '01eb60d5c8146f802016a4190e9a1952139eb2d8'),
}


def base_url(key):
    repo, commit = PINS[key]
    return f'https://github.com/{repo}/blob/{commit}/'


def source_class(key, path):
    if key == 'py':
        if path.startswith('Day') and path.endswith('.md'):
            return 'main'
        if (path.startswith(('番外篇/', '公开课/')) and path.endswith('.md')) or path == 'Python学习资源汇总.md':
            return 'extra'
    if key == 'algo' and path.startswith('docs/chapter_') and path.endswith('.md'):
        if path == 'docs/chapter_hello_algo/index.md' or not path.endswith('/index.md'):
            return 'book'
    if key == 'ai' and '_template' not in path.split('/'):
        for kind, pattern in {
            'incident': r'interviews/scenarios/[^/]+/README\.md',
            'field': r'(?:learning-paths/CAREER-PRACTICE|interviews/loops/inference-engineer)\.md',
            'phase': r'phases/[^/]+/[^/]+/docs/en\.md',
            'cert': r'certifications/[^/]+/lessons/[^/]+/docs/en\.md',
            'project': r'projects/[^/]+/stages/[^/]+/docs/en\.md',
            'manual': r'manuals/[^/]+/sections/[^/]+\.md',
            'interview': r'interviews/questions/[^/]+/(?!README\.md)[^/]+\.md',
            'practice': r'practice/[^/]+/problem\.md',
            'sheet': r'cheatsheets/(?!AUTHORING\.md)[^/]+\.md',
            'compare': r'compare/(?:guides/)?[^/]+\.md',
            'glossary': r'glossary/(?:terms|myths)\.md',
        }.items():
            if re.fullmatch(pattern, path):
                return kind


def freeze(py, algo, park, ai):
    for key, root in [('py', py), ('algo', algo), ('park', park), ('ai', ai)]:
        if key == 'park':
            for n, line in enumerate(Path(root).read_text(encoding='utf8').splitlines(), 1):
                if re.match(r'\s+\* \[.+?\]\(https?://', line):
                    yield key, 'column', f'README.md?plain=1#L{n}'
            continue
        listing = subprocess.check_output(['git', '-C', root, 'ls-tree', '-rz', '--name-only', PINS[key][1]])
        for path in sorted(listing.decode().strip('\0').split('\0')):
            # Each top-level entry is a standalone FAQ page, with an
            # anchor in the pinned version of the upstream JSON.
            if key == 'ai' and path == 'glossary/pages.json':
                page = subprocess.check_output(['git', '-C', root, 'show', PINS[key][1] + ':' + path])
                for n, line in enumerate(page.decode().splitlines(), 1):
                    if re.match(r'^  "[^"]+": \{', line):
                        yield key, 'faq', f'{path}#L{n}'
            kind = source_class(key, path)
            if kind:
                yield key, kind, path


def inventory():
    return [line.split('\t') for line in Path('sources.tsv').read_text(encoding='utf8').splitlines()]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ['py', 'algo', 'park_readme', 'ai']:
        parser.add_argument(name)
    for row in freeze(*vars(parser.parse_args()).values()):
        print(*row, sep='\t')

