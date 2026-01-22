ALTER TABLE users
ADD COLUMN password_hash VARCHAR(255);

-- Päivitetään olemassa oleville käyttäjille oletusarvo
-- (esim. väliaikainen salasana, joka on jo hashattu)
UPDATE users
SET password_hash = '$2b$10$examplehashedpassword'
WHERE password_hash IS NULL;