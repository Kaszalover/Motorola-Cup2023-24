# MotorolaScienceCup2023/24


# Uruchomienie gier
   ## Instalacja 
 1) Wymagany jest nodejs (projekt był tworzony na wersji 18.12.1) `https://nodejs.org/en`
 2) Należy zklonować repozytorium z `main` gałęzi
 3) Każda z gier posiada podkatalog:
    - vector-games - Asteroids
    - tempest - Tempest
    - battle-zone - Battlezone
 4) Aby uruchomić pojedyńczą gre należy przejść do podkatalogu gry
 5) Należ odtworzyć konsole (linia poleceń Windows cmd lub terminal Visual Studio Code) w katalogu gry
 6) W lini poleceń uruchomić instalowanie pakietów komędą `npm install`
 7) Uruchamianie lokalnego serwera gry poprzez komędę `npm run start`
 8) Otwarcię gry w przeglądarcę internetowej Firefox poprzez wpisanie adresu `http://localhost:8080/` - miłej zabawy ;)

### O przrebiegu tworzenia gier (+zdj)
 - [Link do dysku z muzyką i grafiką do gier](https://drive.google.com/drive/folders/1xx7LVTg1YcPu37kwsXzmjCOeuViGavda)
		 +zdjęcia szblonowe
 
 - [Zdjęcia z procesu twożenia gry](https://drive.google.com/drive/folders/1HpnXf_Mlc18I0p0auctnNKQs48KZV0QZ?usp=sharing) <= warto zajrzeć;)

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
- [x] stworzenie funkcji sprtawdzającej koliz na podstawie Boud boxów(+dodanie wybuchów )
- [x] wykończenie gry => stworzenie menu, dodanie muzyki nagranej przez olę, nałorzenie filtra(blur)
- [x]  dodanie punktacji i żyć
- [x]  ulepszenie funkcji losującej asteroidy tak by utworzyć levele
- [x]  Dodanie dodatku: gwiazdy po ktorej zestrzelenu gracz jest niesmiertelny przez pare sekund 

#### !!!
- gracz jest nieśmiertelny zaraz po rozpoczęciu gry lub po utracię życia
- gracz rozpoczyna z trzema życiami lecz za zdobytę punkty mogą mu dodać żyć(sześć żyć to max)
- na tatek działa bezwładność;)
- gwiazda pojawia sie raz na jakis czs, by zdobyc chwilowa niesmiertelność trzeba ją zestrzelić 
  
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
- [x] Dodanie ruchu poszczególnym przeciwniką oraz graczowi po slotach toru
- [x] Stworzenie funkcji strzelania, podpięcie jej do przeciwników oraz gracz
- [x] Dopisanie kolizji poszczególnych elementów gry
- [x] Uwzględnienie specjalnych właściwości poszczególnych przeciwników ich ruchu
- [x] Dodanie funkcji zmieniającej tor po usunięciu wszystkich przeciwników
- [x] Zaimplementowanie funkcji tworzącej levele oraz zwiększającej trudność gry
- [x] To danie do kolizji grafiki wybuchu, jednej odpowiadającej wybuchowi statku, a jednej wybuchowi przeciwnika
- [x] Podpięcie klawisz x do Superzapper
- [x] Zrobienie przyjść pomiędzy Levelami(ala 3d) + dodanie "avoid spikes"
- [x] Stworzenie stanów gry takich jak "menu", "gra" i "over"
- [x] Dodanie tekstów
- [x] Podpięcie muzyki
- [x] Dodanie dodatku: trzy autorskie tory (teraz łącznie jest ich 19!)


#### !!!
- na klawiszy x uruchamia się Superzapper, który niszczy wszystkich widocznych przeciwników na platformie. Urzycie go jest możliwe tylko raz na poziom!!!
- kolizja jest oparta na slotach i dystancie elemętów

  
### linki do wiadomosci o Tempest :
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
- [x] Stworzenie elemętów otoczenia: elemętów za którymi można się kryć, tła
- [x] Utworzenie areny oraz dodanie elementów otoczenia
- [x] Dodanie przeciwników oraz stworznie ich róchów
- [x] Dodanie stzrelania gracza i przeciwników(+grafika pocisku)
- [x] Podpięcie klawiszy do róchów gracza
- [x] Dodanie funkcji zwiększającej trudność wraz z ilością pokonanych przeciwników
- [x] Zrobienie kolizji wszystkich elemętów: przciwnik, garcz, pocisk, elemęty areny
- [x] Zrobienie grafiki wybuchu x2 (do przeciwników i nieruchomych obiektów)
- [x] Stworzenie stanów gry takich jak "menu", "gra" i "over"
- [x] Dodanie muzyki
- [x] Dodanie punktacji
- [x] Stworzenie radaru
- [x] Dodanie filtra (ala retro)

### !!!
- W tej grze kolizja została zrobiona na kołach (punkt i promien).
- Była to chba najciekawsza gra do zrobiena z uwagi na grafikę tam wykożystywaną
- Niestety jest to ostatnia gra, na którą czasu trochę zabrakło by ją okrzątnąc

  ### linki do Battlezone :
 1)	https://youtu.be/e5_MXGkLvpI?si=eNdpI_vtVXg7tlO4
 2)	https://gamesnostalgia.com/game/battlezone_#download-section
 3)	https://videogamehistory.fandom.com/wiki/Battlezone
 4)	https://thegamehoard.com/2020/03/26/battlezone-arcade/
 5)	https://www.retrogamedeconstructionzone.com/2020/04/battlezone-modelling-3-d-vector-baddies.html
 6)	https://6502disassembly.com/va-battlezone/objects.html



<h3 align="left">Languages and Tools:</h3>
<p align="left"> <a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg" alt="html5" width="40" height="40"/> </a> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> </a> </p>



