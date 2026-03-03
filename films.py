class film:
    genres_autorises = ["action", "comedie", "drame", "horreur", "science fiction", "documentaire"]

    def __init__(self, titre, realisateur, annee, genre, date_modification):
        self.titre = titre
        self.realisateur = realisateur
        self.annee = annee
        self.genre = genre
        self.date_modification = date_modification
        if genre not in film.genres_autorises:
            raise ValueError(f"Genre '{genre}' non autorisé. Genres autorisés: {film.genres_autorises}")
        
    def __str__(self):
        return f"{self.titre} ({self.annee}), Réalisé par {self.realisateur}, Genre: {self.genre}, Dernière modification: {self.date_modification}"
    
    def to_text(self):
        return f"{self.titre}|{self.realisateur}|{self.annee}|{self.genre}|{self.date_modification}"
    def from_text(cls, ligne):
        titre, realisateur, annee, genre, date_modification = ligne.strip().split("|")
        return cls(titre, realisateur, int(annee), genre, date_modification)@classmethod
    
    
    
