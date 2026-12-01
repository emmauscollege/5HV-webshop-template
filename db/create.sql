-- Dit bestand maakt de database van de webshop.
-- Elke keer dat je de server start (bash start.sh) wordt de database
-- helemaal opnieuw gemaakt met de opdrachten hieronder.

-- Tabellen maken

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code VARCHAR(15),
  name VARCHAR(255),
  description TEXT,
  price NUMERIC(10, 2)
);

-- Tabellen vullen met gegevens
-- Het id hoef je niet in te vullen, dat telt de database zelf op (1, 2, 3, ...).
-- Het plaatje van een product is web/images/<id>.jpg

INSERT INTO products (name, description, code, price) VALUES ('French Film', 'Mauris enim leo, rhoncus sed, vestibulum sit amet, cursus id.', '816905633-0', 10.5);
INSERT INTO products (name, description, code, price) VALUES ('Post Mortem', 'Nulla ut erat id mauris vulputate elementum. Nullam varius.', '077030122-3', 11);
INSERT INTO products (name, description, code, price) VALUES ('Scarlet and the Black, The', 'Pellentesque at nulla. Suspendisse potenti.', '445924201-X', 13.5);
INSERT INTO products (name, description, code, price) VALUES ('Aquí llega Condemor, el pecador de la pradera', 'Duis bibendum, felis sed interdum venenatis, turpis enim blandit mi, in porttitor pede justo eu massa.', '693155505-7', 13.5);
INSERT INTO products (name, description, code, price) VALUES ('Kiss for Corliss, A (Almost a Bride)', 'Nulla ut erat id mauris vulputate elementum. Nullam varius. Nulla facilisi.', '686928463-6', 14);
INSERT INTO products (name, description, code, price) VALUES ('Velvet Goldmine', 'Nam ultrices, libero non mattis pulvinar, nulla pede ullamcorper augue, a suscipit nulla elit ac nulla.', '492662523-7', 14);
