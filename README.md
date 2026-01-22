## Salasanakirjautumisen tietokantamuutokset

Hakemisto `dbscripts` sisältää SQL-skriptin, joka lisää
salasanakirjautumista varten tarvittavan sarakkeen users-tauluun.

- ALTER TABLE: lisää password_hash-sarakkeen
- UPDATE: päivittää olemassa olevat käyttäjät