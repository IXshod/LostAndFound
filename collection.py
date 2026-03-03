import json
import datetime

class Collection:
    def __init__(self,nom,films):
        self.nom=nom
        self.films=films
    
    def ajouter_film(self, film):
        # Vérifier les doublons sur le titre
        for f in self.films:
            if f.titre == film.titre:
                raise ValueError("Film avec ce titre existe déjà.")
        # Mettre à jour la date de modification
        film.date_modification = datetime.datetime.now().isoformat()
        self.films.append(film)
    
    def afficher_collection(self):
        for film in self.films:
            print(f"Titre: {film.titre}, Réalisateur: {film.realisateur}, Année: {film.annee}, Genre: {film.genre}, Date modification: {film.date_modification}")
    
    def sauvegarder(self):
        with open(f"{self.nom}.json", 'w') as f:
            json.dump([film.__dict__ for film in self.films], f, indent=4)
    
    def charger(self):
        try:
            with open(f"{self.nom}.json", 'r') as f:
                data = json.load(f)
                from films import film  # Assuming film class is in films.py
                self.films = [film(**d) for d in data]
        except FileNotFoundError:
            print(f"Fichier {self.nom}.json non trouvé.")
    