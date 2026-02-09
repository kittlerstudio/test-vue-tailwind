# Načítání custom breakpointů v @kittler/tailwind-breakpoint-indicator

## Cíl

Rozšířit balíček tak, aby indikátor zobrazoval i **vlastní (custom) breakpointy**, které má uživatel definované v projektu. Breakpointy je potřeba umět načíst z obou běžných způsobů konfigurace Tailwindu.

## Kontext – kde jsou breakpointy definované

### Tailwind v4.x

Breakpointy jsou v **CSS** v bloku `@theme`:

```css
@theme {
  --breakpoint-xs: 30rem;
  --breakpoint-sm: 40rem;
  --breakpoint-2xl: 100rem;
  --breakpoint-3xl: 120rem;
}
```

V prohlížeči jsou dostupné jako **CSS custom properties** na `:root` (nebo tam, kam je Tailwind vygeneruje). Názvy mají předponu `--breakpoint-`.

### Tailwind v3 a starší

Breakpointy jsou v **JavaScript/TypeScript** konfiguraci:

```javascript
// tailwind.config.js nebo tailwind.config.ts
module.exports = {
  theme: {
    extend: {
      screens: {
        'xs': '30rem',
        '2xl': '100rem',
        '3xl': '120rem',
      },
    },
  },
}
```

V prohlížeči tato konfigurace **není přímo dostupná** – používá se jen při buildu. Proto je potřeba jiný způsob předání (viz níže).

## Požadované chování

1. **Tailwind v4**  
   Pokud jsou na stránce k dispozici CSS proměnné `--breakpoint-*`, načíst je (např. z `getComputedStyle(document.documentElement)` nebo procházením stylesheetů) a použít pro indikátor.  
   Očekávaný formát názvu: `--breakpoint-<název>` (např. `--breakpoint-3xl`). Hodnota může být v `px`, `rem`, `em`.

2. **Fallback / výchozí breakpointy**  
   Pokud žádné custom breakpointy nejsou nalezeny (nebo uživatel nepoužívá v4), používat stávající výchozí sadu (např. `sm`, `md`, `lg`, `xl`, `2xl` v obvyklých hodnotách).

3. **Tailwind v3 (a starší) – volitelná podpora**  
   Umožnit uživateli **předat breakpointy ručně** do API (např. do `initBreakpointHelper({ breakpoints: { xs: '30rem', '3xl': '120rem' } })`).  
   Dokumentace by měla popisovat: jak zjistit breakpointy z `tailwind.config.js` (theme.extend.screens / theme.screens) a jak je předat do init funkce.

4. **Normalizace a řazení**  
   Všechny načtené nebo předané breakpointy převést na společné jednotky (např. px) pro porovnání s `window.innerWidth` a seřadit podle velikosti, aby indikátor zobrazoval aktuální breakpoint konzistentně.

## Rozhodnutí (doplňující spec)

### 1. Priorita zdrojů breakpointů

**B) Parametr `breakpoints` může přepsat to, co je v CSS.**

- Výchozí: načíst breakpointy z CSS (v4). Pokud uživatel předá `breakpoints`, použijí se **místo** načtených z CSS (override pro testování nebo v3).
- Neslučovat obojí – jeden zdroj pravdy v daný moment zjednoduší chování i dokumentaci.

### 2. „Base“ breakpoint

**C) „Base“ nechat jako výchozí, ale umožnit ho přepsat/vynechat přes konfiguraci.**

- Výchozí chování: „base“ = 0 až první breakpoint, výchozí hodnota 32rem (nebo první breakpoint z konfigurace, pokud je menší).
- V options přidat např. `baseLabel: string | false` – pokud `false`, „base“ se nezobrazuje a zobrazují se jen breakpointy z konfigurace (implicitní „pod prvním“ bez vlastního jména). Pokud string, použije se jako název místo „base“.

### 3. Jazyk UI (aria-label, popisky)

**Sjednotit na angličtinu jako výchozí; lokalizaci nechat na později.**

- Všechny aria-labels a popisky v kódu v angličtině (výchozí).
- Češtinu ani `options.labels` v této fázi neimplementovat – rozšíření o i18n/labels až v pozdější verzi, pokud bude potřeba.

### 4. Rozsah zobrazení

**Stačí aktuální breakpoint + seznam všech s vyznačením aktivního.**

- Nezobrazovat min/max varianty (min-lg, max-md) v této verzi – jen „aktuální“ breakpoint podle šířky okna a seznam všech s highlightem aktivního. Min/max lze přidat později jako rozšíření.

### 5. Testy a dokumentace

**Rozšířit README + manuální test v example/.**

- Unit testy (parsování rem/px, řazení, načítání z CSS) zatím ne – balíček je malý, README + example/ stačí. Unit testy zvážit v pozdější verzi.

### 6. Verze balíčku

**1.1.0 (minor).**

- Nová funkčnost (custom breakpointy, volitelná konfigurace), API zpětně kompatibilní → minor je vhodné.

---

## Technické poznámky

- **Parsování hodnot:** Hodnoty jako `30rem`, `100rem`, `1280px` je potřeba převést na číslo v px (rem s ohledem na `font-size` na `html`, případně výchozí 16px).
- **Priorita:** Pokud je předaný parametr `breakpoints`, použije se jen on (override na CSS). Jinak načíst z CSS (v4), fallback na výchozí sadu.
- **Názvy v indikátoru:** Zobrazovat název breakpointu tak, jak je definovaný (např. `xs`, `3xl`), aby odpovídal třídám typu `xs:block`, `3xl:grid-cols-4`.

## Výstup

- Indikátor zobrazuje aktuální breakpoint včetně custom (xs, 3xl, …) když je projekt na v4 a breakpointy jsou v `@theme`.
- Uživatelé na v3 mohou předat breakpointy do init funkce a získat stejné chování.
- README (nebo docs) obsahuje krátký návod: kde breakpointy vzít (v4 vs. v3) a jak je případně předat.
- Žádná breaking change – stávající použití bez custom breakpointů funguje dál s výchozí sadou.

## Repository

Projekt balíčku: https://github.com/kittlerstudio/tailwind-breakpoint-indicator
