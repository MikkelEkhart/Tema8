# HAUS Centre Commercial - Teknisk Dokumentation

dokumentationen for vores webshop-projekt, HAUS. Her er en kort gennemgang af, hvordan vi har bygget siden rent teknisk.

## 1. Opbygning, Flow og Navngivning
Vores side er bygget op, så JavaScript (JS) gør det meste af det hårde arbejde for os. 
* **Flowet:** Når en bruger f.eks. klikker på en kategori, kigger vores JS på URL'en for at se, hvad brugeren vil have. Så spørger scriptet vores API (DummyJSON) om de rigtige produkter, og til sidst bygger JS'en HTML'en og sætter den ind på siden.
* **Navngivning:** For at holde orden har vi brugt `kebab-case` (f.eks. `.product-card`) til vores CSS-klasser, fordi det er nemt at læse i HTML. I JavaScript har vi brugt `camelCase` (f.eks. `showProducts()`), da det er standarden der.

## 2. Forklarende kommentarer
Vi har sørget for at kommentere vores kode undervejs, så man nemt kan finde rundt:
* I `style.css` har vi brugt kommentarer som overskrifter (f.eks. `/* 4. PRODUKTER */`) for at dele koden op i logiske kasser.

## 3. Bæredygtighed
For at gøre sitet lidt "grønnere" og spare på dataforbruget, har vi tænkt over følgende:
* **Vi henter kun det nødvendige:** I stedet for at henter alle produkter i hele databasen på én gang, beder vi kun API'et om at sende præcis den kategori eller det ene produkt, brugeren har klikket på. Det sparer meget data.
* **Genbrug af CSS:** Vi har brugt CSS-variabler (`:root`) til farver og skrifttyper. Det gør filen mindre, og koden er nemmere at vedligeholde.

## 4. Git og Branches
Vi har brugt Git til at holde styr på vores versioner, så vi ikke ødelagde noget ved et uheld.
* Vores `main` branch har vi kun brugt til kode, vi vidste, der virkede.
* Når vi skulle bygge noget nyt (f.eks. produktlisten eller produktsiden), oprettede vi en ny branch.
* Når den nye branch var færdig og testet, brugte vi terminalen til at flette den sammen med main (`git merge branch-navn`) og lagde det hele op på GitHub.

## 5. Databasestruktur (JSON)
Vores data kommer fra DummyJSON. Dataen bliver leveret i JSON-format, hvilket i praksis fungerer som lister og objekter, vi kan dykke ned i med JavaScript.
For hvert produkt trækker vi specifikke data ud:
* `id`: Til at lave linket til den enkelte produktside.
* `title` og `price`: Navn og pris.
* `images`: Et array af billeder, hvor vi vælger det første (index `[0]`) for at få et billede i god kvalitet i stedet for små thumbnails.
