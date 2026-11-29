import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
TEMPLATE = pathlib.Path.home() / 'Desktop/projects/mydotbot/ai/commonSkills/isopaper-html/assets/template.html'
ARGS = [a for a in sys.argv[1:] if not a.startswith('--only=')]
ONLY = [x for a in sys.argv[1:] if a.startswith('--only=') for x in a[7:].split(',') if x]
OUT = pathlib.Path(ARGS[0]) if ARGS else HERE / '.agent/artifacts/system-design-course.html'


def swap(s, a, b, count=1):
    n = s.count(a)
    if n != count:
        raise SystemExit(f'expected {count} match, found {n}: {a[:70]!r}')
    return s.replace(a, b)


def swap_re(s, pattern, b):
    s2, n = re.subn(pattern, lambda m: b, s, count=1, flags=re.S)
    if n != 1:
        raise SystemExit(f'pattern not found: {pattern[:70]!r}')
    return s2


s = TEMPLATE.read_text()
s = swap(s, '<html lang="en">', '<html lang="vi">')
s = swap(s, '<title>TITLE — replace me</title>', '<title>System Design — khoá học tương tác</title>')
s = swap(s, '<span class="brand__name">Course <span>Title</span></span>', '<span class="brand__name">System <span>Design</span></span>')
s = swap_re(s, r'<nav class="nav" aria-label="Areas">.*?</nav>',
            '<nav class="nav" aria-label="Khu vực">'
            '<button class="nav__item" type="button" data-area="learn" data-go="c00">'
            '<svg class="i" width="15" height="15" viewBox="0 0 16 16"><path d="M2 3.2Q5 2 8 3.6Q11 2 14 3.2V13Q11 11.8 8 13.4Q5 11.8 2 13Z M8 3.6V13.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>Học</button>'
            '<button class="nav__item" type="button" data-area="ref" data-go="cheat">'
            '<svg class="i" width="15" height="15" viewBox="0 0 16 16"><rect x="2.2" y="2.2" width="4.6" height="4.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="9.2" y="2.2" width="4.6" height="4.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="2.2" y="9.2" width="4.6" height="4.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="9.2" y="9.2" width="4.6" height="4.6" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>Ôn tập</button>'
            '<button class="nav__item" type="button" data-soon="Phần luyện đề đang được chuẩn bị">'
            '<svg class="i" width="15" height="15" viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6l1.4 1.4M11 11l1.4 1.4M3.6 12.4 5 11M11 5l1.4-1.4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>Luyện đề</button>'
            '</nav>')
s = swap(s, '<span class="search__hint">Search lessons &amp; steps…</span>', '<span class="search__hint">Tìm bài, bước, khái niệm…</span>')
s = swap(s, 'placeholder="Search lessons, steps, ideas…"', 'placeholder="Tìm bài học, bước, khái niệm…"')
s = swap(s, 'Course<span class="tree-root__meta">3 pages</span>', 'Khoá học<span class="tree-root__meta" id="courseCount"></span>')
s = swap_re(s, r'<nav class="course">.*?</nav>', '<nav class="course" id="courseNav"></nav>')
s = swap(s, '<span class="eyebrow">Progress</span>', '<span class="eyebrow">Tiến độ</span>')
s = swap_re(s, r'<main class="app-main" id="main">.*?</main>', '<main class="app-main" id="main"></main>')
s = swap(s, '<span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span>',
         '<span><kbd>↑</kbd><kbd>↓</kbd> chọn</span><span><kbd>↵</kbd> mở</span><span><kbd>esc</kbd> đóng</span>')
s = swap(s, '</style>', '  details.ex > summary::after{content:"Xem"}\n  details.ex[open] > summary::after{content:"Ẩn"}\n' + (HERE / 'read.css').read_text() + '</style>')

chapters = sorted(p for p in (HERE / 'chapters').glob('*.js') if not ONLY or p.name.split('-')[0] in ONLY)
data = '\n'.join(p.read_text() for p in chapters)
script = (HERE / 'shell.js').read_text() + '\n' + data + '\n' + (HERE / 'builder.js').read_text() + '\n'
s = swap_re(s, r'const WORDS = \{.*?\n(?=;\(\(\) => \{\n  const root)', script)

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(s)
print(f'{OUT} · {len(chapters)} chapter files · {len(s) // 1024} KB')
