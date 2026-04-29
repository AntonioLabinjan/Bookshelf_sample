# Zadatak: "BookShelf" – Moja lista knjiga

**Predmet:** Programsko inženjerstvo  
**Tema:** Vue Router i Pinia  
**Okvirno trajanje:** 45–60 minuta

---

## Kontekst

Gradite mini aplikaciju **BookShelf** za praćenje knjiga koje čitate. Aplikacija ima dvije stranice i jedan Pinia store.

---

## Što treba napraviti

### 1. Postavljanje projekta

Kreirajte novi Vue projekt s uključenim **Vue Routerom** i **Piniom**:

```sh
npm create vue@latest
```

Odaberite `Yes` za Vue Router i Pinia.

---

### 2. Pinia store – `bookStore.js`

U mapi `src/stores/` napravite datoteku `bookStore.js`.

Store treba imati:

**State (reaktivne varijable):**
- `books` – lista knjiga, svaka knjiga je objekt s poljima: `id`, `title`, `author`, `read` (boolean)

**Getter (computed):**
- `readCount` – broj knjiga označenih kao pročitane

**Actions (funkcije):**
- `addBook(title, author)` – dodaje novu knjigu na listu (automatski generira `id`, `read` postavlja na `false`)
- `toggleRead(id)` – mijenja status `read` za knjigu s danim `id`-em
- `removeBook(id)` – uklanja knjigu s danim `id`-em

Store treba **perzistirati podatke** (`persist: true`) koristeći `pinia-plugin-persistedstate`.

> **Napomena:** Instalirajte plugin: `npm i pinia-plugin-persistedstate` i registrirajte ga u `main.js`.

---

### 3. Vue Router – `router/index.js`

Definirajte dvije rute:

| Path | Name | Komponenta |
|------|------|------------|
| `/` | `home` | `HomeView.vue` |
| `/book/:id` | `book` | `BookView.vue` |

Dodajte i **catch-all rutu** za nepostojeće stranice koja prikazuje poruku "Stranica ne postoji".

Postavite **navigation guard** (`beforeEach`) koji provjerava: ako korisnik pokuša otvoriti `/book/:id`, a knjiga s tim `id`-em **ne postoji** u storeu, preusmjerite ga na `/`.

---

### 4. HomeView.vue

Stranica prikazuje:
- **Formu** za dodavanje knjige: polja `Naslov` i `Autor`, dugme `Dodaj`
- **Listu svih knjiga** – za svaku knjigu prikazati:
  - Naslov i autor
  - Status: ✅ pročitana / 📖 čitam
  - Dugme `Detalji` koje vodi na `/book/:id` (koristite `RouterLink` ili `router.push`)
  - Dugme `Obriši`
- **Broj pročitanih knjiga** (koristite getter `readCount`)

---

### 5. BookView.vue

Stranica prikazuje detalje jedne knjige.

- Dohvatite `id` iz URL parametra (`$route.params.id` ili `defineProps`)
- Pronađite odgovarajuću knjigu u storeu
- Prikažite: naslov, autor, status
- Dugme `Označi kao pročitano / nepročitano` (poziva `toggleRead`)
- Dugme `Natrag` koje vodi na `/` (koristite `router.push` ili `router.back()`)

---

## Koncepti koje zadatak pokriva

| Koncept | Gdje |
|---------|------|
| Definiranje ruta | `router/index.js` |
| Dinamičke rute (`:id`) | ruta `/book/:id` |
| Catch-all ruta | `/:pathMatch(.*)* ` |
| Navigation guard (`beforeEach`) | zaštita `/book/:id` |
| `RouterLink` | linkovi u `HomeView` |
| `router.push` / `router.back()` | navigacija u `BookView` |
| Pinia `state` | lista knjiga |
| Pinia `getter` (computed) | `readCount` |
| Pinia `actions` | `addBook`, `toggleRead`, `removeBook` |
| `persist: true` | localStorage perzistencija |

---

## Bonus (za naprednije studente)

- Dodajte **tranzicije** između stranica (`<RouterView v-slot>` + `<Transition>`)
- Dodajte filter na `HomeView` – prikaži samo nepročitane knjige
- Dodajte `alias` – ruta `/knjige` vodi na istu stranicu kao `/`
