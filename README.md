# MotorolaScienceCup2023/24


# Uruchomienie gier
   ## Instalacja 
 1) Wymagany jest nodejs (projekt był tworzony na wersji 18.12.1) `https://nodejs.org/en`
 2) Należy sklonować repozytorium z `main` gałęzi lub pobrać zipa i go rozpakować 
 3) Każda z gier posiada podkatalog:
    - vector-games - Asteroids
    - tempest - Tempest
    - battle-zone - Battlezone
 4) Aby uruchomić pojedynczą grę należy przejść do podkatalogu gry
 5) Należ odtworzyć konsolę (linia poleceń Windows cmd lub terminal Visual Studio Code) w katalogu gry
 6) W linii poleceń uruchomić instalowanie pakietów komendą `npm install`
 7) Uruchamianie lokalnego serwera gry poprzez komendę `npm run start`
 8) Otwarcie gry w przeglądarce internetowej Firefox poprzez wpisanie adresu `http://localhost:8080/` - miłej zabawy ;)

### O przebiegu tworzenia gier (+zdj)
 - [Link do dysku z muzyką i grafiką do gier](https://drive.google.com/drive/folders/1xx7LVTg1YcPu37kwsXzmjCOeuViGavda)
		 +zdjęcia szablonowe
 
 - [Zdjęcia z procesu tworzenia gry](https://drive.google.com/drive/folders/1HpnXf_Mlc18I0p0auctnNKQs48KZV0QZ?usp=sharing) <= warto zajrzeć;)

# Asteroids - game
### Przewodnik po klawiszach
  | **strzałka w lewo**| obrót w lewo            |
  |:-------------------|:------------------------|
  |**strzałka w prawo**|obrót w prawo            |
  |**strzałka w górę** | poruszanie się do przodu|
  |**spacja**          |wystrzelenie pocisku     |


### Tworzenie gry:
- [x] stworzenie garfiki(gracz, asteroidy, ufo, wybuch, pocisk)
- [x] dodanie ruchu do gry-poruszanie statkiem za pomocą klawiszy
- [x] dodanie funkcji losującej rodzaj i wielkość asteroidy(+wprowadzenie ruchu asteroidy)
- [x] dodanie poruszającego się ufo
- [x] dodanie strzelania (ufo,gracz)
- [x] stworzenie funkcji sprawdzającej kolize na podstawie Boud boxów(+dodanie wybuchów )
- [x] wykończenie gry => stworzenie menu, dodanie muzyki nagranej przez Olę, nałożenie filtra(blur)
- [x]  dodanie punktacji i żyć
- [x]  ulepszenie funkcji losującej asteroidy tak by utworzyć levele
- [x]  Dodanie dodatku: gwiazdy, po której zestrzelenu gracz jest nieśmiertelny przez parę sekund 

#### !!!
- gracz jest nieśmiertelny zaraz po rozpoczęciu gry lub po utracię życia
- gracz rozpoczyna z trzema życiami, lecz zdobyte punkty mogą mu dodać żyć(sześć żyć to max)
- na statek działa bezwładność;)
- gwiazda pojawia się raz na jakiś czas, by zdobyć chwilową nieśmiertelność trzeba ją zestrzelić 
  
### linki do wiadomości o Asteroids(reference):
1)    https://www.echalk.co.uk/amusements/Games/asteroidsClassic/ateroids.html


# Tempest
### Przewodnik po klawiszach
  | **strzałka w lewo**|przejście lewo             |
  |:-------------------|:-------------------------|
  |**strzałka w prawo**|przejście prawo             |
  |**klawisz x**       | Uruchomienie Superzappera|
  |**spacja**          |wystrzelenie pocisku      |

  ### Tworzenie gry:
