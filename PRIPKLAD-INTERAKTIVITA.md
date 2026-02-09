# Praktický příklad: Interaktivita v Vue vs Vanilla HTML

## Úkol: Počítadlo kliků

### Vanilla HTML + JavaScript (složité)

**index.html:**
```html
<button id="clickBtn">Klikni</button>
<p>Počet kliků: <span id="count">0</span></p>

<script>
let count = 0
const btn = document.getElementById('clickBtn')
const countSpan = document.getElementById('count')

btn.addEventListener('click', () => {
  count++
  countSpan.textContent = count  // Musíš manuálně aktualizovat DOM!
})
</script>
```

**Problémy:**
- JavaScript je oddělený od HTML
- Musíš manuálně najít elementy (`getElementById`)
- Musíš manuálně aktualizovat DOM (`textContent`)
- Pokud máš více počítadel, musíš duplikovat kód
- Těžké debugovat, když se něco pokazí

---

### Vue komponenta (jednoduché)

**ClickCounter.vue:**
```vue
<template>
  <div>
    <button @click="count++">Klikni</button>
    <p>Počet kliků: {{ count }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
// To je vše! Vue automaticky aktualizuje DOM když se count změní
</script>
```

**Výhody:**
- HTML, CSS a JS spolu v jednom souboru
- Reaktivní: změna `count` automaticky aktualizuje DOM
- Žádné `getElementById` - Vue to dělá za tebe
- Snadno přidáš další počítadlo: `<ClickCounter />` `<ClickCounter />`
- Snadné debugování

---

## Úkol: Toggle menu (hamburger menu)

### Vanilla HTML + JavaScript

**index.html:**
```html
<button id="menuBtn">☰</button>
<nav id="menu" class="hidden">
  <a href="#">Home</a>
  <a href="#">About</a>
</nav>

<script>
const btn = document.getElementById('menuBtn')
const menu = document.getElementById('menu')

btn.addEventListener('click', () => {
  if (menu.classList.contains('hidden')) {
    menu.classList.remove('hidden')
  } else {
    menu.classList.add('hidden')
  }
})
</script>
```

**Problémy:**
- Složitá logika pro toggle
- Musíš kontrolovat třídu (`contains`, `remove`, `add`)
- Pokud máš více menu, duplikuješ kód

---

### Vue komponenta

**MobileMenu.vue:**
```vue
<template>
  <div>
    <button @click="isOpen = !isOpen">☰</button>
    <nav v-show="isOpen">
      <a href="#">Home</a>
      <a href="#">About</a>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
// `v-show` automaticky přepíná viditelnost podle `isOpen`
</script>
```

**Výhody:**
- Jednoduchá logika: `isOpen = !isOpen`
- `v-show` dělá vše za tebe
- Snadno přidáš animaci: `<nav v-show="isOpen" class="transition">`

---

## Úkol: Seznam s filtrováním

### Vanilla HTML + JavaScript

**index.html:**
```html
<input id="search" placeholder="Hledat...">
<ul id="list">
  <li>Apple</li>
  <li>Banana</li>
  <li>Cherry</li>
</ul>

<script>
const search = document.getElementById('search')
const list = document.getElementById('list')
const items = ['Apple', 'Banana', 'Cherry']

search.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase()
  list.innerHTML = ''  // Vymazat celý seznam!
  
  items.forEach(item => {
    if (item.toLowerCase().includes(query)) {
      const li = document.createElement('li')
      li.textContent = item
      list.appendChild(li)  // Manuálně vytvářet elementy!
    }
  })
})
</script>
```

**Problémy:**
- Musíš manuálně vytvářet DOM elementy (`createElement`)
- Musíš manuálně mazat a přidávat (`innerHTML = ''`)
- Složitá logika
- Pomalé při velkém množství dat

---

### Vue komponenta

**SearchableList.vue:**
```vue
<template>
  <div>
    <input v-model="searchQuery" placeholder="Hledat...">
    <ul>
      <li v-for="item in filteredItems" :key="item">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const items = ['Apple', 'Banana', 'Cherry']
const searchQuery = ref('')

const filteredItems = computed(() => {
  return items.filter(item => 
    item.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
// Vue automaticky aktualizuje seznam když se změní searchQuery!
</script>
```

**Výhody:**
- `v-model` automaticky synchronizuje input s proměnnou
- `v-for` automaticky vytváří elementy
- `computed` automaticky přepočítává když se změní `searchQuery`
- Žádné manuální DOM manipulace
- Rychlé díky Vue optimalizacím

---

## Shrnutí: Kdy použít Vue?

### ✅ Použij Vue když potřebuješ:

1. **Interaktivitu** - tlačítka, formuláře, modaly
2. **Dynamický obsah** - seznamy, které se mění
3. **Stav (state)** - počítadla, košík, přihlášení
4. **Opakující se komponenty** - karty, tlačítka, formulářová pole

### ❌ Vanilla HTML stačí když:

1. **Statická stránka** - žádná interaktivita
2. **Jednoduchý projekt** - malá stránka bez logiky
3. **SEO kritické** - i když Vue může být SEO-friendly s SSR

---

## Zkus si to!

V projektu máš `FeatureCard.vue` - zkus přidat interaktivitu:

```vue
<!-- FeatureCard.vue s interaktivitou -->
<template>
  <div 
    class="p-6 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
    @click="isExpanded = !isExpanded"
  >
    <div class="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
      <span class="text-2xl">{{ icon }}</span>
    </div>
    <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ title }}</h3>
    <p v-show="isExpanded" class="text-gray-600">{{ description }}</p>
    <p v-show="!isExpanded" class="text-gray-400 text-sm">Klikni pro více info...</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  icon: string
  title: string
  description: string
}>()

const isExpanded = ref(false)
</script>
```

Toto by v vanilla HTML vyžadovalo ~20 řádků JavaScriptu. Ve Vue je to 1 řádek: `isExpanded = !isExpanded`!
