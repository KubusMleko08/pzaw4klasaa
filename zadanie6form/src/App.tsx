import { useState } from "react";

export default function Postac() {
  const [name, setName] = useState("");
  const [race, setRace] = useState("");
  const [characterClass, setCharacterClass] = useState("");
  const [level, setLevel] = useState("1");
  const [describe, setDescribe] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [postac, setPostac] = useState<{
    name: string;
    race: string;
    characterClass: string;
    level: string;
    describe: string;
    isPublic: boolean;
  } | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    let newErrors: { [key: string]: string } = {};

    if (name.trim().length < 3 || name.trim().length > 20) {
      newErrors.name = "Imię musi mieć od 3 do 20 znaków.";
    }

    if (race === "") {
      newErrors.race = "Wybierz rasę.";
    }

    if (characterClass === "") {
      newErrors.characterClass = "Wybierz klasę.";
    }

    if (level === "" || !Number.isInteger(Number(level)) || Number(level) < 1 || Number(level) > 100) {
      newErrors.level = "Poziom musi być liczbą od 1 do 100.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setPostac({ name, race, characterClass, level, describe, isPublic });
    } else {
      setPostac(null);
    }
  }

  return (
    <div>
      <h2>Tworzenie postaci RPG</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Imię postaci:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            style={{ borderColor: errors.name ? "red" : "gray" }}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="race">Rasa:</label>
          <select
            id="race"
            value={race}
            onChange={(event) => setRace(event.target.value)}
            style={{ borderColor: errors.race ? "red" : "gray" }}
          >
            <option value="">Wybierz rasę</option>
            <option value="Człowiek">Człowiek</option>
            <option value="Elf">Elf</option>
            <option value="Krasnolud">Krasnolud</option>
            <option value="Ork">Ork</option>
          </select>
          {errors.race && <p style={{ color: "red" }}>{errors.race}</p>}
        </div>

        <div>
          <label htmlFor="characterClass">Klasa:</label>
          <select
            id="characterClass"
            value={characterClass}
            onChange={(event) => setCharacterClass(event.target.value)}
            style={{ borderColor: errors.characterClass ? "red" : "gray" }}
          >
            <option value="">Wybierz klasę</option>
            <option value="Wojownik">Wojownik</option>
            <option value="Mag">Mag</option>
            <option value="Łucznik">Łucznik</option>
          </select>
          {errors.characterClass && <p style={{ color: "red" }}>{errors.characterClass}</p>}
        </div>

        <div>
          <label htmlFor="level">Poziom:</label>
          <input
            id="level"
            type="number"
            min="1"
            max="100"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            style={{ borderColor: errors.level ? "red" : "gray" }}
          />
          {errors.level && <p style={{ color: "red" }}>{errors.level}</p>}
        </div>

        <div>
          <label htmlFor="describe">Opis:</label>
          <textarea
            id="describe"
            value={describe}
            maxLength={200}
            onChange={(event) => setDescribe(event.target.value)}
          />
          <p>{describe.length}/200 znaków</p>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(event) => setIsPublic(event.target.checked)}
            />
            Postać publiczna
          </label>
        </div>

        <button type="submit">Utwórz postać</button>
      </form>

      {postac && (
        <div>
          <h2>{postac.name}</h2>
          <p>Rasa: {postac.race}</p>
          <p>Klasa: {postac.characterClass}</p>
          <p>Poziom: {postac.level}</p>
          <p>Opis: {postac.describe}</p>
          <p>Status: {postac.isPublic ? "Publiczna" : "Prywatna"}</p>
        </div>
      )}
    </div>
  );
}
