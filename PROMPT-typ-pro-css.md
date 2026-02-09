# Přidat TypeScript typy pro CSS subpath export

## Úkol

Balíček `@kittler/tailwind-breakpoint-indicator` exportuje CSS přes subpath `./styles`, ale chybí TypeScript typy. Uživatelé musí přidávat vlastní deklarace v `vite-env.d.ts`. Oprav to tak, aby balíček poskytoval typy automaticky.

## Co je potřeba

1. **Vytvoř `dist/styles.d.ts`** s obsahem:
   ```typescript
   declare const styles: string
   export default styles
   ```

2. **Uprav `package.json` exports** - přidej `types` pro `./styles`:
   ```json
   "exports": {
     ".": {
       "types": "./dist/index.d.ts",
       "import": "./dist/index.esm.js",
       "require": "./dist/index.js"
     },
     "./styles": {
       "types": "./dist/styles.d.ts",
       "default": "./dist/styles.css"
     }
   }
   ```

3. **Zajisti, že `styles.d.ts` je zahrnut v build procesu** - buď:
   - Přidej do `vite.config.ts` generování tohoto souboru
   - Nebo ho vytvoř ručně a zahrň do `files` v `package.json`

4. **Otestuj** - po publikaci by mělo být možné importovat bez vlastních deklarací:
   ```typescript
   import '@kittler/tailwind-breakpoint-indicator/styles'
   ```

## Výsledek

Po opravě uživatelé nebudou potřebovat vlastní deklarace v `vite-env.d.ts` - TypeScript najde typy automaticky z balíčku.
