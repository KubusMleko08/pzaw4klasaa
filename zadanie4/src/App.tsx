import React, { useState } from "react";
import "./App.css";

interface KartaFilmuProps {
  tytul: string;
  rok: number;
  plakat: string;
}

function KartaFilmu({ tytul, rok, plakat }: KartaFilmuProps) {
  function handleClick() {
    console.log("Wybrano film: " + tytul);
  }

  function pokazSzczegoly(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    console.log("Pokaż szczegóły dla " + tytul);
  }

  return (
    <div className="karta" onClick={handleClick}>
      <img src={plakat} alt={tytul} />
      <h2>{tytul}</h2>
      <p>Rok wydania: {rok}</p>
      <button onClick={pokazSzczegoly}>Pokaż szczegóły</button>
    </div>
  );
}

interface KartaKsiazkiProps {
  tytul: string;
  rok: number;
  okladka: string;
  strony: number;
}

function KartaKsiazki({ tytul, rok, okladka, strony }: KartaKsiazkiProps) {
  return (
    <div className="karta">
      <img src={okladka} alt={tytul} />
      <h2>{tytul}</h2>
      <p>Rok wydania: {rok}</p>
      <p>Liczba stron: {strony}</p>
    </div>
  );
}

interface UtworProps {
  nazwa: string;
  czas: string;
}

function Utwor({ nazwa, czas, onClick }: UtworProps & { onClick: () => void }) {
  return (
    <li onClick={onClick} className="utwor">
      {nazwa} - {czas}
    </li>
  );
}

interface AlbumProps {
  tytul: string;
  wykonawca: string;
  gatunek: string;
  rok: number;
  okladka: string;
  utwory: UtworProps[];
}

function Album({ tytul, wykonawca, gatunek, rok, okladka, utwory }: AlbumProps) {
  function handleSongClick(nazwaUtworu: string) {
    console.log("Wybrano utwór: " + nazwaUtworu + " z " + tytul);
  }

  return (
    <div className="karta">
      <img src={okladka} alt={tytul} />
      <h2>{tytul}</h2>
      <p>Wykonawca: {wykonawca}</p>
      <p>Gatunek: {gatunek}</p>
      <p>Rok wydania: {rok}</p>

      <h3>Lista utworów:</h3>
      <ul>
        {utwory.map((utwor, index) => (
          <Utwor
            key={index}
            nazwa={utwor.nazwa}
            czas={utwor.czas}
            onClick={() => handleSongClick(utwor.nazwa)}
          />
        ))}
      </ul>
    </div>
  );
}

