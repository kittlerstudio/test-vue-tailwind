# Oprava balíčku @kittler/tailwind-breakpoint-indicator

## Problém

Balíček `@kittler/tailwind-breakpoint-indicator` verze 1.0.0 byl publikován na npm bez sestavených souborů. V publikovaném balíčku chybí složka `dist/`, která obsahuje:
- `index.js` (CommonJS build)
- `index.esm.js` (ESM build)
- `index.d.ts` (TypeScript definice)
- `styles.css` (CSS styly)

## Současný stav

V `package.json` jsou správně nastavené exporty:
```json
{
  "main": "./dist/index.js",
  "module": "./dist/index.esm.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.esm.js",
      "require": "./dist/index.js"
    },
    "./styles": "./dist/styles.css"
  },
  "files": ["dist", "README.md", "LICENSE"],
  "scripts": {
    "prepublishOnly": "npm run build"
  }
}
```

Ale při instalaci balíčku z npm chybí celá složka `dist/`.

## Požadované řešení

1. **Zkontroluj build konfiguraci** - ujisti se, že `vite.config.ts` správně generuje všechny potřebné soubory včetně:
   - TypeScript definic (pomocí `vite-plugin-dts`)
   - CSS souboru (`styles.css`)
   - ESM a CommonJS buildů

2. **Otestuj lokální build**:
   ```bash
   npm run build
   ```
   Ověř, že se vytvoří složka `dist/` s všemi potřebnými soubory.

3. **Zkontroluj `.npmignore` nebo `.gitignore`** - ujisti se, že `dist/` není ignorován při publikaci.

4. **Publikuj novou verzi**:
   ```bash
   npm version patch  # nebo minor/major podle potřeby
   npm publish
   ```
   Script `prepublishOnly` by měl automaticky spustit build před publikací.

5. **Ověř publikaci** - po publikaci zkontroluj, že balíček obsahuje `dist/` složku:
   ```bash
   npm pack --dry-run
   ```
   nebo
   ```bash
   npm pack
   tar -tzf *.tgz | grep dist
   ```

## Očekávaná struktura po opravě

Po správné publikaci by měl balíček obsahovat:
```
@kittler/tailwind-breakpoint-indicator/
├── dist/
│   ├── index.js
│   ├── index.esm.js
│   ├── index.d.ts
│   └── styles.css
├── LICENSE
├── README.md
└── package.json
```

## Testování

Po opravě by mělo být možné importovat bez chyb:
```typescript
import '@kittler/tailwind-breakpoint-indicator/styles'
import '@kittler/tailwind-breakpoint-indicator'
```

nebo

```typescript
import '@kittler/tailwind-breakpoint-indicator/styles'
import { initBreakpointHelper } from '@kittler/tailwind-breakpoint-indicator'
```

## Repository

Repository: https://github.com/kittlerstudio/tailwind-breakpoint-indicator.git
