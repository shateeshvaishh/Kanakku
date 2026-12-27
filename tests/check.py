from pathlib import Path
from playwright.sync_api import sync_playwright
import fitz

with sync_playwright() as engine:
    browser = engine.chromium.launch()
    page = browser.new_page()
    page.goto((Path(__file__).resolve().parents[1] / 'index.html').as_uri())
    for op in range(5):
        for level in range(3):
            for n in (8,12,16,20):
                rows = page.evaluate(f'problems({op},{level},{n})')
                assert len(set(map(tuple, rows))) == n
                if not op:
                    assert all(sum(q[1]==s for q in rows)==n//4 for s in '+−×÷')
                for a,s,b,r in rows:
                    assert not op or s == ' +−×÷'[op]
                    assert r == {'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[s] and r>0
    page.select_option('#count','20')
    page.select_option('#level',index=2)
    page.fill('#school','W'*32)
    original = page.evaluate('items')
    for lang in range(3):
        page.select_option('#lang',index=lang)
        for mode, pages in enumerate((1,2,1)):
            page.select_option('#mode',index=mode)
            assert page.evaluate('items') == original
            if mode:
                assert page.locator('article:last-child b').all_text_contents()==[str(row[3]) for row in original]
            pdf = fitz.open(stream=page.pdf(prefer_css_page_size=True),filetype='pdf')
            assert len(pdf)==pages, (lang,mode,len(pdf))
    page.set_viewport_size(dict(width=360,height=800))
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    browser.close()
    print('60 question settings, 9 print settings and mobile width passed.')
