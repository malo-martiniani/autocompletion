-- Script de base de données pour l'autocomplétion de jeux vidéo
-- Date : 2026-01-21

CREATE DATABASE IF NOT EXISTS autocompletion;
USE autocompletion;

DROP TABLE IF EXISTS videogames;

CREATE TABLE videogames (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  genre VARCHAR(80) NOT NULL,
  platform VARCHAR(80) NOT NULL,
  release_year INT NOT NULL,
  developer VARCHAR(100) NOT NULL
);

INSERT INTO videogames (title, genre, platform, release_year, developer) VALUES
  ('The Legend of Zelda: Breath of the Wild', 'Action-Adventure', 'Nintendo Switch', 2017, 'Nintendo'),
  ('Super Mario Odyssey', 'Platformer', 'Nintendo Switch', 2017, 'Nintendo'),
  ('Red Dead Redemption 2', 'Action-Adventure', 'PS4 / Xbox One / PC', 2018, 'Rockstar Games'),
  ('The Witcher 3: Wild Hunt', 'RPG', 'PS4 / Xbox One / PC', 2015, 'CD Projekt Red'),
  ('Elden Ring', 'Action-RPG', 'PS5 / Xbox Series / PC', 2022, 'FromSoftware'),
  ('God of War', 'Action-Adventure', 'PS4 / PC', 2018, 'Santa Monica Studio'),
  ('God of War Ragnarök', 'Action-Adventure', 'PS5 / PS4', 2022, 'Santa Monica Studio'),
  ('Hollow Knight', 'Metroidvania', 'Switch / PC / PS4 / Xbox One', 2017, 'Team Cherry'),
  ('Hades', 'Roguelike', 'Switch / PC / PS5 / Xbox', 2020, 'Supergiant Games'),
  ('Celeste', 'Platformer', 'Switch / PC / PS4 / Xbox One', 2018, 'Matt Makes Games'),
  ('Minecraft', 'Sandbox', 'Multi', 2011, 'Mojang'),
  ('Stardew Valley', 'Simulation', 'Multi', 2016, 'ConcernedApe'),
  ('Overwatch', 'Shooter', 'PC / PS4 / Xbox One / Switch', 2016, 'Blizzard Entertainment'),
  ('Fortnite', 'Battle Royale', 'Multi', 2017, 'Epic Games'),
  ('Apex Legends', 'Battle Royale', 'Multi', 2019, 'Respawn Entertainment'),
  ('League of Legends', 'MOBA', 'PC', 2009, 'Riot Games'),
  ('Dota 2', 'MOBA', 'PC', 2013, 'Valve'),
  ('Counter-Strike 2', 'Shooter', 'PC', 2023, 'Valve'),
  ('Cyberpunk 2077', 'RPG', 'PS5 / Xbox Series / PC', 2020, 'CD Projekt Red'),
  ('Final Fantasy VII Remake', 'RPG', 'PS4 / PS5 / PC', 2020, 'Square Enix'),
  ('Final Fantasy X', 'RPG', 'PS2 / Multi', 2001, 'Square Enix'),
  ('Grand Theft Auto V', 'Action-Adventure', 'PS5 / Xbox Series / PC', 2013, 'Rockstar Games'),
  ('Assassin''s Creed Odyssey', 'Action-RPG', 'PS4 / Xbox One / PC', 2018, 'Ubisoft'),
  ('Assassin''s Creed Valhalla', 'Action-RPG', 'PS5 / Xbox Series / PC', 2020, 'Ubisoft'),
  ('Resident Evil 4', 'Survival Horror', 'Multi', 2005, 'Capcom'),
  ('Resident Evil 2', 'Survival Horror', 'Multi', 1998, 'Capcom'),
  ('Metroid Dread', 'Metroidvania', 'Nintendo Switch', 2021, 'MercurySteam'),
  ('Pokémon Scarlet', 'RPG', 'Nintendo Switch', 2022, 'Game Freak'),
  ('Pokémon Violet', 'RPG', 'Nintendo Switch', 2022, 'Game Freak'),
  ('The Last of Us Part II', 'Action-Adventure', 'PS4 / PS5', 2020, 'Naughty Dog');