- [x] Stworzenie grafiki postaci(4 x przeciwnicy, gracz)
- [x] Stworzenie 16 torów oraz **dodanie ruchu kamery by tory wyglądały jak w 3d**
- [x] Dodanie ruchu poszczególnym przeciwnikom oraz graczowi po slotach toru
- [x] Stworzenie funkcji strzelania, podpięcie jej do przeciwników oraz gracza
- [x] Dopisanie kolizji poszczególnych elementów gry
- [x] Uwzględnienie specjalnych właściwości poszczególnych przeciwników i ich ruchu
- [x] Dodanie funkcji zmieniającej tor po usunięciu wszystkich przeciwników
- [x] Zaimplementowanie funkcji tworzącej levele oraz zwiększającej trudność gry
- [x] Dodanie do kolizji grafiki wybuchu, jednej odpowiadającej wybuchowi statku, a jednej wybuchowi przeciwnika
- [x] Podpięcie klawisza "x" do Superzapper
- [x] Zrobienie przyjść pomiędzy Levelami(a'la 3d) + dodanie "avoid spikes"
- [x] Stworzenie stanów gry takich jak "menu", "gra" i "over"
- [x] Dodanie tekstów
- [x] Podpięcie muzyki
- [x] Wymyślenie i realizacja dodatku: trzy autorskie tory (teraz łącznie jest ich 19!)


#### !!!
- na klawiszu "x" uruchamia się Superzapper, który niszczy wszystkich widocznych przeciwników na platformie. Użycie go jest możliwe tylko raz na jeden poziom!!!
- kolizja jest oparta na slotach i dystansie elementów

  
### linki do wiadomości o Tempest :
 1)	https://www.mobygames.com/game/23846/tempest/screenshots/
 2)	https://strategywiki.org/wiki/Tempest/Gameplay
 3)	https://youtu.be/AiTgA3ZOoSo?feature=shared
 4)	https://youtu.be/AMto2HJJSSA?si=r-r6ywOCELkQBW1G

   
# Battlezone

### Przewodnik po klawiszach
  | **strzałka w lewo**| obrót w lewo            |
  |:-------------------|:------------------------|
  |**strzałka w prawo**|obrót w prawo            |
  |**strzałka w górę** | poruszanie się do przodu|
  |**strzałka w dòl**  | poruszanie się do tyłu	 |
  |**spacja**          |wystrzelenie pocisku     |
	
 ### Tworzenie gry;
- [x] Stworzenie grafiki wektorowej(3d) wszystkich elementów: czołg, super czołg, ufo, pocisk
- [x] Stworzenie elementów otoczenia: elementów, za którymi można się kryć, tła
- [x] Utworzenie areny oraz dodanie elementów otoczenia
- [x] Dodanie przeciwników oraz stworznie ich ruchów
- [x] Dodanie strzelania gracza i przeciwników(+grafika pocisku)
- [x] Podpięcie klawiszy do ruchów gracza
- [x] Dodanie funkcji zwiększającej trudność wraz z ilością pokonanych przeciwników
- [x] Zrobienie kolizji wszystkich elemętów: przciwnik, garcz, pocisk, elemęty areny
- [x] Zrobienie grafiki wybuchu x2 (do przeciwników i nieruchomych obiektów)
- [x] Stworzenie stanów gry takich jak "menu", "gra" i "over"
- [x] Dodanie muzyki
- [x] Dodanie punktacji
- [x] Stworzenie radaru
- [x] Dodanie filtra (a'la retro)

### !!!
- W tej grze kolizja została zrobiona na kołach (punkt i promień).
- Była to chyba najciekawsza gra do zrobiena z uwagi na grafikę tam wykorzystywaną
- Niestety jest to ostatnia gra, na którą czasu trochę zabrakł,o by ją okrzątnąć, uporządkować

  ### linki do Battlezone :
 1)	https://youtu.be/e5_MXGkLvpI?si=eNdpI_vtVXg7tlO4
 2)	https://gamesnostalgia.com/game/battlezone_#download-section
 3)	https://videogamehistory.fandom.com/wiki/Battlezone
 4)	https://thegamehoard.com/2020/03/26/battlezone-arcade/
 5)	https://www.retrogamedeconstructionzone.com/2020/04/battlezone-modelling-3-d-vector-baddies.html
 6)	https://6502disassembly.com/va-battlezone/objects.html



<h3 align="left">Languages and Tools:</h3>
<p align="left"> <a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg" alt="html5" width="40" height="40"/> </a> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> </a> </p>



