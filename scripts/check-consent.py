"""Chromium offline. Nunca faz requisições reais."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome', headless=True)
    for slug in ('','elo/','eloduo/','home-club/','reserva/','jerivas/'):
        tab=browser.new_page(viewport={'width':390,'height':844})
        errors=[]
        tab.on('pageerror',lambda e: errors.append(str(e)))
        def offline(route):
            req=route.request
            p=urlparse(req.url)
            if req.method!='GET' or 'googletagmanager' in req.url or '/collect' in req.url: errors.append(req.method+' '+p.hostname)
            if req.resource_type=='document':
                return route.fulfill(path=root/slug/'index.html')
            if p.path=='/assets/consent-v3.js':
                return route.fulfill(path=root/'assets/consent-v3.js',content_type='application/javascript')
            route.abort()
        tab.route('**/*',offline)
        def count(name):
            return tab.evaluate('name=>dataLayer.filter(v=>v.event===name).length',name)
        def click(k):
            tab.locator('[data-cdl-v3-'+k+']').click(timeout=3000)
        tab.goto('https://www.caminhosdalapategra.com.br/'+slug)
        assert count('cdl_page_view')==0
        click('reject')
        assert count('cdl_page_view')==0
        click('manage')
        click('custom')
        tab.locator('[data-cdl-analytics]').check()
        click('save')
        assert count('cdl_page_view')==1
        assert tab.evaluate('CDLConsent.allowed("analytics")&&!CDLConsent.allowed("marketing")')
        tab.evaluate("""()=>{document.addEventListener('click',e=>e.preventDefault(),true);document.querySelector('a[href^="https://wa.me/"]').click()}""")
        assert count('cdl_whatsapp_click')==1
        click('manage')
        click('accept')
        assert count('cdl_page_view')==1
        tab.reload()
        assert count('cdl_page_view')==1
        click('manage')
        click('reject')
        tab.wait_for_function('!CDLConsent.allowed("analytics")')
        tab.reload()
        assert count('cdl_page_view')==0
        assert tab.evaluate('window["ga-disable-G-3LN8SFKYGW"]===true')
        tab.goto('https://preview.invalid/'+slug)
        tab.evaluate('CDLConsent.save(true,true)')
        assert count('cdl_page_view')==0
        assert not errors,errors
        print('PASS',slug or '/')
        tab.close()
    browser.close()
