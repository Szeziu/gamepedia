GAMEPEDIA — INTERAKTYWNE ARCHIWUM

Pliki strony:
- index.html — struktura strony
- style.css — cały wygląd, responsywność i animacje
- script.js — wydarzenia, filtry, wyszukiwanie i interakcje
- assets/moth.webp — logo ćmy

INSTALACJA NA GITHUB PAGES
1. Rozpakuj archiwum ZIP.
2. W repozytorium GitHub otwórz Add file → Upload files.
3. Wgraj index.html, style.css, script.js oraz folder assets (jeśli logo już jest w repozytorium, może pozostać bez zmian).
4. Zatwierdź przez Commit changes.

WAŻNE
GitHub Pages obsługuje statyczne pliki HTML, CSS i JavaScript, ale nie uruchamia PHP. PHP nie jest potrzebny do tej strony — wszystkie efekty i interakcje działają w przeglądarce. Nie ma dodatkowych bibliotek ani procesu budowania.

DODAWANIE WYDARZEŃ
Otwórz script.js i dopisz nowy obiekt w tablicy EVENTS, zachowując format:
{ date: 'YYYY-MM-DD', title: 'Nazwa wydarzenia', category: 'Serwer', description: '' }

Dostępne kategorie: Serwer, Impreza, Dramy, Ważne momenty.
Dłuższe etapy (klamry / okresy) są zapisane w tablicy ERAS w tym samym pliku.
