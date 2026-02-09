# Vue komponenty vs Vanilla HTML - Kdy použít co?

## Základní rozdíl

### Vanilla HTML (statické)
```html
<!-- index.html -->
<div class="feature-card">
  <h3>Rychlé</h3>
  <p>Optimalizované pro výkon</p>
</div>

<div class="feature-card">
  <h3>Responsivní</h3>
  <p>Perfektně vypadá na všech zařízeních</p>
</div>

<div class="feature-card">
  <h3>Bezpečné</h3>
  <p>Moderní bezpečnostní standardy</p>
</div>
```

**Problém:** Pokud chceš změnit design karty, musíš změnit HTML na 3 místech!

---

### Vue komponenta (znovupoužitelná)
```vue
<!-- FeatureCard.vue -->
<template>
  <div class="feature-card">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>
```

**Použití:**
```vue
<!-- LandingPage.vue -->
<template>
  <FeatureCard title="Rychlé" description="Optimalizované pro výkon" />
  <FeatureCard title="Responsivní" description="Perfektně vypadá na všech zařízeních" />
  <FeatureCard title="Bezpečné" description="Moderní bezpečnostní standardy" />
</template>
```

**Výhoda:** Změníš design jednou v `FeatureCard.vue` a změní se všude!

---

## Kdy použít Vue komponenty?

### ✅ POUŽÍVEJ Vue komponenty když:

1. **Opakuješ stejný kód**
   - Více karet, tlačítek, formulářových políček
   - Seznamy produktů, článků, komentářů

2. **Potřebuješ interaktivitu**
   - Tlačítka s logikou (toggle, modaly, dropdowny)
   - Formuláře s validací
   - Dynamický obsah (načítání dat z API)

3. **Chceš organizaci kódu**
   - Velké stránky rozdělit na menší části
   - Týmová spolupráce (každý pracuje na jiné komponentě)
   - Snadná údržba a testování

4. **Potřebuješ stav (state)**
   - Počítadla, košík, přihlášení uživatele
   - Filtry, vyhledávání
   - Animace a přechody

---

## Kdy použít Vanilla HTML?

### ✅ POUŽÍVEJ Vanilla HTML když:

1. **Statické stránky**
   - Jednoduché landing page bez interaktivity
   - Blog posty, dokumentace
   - Portfolio stránky

2. **SEO je kritické**
   - Server-side rendering (SSR) může být složitější
   - Pro jednoduché stránky může být vanilla HTML rychlejší

3. **Jednoduché projekty**
   - Malé projekty, kde Vue by byl overkill
   - Prototypy, rychlé testy

---

## Praktický příklad: Feature Cards

### Vanilla HTML přístup:
```html
<!-- index.html - 150 řádků kódu -->
<section>
  <div class="card">
    <div class="icon">⚡</div>
    <h3>Rychlé</h3>
    <p>Optimalizované pro výkon</p>
  </div>
  
  <div class="card">
    <div class="icon">📱</div>
    <h3>Responsivní</h3>
    <p>Perfektně vypadá na všech zařízeních</p>
  </div>
  
  <!-- ... dalších 10 karet ... -->
</section>
```

**Problém:** 
- Chceš změnit barvu karty? → Změň na 12 místech
- Chceš přidat hover efekt? → Přidej do každé karty
- Chceš změnit layout? → Změň všude

---

### Vue komponenta přístup:
```vue
<!-- FeatureCard.vue - 20 řádků -->
<template>
  <div class="card hover:shadow-lg transition">
    <div class="icon">{{ icon }}</div>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  description: string
}>()
</script>
```

```vue
<!-- LandingPage.vue - 10 řádků -->
<template>
  <section>
    <FeatureCard 
      icon="⚡" 
      title="Rychlé" 
      description="Optimalizované pro výkon" 
    />
    <FeatureCard 
      icon="📱" 
      title="Responsivní" 
      description="Perfektně vypadá na všech zařízeních" 
    />
    <!-- ... dalších 10 karet, ale jen 1 řádek každá ... -->
  </section>
</template>
```

**Výhoda:**
- Chceš změnit barvu karty? → Změň v `FeatureCard.vue` (1 místo)
- Chceš přidat hover efekt? → Přidej do `FeatureCard.vue` (1 místo)
- Chceš změnit layout? → Změň v `FeatureCard.vue` (1 místo)

---

## Interaktivita - hlavní rozdíl

### Vanilla HTML:
```html
<button onclick="alert('Kliknuto!')">Klikni</button>
```
- JavaScript je oddělený
- Těžší udržovat
- Globální scope (konflikty)

### Vue komponenta:
```vue
<template>
  <button @click="handleClick">Klikni</button>
  <p>Počet kliků: {{ count }}</p>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

function handleClick() {
  count.value++
}
</script>
```
- HTML, CSS a JS spolu v jednom souboru
- Reaktivní (automaticky se aktualizuje)
- Izolovaný scope (žádné konflikty)

---

## Shrnutí

| Aspekt | Vanilla HTML | Vue komponenty |
|--------|--------------|----------------|
| **Opakující se kód** | ❌ Kopírování | ✅ Znovupoužitelnost |
| **Interaktivita** | ⚠️ Složitá | ✅ Jednoduchá |
| **Údržba** | ❌ Těžká | ✅ Snadná |
| **Organizace** | ❌ Jeden velký soubor | ✅ Modulární |
| **Stav (state)** | ❌ Manuální | ✅ Automatický |
| **Výkon** | ✅ Rychlý | ✅ Rychlý (s optimalizací) |
| **SEO** | ✅ Vynikající | ⚠️ Vyžaduje SSR |

---

## Doporučení pro tvůj projekt

Pro **landing page s responsivním designem**:

✅ **Použij Vue komponenty pro:**
- Feature cards (opakují se)
- Navigation (může být interaktivní)
- Footer (znovupoužitelný)
- CTA sekce (může mít logiku)

❌ **Vanilla HTML by stačilo pro:**
- Jednoduchou statickou stránku
- Ale ztratil bys výhody Vue (organizace, údržba)

**Závěr:** Pro moderní webové aplikace je Vue (nebo React) standard, protože:
- Ušetříš čas při údržbě
- Kód je čitelnější a organizovanější
- Snadno přidáš interaktivitu
- Tým může pracovat paralelně na různých komponentách
