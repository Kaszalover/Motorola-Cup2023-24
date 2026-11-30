# MotorolaScienceCup2023/24 (3rd place)

Classic **vector-style arcade games** recreated in JavaScript as part of **Motorola Science Cup 2023/24**.

The repository contains **three independent games**:

* **Asteroids**
* **Tempest**
* **Battlezone**

Each game runs as a separate local application.

---

##  Running the games

### Requirements

* **Node.js** (project was created using version **18.12.1**)

  * [https://nodejs.org/en](https://nodejs.org/en)

### Installation & launch

1. Clone the repository from the `main` branch or download the ZIP archive and extract it.
2. Each game is located in a separate directory:

   * `vector-games` – Asteroids
   * `tempest` – Tempest
   * `battle-zone` – Battlezone
3. Open the directory of the selected game.
4. Open a terminal (Windows cmd / PowerShell / VS Code terminal) in the game directory.
5. Install dependencies:

   ```bash
   npm install
   ```
6. Run the local development server:

   ```bash
   npm run start
   ```
7. Open the game in **Firefox**:

   ```
   http://localhost:8080/
   ```

### More about the process 
 * [https://drive.google.com/drive/folders/1xx7LVTg1YcPu37kwsXzmjCOeuViGavda?usp=share_link](https://drive.google.com/drive/folders/1xx7LVTg1YcPu37kwsXzmjCOeuViGavda?usp=share_link)
---

## Games

### **Asteroids**

**Controls**

| Key         | Action       |
| ----------- | ------------ |
| Left Arrow  | Rotate left  |
| Right Arrow | Rotate right |
| Up Arrow    | Move forward |
| Space       | Shoot        |

**Implemented features**

* Vector graphics: player ship, asteroids, UFO, bullets, explosions
* Keyboard-based ship movement with inertia
* Randomized asteroid size and type with movement
* UFO movement and shooting
* Collision detection using bounding boxes
* Menu, background music, blur filter
* Score and lives system
* Level system based on asteroid generation
* Extra mechanic: star granting temporary immortality

**Gameplay notes**

* Player is immortal for a short time after game start and after losing a life
* Player starts with 3 lives (maximum 6, obtainable via score)
* Star appears periodically and grants temporary immortality after being shot

**References**

* [https://www.echalk.co.uk/amusements/Games/asteroidsClassic/asteroids.html](https://www.echalk.co.uk/amusements/Games/asteroidsClassic/asteroids.html)

---

### **Tempest**

**Controls**

| Key         | Action      |
| ----------- | ----------- |
| Left Arrow  | Move left   |
| Right Arrow | Move right  |
| Space       | Shoot       |
| X           | Superzapper |

**Implemented features**

* Player and four enemy types graphics
* 16 tracks with camera movement simulating 3D perspective
* Slot-based movement system for player and enemies
* Shooting system for player and enemies
* Collision system based on slots and distance
* Unique enemy behaviors
* Track switching after clearing all enemies
* Level system with increasing difficulty
* Explosion animations
* Superzapper mechanic (usable once per level)
* Level transitions with 3D effect
* Game states: menu, game, game over
* Music and on-screen texts
* Custom addition: three original tracks (total of 19)

**References**

* [https://www.mobygames.com/game/23846/tempest/screenshots/](https://www.mobygames.com/game/23846/tempest/screenshots/)
* [https://strategywiki.org/wiki/Tempest/Gameplay](https://strategywiki.org/wiki/Tempest/Gameplay)
* [https://youtu.be/AiTgA3ZOoSo](https://youtu.be/AiTgA3ZOoSo)
* [https://youtu.be/AMto2HJJSSA](https://youtu.be/AMto2HJJSSA)

---

### **Battlezone**

**Controls**

| Key         | Action        |
| ----------- | ------------- |
| Left Arrow  | Rotate left   |
| Right Arrow | Rotate right  |
| Up Arrow    | Move forward  |
| Down Arrow  | Move backward |
| Space       | Shoot         |

**Implemented features**

* Vector-based 3D graphics: tanks, UFOs, bullets
* Environment elements and background
* Arena-based gameplay
* Enemy AI and movement
* Shooting system for player and enemies
* Difficulty scaling based on defeated enemies
* Collision system based on circles (point + radius)
* Explosion animations for enemies and static objects
* Game states: menu, game, game over
* Score system and radar
* Retro-style visual filter

**Notes**

* Most technically demanding game due to vector 3D graphics
* Last project created – not fully polished due to time constraints

**References**

* [https://youtu.be/e5_MXGkLvpI](https://youtu.be/e5_MXGkLvpI)
* [https://gamesnostalgia.com/game/battlezone](https://gamesnostalgia.com/game/battlezone)_
* [https://videogamehistory.fandom.com/wiki/Battlezone](https://videogamehistory.fandom.com/wiki/Battlezone)
* [https://thegamehoard.com/2020/03/26/battlezone-arcade/](https://thegamehoard.com/2020/03/26/battlezone-arcade/)
* [https://www.retrogamedeconstructionzone.com/2020/04/battlezone-modelling-3-d-vector-baddies.html](https://www.retrogamedeconstructionzone.com/2020/04/battlezone-modelling-3-d-vector-baddies.html)
* [https://6502disassembly.com/va-battlezone/objects.html](https://6502disassembly.com/va-battlezone/objects.html)

---

<h3 align="left">Languages and Tools:</h3>
<p align="left"> <a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg" alt="html5" width="40" height="40"/> </a> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> </a> </p>

---

## 🇵🇱 Wersja polska

Klasyczne **gry arcade** stworzone w JavaScript w ramach **Motorola Science Cup 2023/24**.

Repozytorium zawiera **trzy niezależne gry**:

* **Asteroids**
* **Tempest**
* **Battlezone**

Każda gra działa jako osobna aplikacja uruchamiana lokalnie.

---

## Uruchomienie gier

### Wymagania

* **Node.js** (projekt był tworzony na wersji **18.12.1**)

  * [https://nodejs.org/en](https://nodejs.org/en)

### Instalacja i uruchomienie

1. Sklonuj repozytorium z gałęzi `main` lub pobierz ZIP i rozpakuj projekt.
2. Każda gra znajduje się w osobnym katalogu:

   * `vector-games` – Asteroids
   * `tempest` – Tempest
   * `battle-zone` – Battlezone
3. Przejdź do katalogu wybranej gry.
4. Otwórz terminal (cmd / PowerShell / terminal VS Code) w katalogu gry.
5. Zainstaluj zależności:

   ```bash
   npm install
   ```
6. Uruchom lokalny serwer:

   ```bash
   npm run start
   ```
7. Otwórz grę w przeglądarce **Firefox**:

   ```
   http://localhost:8080/
   ```

---

## Gry

### **Asteroids**

**Sterowanie**

| Klawisz          | Akcja          |
| ---------------- | -------------- |
| Strzałka w lewo  | Obrót w lewo   |
| Strzałka w prawo | Obrót w prawo  |
| Strzałka w górę  | Ruch do przodu |
| Spacja           | Strzał         |

**Zrealizowane elementy**

* Grafika wektorowa: statek, asteroidy, UFO, pociski, wybuchy
* Ruch statku sterowany klawiaturą (bezwładność)
* Losowanie wielkości i typu asteroid wraz z ruchem
* Ruch i strzelanie UFO
* System kolizji oparty na bounding boxach
* Menu, muzyka, filtr blur
* Punktacja i system żyć
* System poziomów
* Dodatek: gwiazda dająca chwilową nieśmiertelność

---

### **Tempest**

**Sterowanie**

| Klawisz          | Akcja        |
| ---------------- | ------------ |
| Strzałka w lewo  | Ruch w lewo  |
| Strzałka w prawo | Ruch w prawo |
| Spacja           | Strzał       |
| X                | Superzapper  |

**Zrealizowane elementy**

* Grafika gracza oraz czterech typów przeciwników
* 16 torów z ruchem kamery (efekt 3D)
* Ruch gracza i przeciwników po slotach
* System strzelania
* Kolizje oparte na slotach i dystansie
* Unikalne zachowania przeciwników
* System poziomów i rosnącej trudności
* Superzapper (raz na poziom)
* Przejścia między levelami

---

### **Battlezone**

**Sterowanie**

| Klawisz          | Akcja          |
| ---------------- | -------------- |
| Strzałka w lewo  | Obrót w lewo   |
| Strzałka w prawo | Obrót w prawo  |
| Strzałka w górę  | Ruch do przodu |
| Strzałka w dół   | Ruch do tyłu   |
| Spacja           | Strzał         |

**Zrealizowane elementy**

* Grafika wektorowa 3D wszystkich obiektów
* Arena gry i elementy otoczenia
* Przeciwnicy i ich zachowania
* System strzelania
* Kolizje oparte na kołach (punkt + promień)
* Radar, punktacja, filtr retro




<h3 align="left">Languages and Tools:</h3>
<p align="left"> <a href="https://www.w3.org/html/" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg" alt="html5" width="40" height="40"/> </a> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="javascript" width="40" height="40"/> </a> </p>



