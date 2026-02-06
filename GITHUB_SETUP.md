# Průvodce: Initial Commit a Založení Repozitáře přes GitHub CLI

Tento dokument popisuje kompletní proces vytvoření initial commitu a založení repozitáře na GitHubu pomocí GitHub CLI.

## Předpoklady

- Nainstalovaný Git
- Nainstalovaný GitHub CLI (`gh`)
- Projekt připravený k commitu

## Krok 1: Inicializace Git Repozitáře

```bash
git init
```

Tento příkaz vytvoří nový Git repozitář v aktuálním adresáři.

## Krok 2: Přidání Souborů do Staging Area

```bash
git add .
```

Přidá všechny soubory v aktuálním adresáři do staging area. Můžete také přidat konkrétní soubory pomocí `git add <soubor>`.

**Poznámka:** Na Windows můžete vidět varování o konverzi LF na CRLF - to je normální a neovlivní funkčnost.

## Krok 3: Vytvoření Initial Commitu

```bash
git commit -m "Initial commit"
```

Vytvoří první commit s popisnou zprávou. Můžete použít jakoukoli zprávu, která popisuje změny.

## Krok 4: Přihlášení do GitHub CLI

```bash
gh auth login --git-protocol https --hostname github.com
```

Tento příkaz:
- Otevře webový prohlížeč pro autentizaci
- Zobrazí jednorázový kód pro ověření
- Po úspěšné autentizaci vás přihlásí do GitHub CLI

**Alternativně** můžete použít:
```bash
gh auth login --web
```

## Krok 5: Vytvoření Repozitáře na GitHubu

### Možnost A: Automatické vytvoření s pushnutím

```bash
gh repo create <název-repozitáře> --public --source=. --remote=origin --push
```

Kde:
- `<název-repozitáře>` - název vašeho repozitáře (např. `test-vue-tailwind`)
- `--public` - vytvoří veřejný repozitář (nebo použijte `--private` pro soukromý)
- `--source=.` - použije aktuální adresář jako zdroj
- `--remote=origin` - nastaví remote s názvem "origin"
- `--push` - automaticky pushne změny

### Možnost B: Ruční vytvoření a push

Pokud automatické vytvoření nefunguje:

1. Vytvořte repozitář:
```bash
gh repo create <název-repozitáře> --public
```

2. Přidejte remote (pokud ještě není):
```bash
git remote add origin https://github.com/<username>/<název-repozitáře>.git
```

3. Pushněte změny:
```bash
git push -u origin main
```

## Krok 6: Nastavení Hlavní Větve na `main` (Doporučeno)

GitHub nyní standardně používá `main` místo `master`. Pokud máte lokálně `master`, můžete to změnit:

### 6.1: Přejmenování Lokální Větve

```bash
git branch -m master main
```

### 6.2: Pushnutí Nové Větve

```bash
git push -u origin main
```

### 6.3: Nastavení `main` jako Výchozí Větve na GitHubu

```bash
gh repo edit --default-branch main
```

### 6.4: Smazání Staré Větve `master` z GitHubu

```bash
git push origin --delete master
```

### 6.5: Nastavení `main` jako Výchozí pro Budoucí Repozitáře

```bash
git config --global init.defaultBranch main
```

## Kompletní Příklad

```bash
# 1. Inicializace
git init

# 2. Přidání souborů
git add .

# 3. Initial commit
git commit -m "Initial commit"

# 4. Přihlášení (pokud ještě nejste přihlášeni)
gh auth login --git-protocol https --hostname github.com

# 5. Vytvoření repozitáře a push
gh repo create test-vue-tailwind --public --source=. --remote=origin --push

# 6. (Volitelné) Změna z master na main
git branch -m master main
git push -u origin main
gh repo edit --default-branch main
git push origin --delete master
git config --global init.defaultBranch main
```

## Ověření Stavu

Po dokončení můžete ověřit stav pomocí:

```bash
# Zobrazí všechny větve
git branch -a

# Zobrazí remote repozitáře
git remote -v

# Zobrazí stav repozitáře
git status
```

## Řešení Problémů

### Problém: "gh auth login" vyžaduje autentizaci
- Ujistěte se, že máte nainstalovaný GitHub CLI
- Postupujte podle pokynů v prohlížeči
- Pokud máte problémy s oprávněními, použijte `--required_permissions ['all']`

### Problém: Nelze smazat větev `master`
- Nejdříve nastavte `main` jako výchozí větev: `gh repo edit --default-branch main`
- Pak můžete smazat `master`: `git push origin --delete master`

### Problém: Remote už existuje
- Pokud remote "origin" už existuje, můžete ho aktualizovat:
```bash
git remote set-url origin https://github.com/<username>/<název-repozitáře>.git
```

## Odkazy

- [GitHub CLI Dokumentace](https://cli.github.com/)
- [Git Dokumentace](https://git-scm.com/doc)
- [GitHub Repozitář](https://github.com/kittlerstudio/test-vue-tailwind)

---

*Tento dokument byl vytvořen na základě praktického procesu založení repozitáře.*