function App() {
  const [movieSearch, setMovieSearch] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [albumSearch, setAlbumSearch] = useState("");

  const filmy = [
    {
      tytul: "Lalka",
      rok: 2026,
      plakat: "https://th.bing.com/th/id/OIF.uIAYnUUfh6GGcbGKXdgIgw?w=143&h=215&c=7&r=0&o=7&pid=1.7&rm=3"
    },
    {
      tytul: "Bękarty wojny",
      rok: 2015,
      plakat: "https://tse4.mm.bing.net/th/id/OIP.pUo-P1MfBZTqBFxoVvwaNgHaJ4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      tytul: "Matrix",
      rok: 1999,
      plakat: "https://c8.alamy.com/comp/RYBGNN/joe-pantoliano-laurence-fishburne-keanu-reevescarrie-anne-moss-poster-the-matrix-1999-RYBGNN.jpg"
    }
  ];

  const ksiazki = [
    {
      tytul: "48 praw wladzy",
      rok: 1998,
      strony: 288,
      okladka: "https://th.bing.com/th/id/OIP.2vl3jS9wh_Z9a5Qm3XsdLgHaKi?w=200&h=284&c=7&r=0&o=7&pid=1.7&rm=3"
    },
    {
      tytul: "Mein Kampf",
      rok: 1927,
      strony: 320,
      okladka: "https://th.bing.com/th/id/OIP.w7YPWXs4ROldBGnCnTVdEQHaJ4?w=144&h=192&c=7&r=0&o=7&pid=1.7&rm=3"
    },
    {
      tytul: "Hobbit",
      rok: 1937,
      strony: 320,
      okladka: "data:image/webp;base64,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"
    }
  ];

  const albumy = [
    {
      tytul: "Dirt",
      wykonawca: "ALice IN Chains",
      gatunek: "Grunge",
      rok: 1991,
      okladka: "https://tse4.mm.bing.net/th/id/OIP.1BL0BMoDwNhofWlC_0dNxwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      utwory: [
        { nazwa: "Them bones", czas: "2:49" },
        { nazwa: "Rain when I die", czas: "4:57" },
        { nazwa: "Sickman", czas: "5:39" },
        { nazwa: "Would?", czas: "2:50" }
      ]
    },
    {
      tytul: "The Dark Side of the Moon",
      wykonawca: "Pink Floyd",
      gatunek: "Rock progresywny",
      rok: 1973,
      okladka: "https://th.bing.com/th/id/OIP.Q_VqE6x543ThTvM_8TNGJwHaE8?w=288&h=192&c=7&r=0&o=7&pid=1.7&rm=3",
      utwory: [
        { nazwa: "Speak to Me", czas: "1:30" },
        { nazwa: "Breathe", czas: "2:43" },
        { nazwa: "Time", czas: "6:53" },
        { nazwa: "Money", czas: "6:22" },
        { nazwa: "Great Gig In The Sky", czas: "5:26" },
        { nazwa: "Us and Them", czas: "7:49" },
        { nazwa: "Any Color you Like", czas: "4:43" },
        { nazwa: "Brain Damage", czas: "2:49" },
        { nazwa: "Eclipse", czas: "2:26" }
      ]
    },
    {
      tytul: "AND JUSTICE FOR ALL",
      wykonawca: "Metallica",
      gatunek: "Trash-heavy Metal",
      rok: 1988,
      okladka: "https://th.bing.com/th/id/OIP.VLQ3fUBOVkQ4jFni7hdlLQHaHa?w=230&h=230&c=7&r=0&o=7&pid=1.7&rm=3",
      utwory: [
        { nazwa: "Blackened", czas: "6:49" },
        { nazwa: "Harvester of sorrow", czas: "7:57" },
        { nazwa: "And justice for all", czas: "10:24" },
        { nazwa: "One", czas: "7:49" }
      ]
    }
  ];

  const znalezioneFilmy = filmy.filter((film) =>
    film.tytul.toLowerCase().includes(movieSearch.toLowerCase())
  );

  return (
    <div className="aplikacja">
      <h1>Moja galeria filmikow</h1>
      <input
        id="movie-search"
        className="pole-szukaj"
        type="text"
        placeholder="Wpisz tytuł filmu"
        value={movieSearch}
        onChange={(event) => {
          setMovieSearch(event.target.value);
          console.log(event.target.value);
        }}
      />
      <p>Szukasz filmu: {movieSearch}</p>
      <div className="galeria">
        {znalezioneFilmy.length > 0 ? (
          znalezioneFilmy.map((film, index) => (
            <KartaFilmu
              key={index}
              tytul={film.tytul}
              rok={film.rok}
              plakat={film.plakat}
            />
          ))
        ) : (
          <p>Nie znaleziono filmów</p>
        )}
      </div>

      <h1>Katalog moich książek</h1>
      <input
        id="book-search"
        className="pole-szukaj"
        type="text"
        placeholder="Wpisz tytuł książki"
        value={bookSearch}
        onChange={(event) => {
          setBookSearch(event.target.value);
          console.log(event.target.value);
        }}
      />
      <p>Szukasz książki: {bookSearch}</p>
      <div className="galeria">
        {ksiazki
          .filter((ksiazka) => ksiazka.tytul.toLowerCase().includes(bookSearch.toLowerCase()))
          .map((ksiazka, index) => (
            <KartaKsiazki
              key={index}
              tytul={ksiazka.tytul}
              rok={ksiazka.rok}
              strony={ksiazka.strony}
              okladka={ksiazka.okladka}
            />
          ))}
      </div>

      <h1>Moje najlepsze albumy muzyczne:</h1>
      <input
        id="album-search"
        className="pole-szukaj"
        type="text"
        placeholder="Wpisz tytuł albumu"
        value={albumSearch}
        onChange={(event) => {
          setAlbumSearch(event.target.value);
          console.log(event.target.value);
        }}
      />
      <p>Szukasz albumu: {albumSearch}</p>
      <div className="galeria">
        {albumy
          .filter((album) => album.tytul.toLowerCase().includes(albumSearch.toLowerCase()))
          .map((album, index) => (
            <Album
              key={index}
              tytul={album.tytul}
              wykonawca={album.wykonawca}
              gatunek={album.gatunek}
              rok={album.rok}
              okladka={album.okladka}
              utwory={album.utwory}
            />
          ))}
      </div>
    </div>
  );
}

export default App;
