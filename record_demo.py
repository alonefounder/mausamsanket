import time
from playwright.sync_api import sync_playwright

URL="https://alonefounder.github.io/mausamsanket/"
OUT="/workspace/hackathons/mausamsanket/video"
TEXT="ORANGE ALERT: Heavy rainfall warning for Dharwad district on 28 June. Thunderstorm with lightning and strong winds likely at isolated places. Waterlogging expected in low-lying areas."

with sync_playwright() as p:
    b=p.chromium.launch(args=["--no-sandbox","--disable-dev-shm-usage","--mute-audio"])
    ctx=b.new_context(viewport={"width":1280,"height":800},
        record_video_dir=OUT, record_video_size={"width":1280,"height":800})
    pg=ctx.new_page()
    pg.goto(URL, wait_until="networkidle")
    time.sleep(7)
    pg.click("#warnText")
    for ch in TEXT:
        pg.keyboard.press(ch); time.sleep(0.035)
    time.sleep(2)
    pg.click("#btnPlan"); time.sleep(4)
    pg.screenshot(path="/workspace/hackathons/mausamsanket/shots/01-plan.png")
    for dy in [0,260]:
        pg.evaluate(f"window.scrollTo(0,{dy})"); time.sleep(3)
    pg.evaluate("document.getElementById('levelTable').scrollIntoView({block:'center'})"); time.sleep(5)
    pg.screenshot(path="/workspace/hackathons/mausamsanket/shots/02-colour-table.png")
    pg.evaluate("document.querySelector('#hazardList h3').scrollIntoView({block:'start'}); window.scrollBy(0,-90)"); time.sleep(3)
    for dy in range(4):
        pg.evaluate("window.scrollBy(0,180)"); time.sleep(1.6)
    pg.evaluate("document.querySelector('.langs').scrollIntoView({block:'center'})"); time.sleep(2)
    pg.click(".langs button[data-l='kn']"); time.sleep(5)
    pg.screenshot(path="/workspace/hackathons/mausamsanket/shots/03-kannada.png")
    pg.click(".langs button[data-l='mr']"); time.sleep(3)
    pg.screenshot(path="/workspace/hackathons/mausamsanket/shots/04-marathi.png")
    pg.click(".langs button[data-l='en']"); time.sleep(2)
    pg.evaluate("document.getElementById('checklists').scrollIntoView({block:'start'})"); time.sleep(2)
    pg.click("input[data-k='ms_orange'][data-i='0']"); time.sleep(1.4)
    pg.click("input[data-k='ms_orange'][data-i='1']"); time.sleep(2.4)
    pg.evaluate("document.querySelectorAll('table')[1].scrollIntoView({block:'start'}); window.scrollBy(0,-60)"); time.sleep(5)
    pg.screenshot(path="/workspace/hackathons/mausamsanket/shots/05-who-to-call.png")
    pg.evaluate("window.scrollBy(0,700)"); time.sleep(3)
    pg.evaluate("window.scrollBy(0,700)"); time.sleep(4)
    pg.screenshot(path="/workspace/hackathons/mausamsanket/shots/06-limits.png")
    ctx.close(); b.close()
print("recorded")
