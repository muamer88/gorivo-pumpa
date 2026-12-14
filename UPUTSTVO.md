# Gorivo – upis na pumpi

Mala aplikacija za upis sipanja na Petrol karticama. Potpuno je odvojena od GorivoLog-a, sa svojim linkom i svojom bazom.

- `index.html?kartica=LKW7` je stranica za vozače, jedna po kartici.
- `pregled.html` je pregled za nabavu (prijava, filteri, upozorenja, izvoz u Excel, linkovi kartica).
- `firestore.rules` su pravila baze. Vozači smiju samo upisati, a samo administrator čita i briše.

## Šta vozač upisuje

Upisuje broj otpremnice sa računa, ime i prezime, tablice, kilometre i bira službeno ili privatno.
Mobitel pamti ime, tablice i S/P. Ako nema interneta, upis se čuva na mobitelu i šalje se sam kad se uhvati signal.

## Pregled upozorava na

- kilometre manje od prethodnog upisa za iste tablice
- skok veći od 3.000 km
- istu otpremnicu upisanu više puta

## Postavljanje (jednom)

1. **GitHub:** napravi prazan javni repozitorij `gorivo-pumpa`, bez README-a. Nakon pusha uključi Settings → Pages → Deploy from a branch → `main` / root.
2. **Firebase:** otvori novi projekat `gorivo-pumpa` (Analytics nije potreban).
   - Build → Firestore Database → Create database → lokacija u Evropi → Production mode.
   - Build → Authentication → Get started → uključi Email/Password. Zatim Users → Add user, sa svojim e-mailom i lozinkom.
   - Authentication → Settings → Authorized domains → dodaj `muamer88.github.io`.
   - Project settings → Your apps → Web (`</>`) → registruj aplikaciju i kopiraj `firebaseConfig`.
3. Podaci iz `firebaseConfig` idu u `firebase-config.js`.
4. Firestore → Rules: zalijepi sadržaj `firestore.rules`, s tvojim e-mailom umjesto `ADMIN_EMAIL`, pa klikni Publish.

## Nova kartica

U pregledu, pod „Kartice i linkovi za vozače“, upiši oznaku (npr. `LKW3`), klikni Dodaj i pošalji vozačima link.
