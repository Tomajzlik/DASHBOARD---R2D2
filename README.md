# R2D2 pro Home Assistant

Mapa, úklid místností, plánování, údržba, nastavení a statistiky na jedné stránce. Na PC se zobrazí dva sloupce. V úzkém okně do 980 px včetně a na telefonu se otevře Mapa. Tlačítko Nastavení zobrazí plánování, údržbu, volby vysavače a statistiky. Přepnutí zachová výběr místností i rozpracovaný plán.

## Požadavky

Karta je připravená pro Dreame Vacuum s entitou `vacuum.r2d2`, kamerou `camera.r2d2_map_1`, místnostmi v atributech mapy a odpovídajícími entitami s předponou `r2d2_`. Potřebuje akci `dreame_vacuum.vacuum_clean_segment`. Nedostupné ovládací prvky jsou neaktivní. Pro čtení a ukládání automatizace je potřeba oprávnění správce.

## Instalace a aktualizace přes HACS

1. V HACS otevři nabídku ⋮ → Vlastní repozitáře. Vlož `https://github.com/Tomajzlik/DASHBOARD---R2D2`, vyber typ Dashboard a přidej repozitář.
2. Vyhledej R2D2, stáhni kartu a obnov prohlížeč. Při ruční správě zdrojů přidej jako modul JavaScriptu `/hacsfiles/DASHBOARD---R2D2/DASHBOARD---R2D2.js`. Nenačítej současně starou ruční kopii.
3. V Nastavení → Panely vytvoř nový prázdný panel R2D2 s cestou `vysavac-r2d2`, ikonou `mdi:robot-vacuum` a zobrazením v postranním panelu.
4. Jen v novém panelu otevři editor nezpracované konfigurace a vlož obsah [dashboard.yaml](dashboard.yaml). Pokud máš vlastní YAML s půdorysem a ID existujícího plánu, použij jej místo vzoru.
5. Ulož a otevři panel z postranní nabídky na PC nebo v aplikaci Home Assistant připojené ke stejnému serveru. Další verze karty instaluj v HACS. Vlastní YAML zůstane uložený v HA.

## Ovládání

- Kliknutí nebo klepnutí vybere místnost. Podržením tlačítka místnosti otevřeš výkon a počet opakování. Bez výběru se uklidí celý byt.
- Mapa je orientační. Tlačítko Živá mapa zobrazí obraz kamery. Čas úklidu je odhad.
- Plán lze uložit pro více časů. Bez výběru dnů platí každý den. Bez výběru místností platí pro celý byt. Změny plánu se zapíší až po stisku Uložit plán.
- Výchozí ID automatizace je `r2d2_weekly_plan`. Parametry karty `plan_id` a `plan_name` slouží ke sdílení plánu stejného formátu. Nepoužívej ID jiné automatizace.
- Limit zvýraznění údržby se ukládá v konkrétním prohlížeči. Nastavení vysavače a plán jsou společné pro všechny klienty.
