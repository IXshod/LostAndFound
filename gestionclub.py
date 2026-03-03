import films
import collection
import datetime

class GestionClub:
    def __init__(self):
        self.collections = {}
    
    def ajouter_film(self):
        try:
            nom_collection = input("Entrez le nom de la collection: ")
            if nom_collection not in self.collections:
                print("Collection n'existe pas.")
                return
            titre = input("Titre du film: ")
            realisateur = input("Réalisateur: ")
            annee_str = input("Année: ")
            annee = int(annee_str)
            genre = input("Genre: ")
            date_modification = datetime.datetime.now().isoformat()
            film_obj = films.film(titre, realisateur, annee, genre, date_modification)
            self.collections[nom_collection].ajouter_film(film_obj)
            print("Film ajouté.")
        except ValueError as e:
            print(f"Erreur de saisie: {e}")
        except Exception as e:
            print(f"Erreur inattendue: {e}")
    
    def afficher_collection(self):
        nom_collection = input("Entrez le nom de la collection: ")
        if nom_collection not in self.collections:
            print("Collection n'existe pas.")
            return
        self.collections[nom_collection].afficher_collection()
    
    def sauvegarder_collection(self):
        nom_collection = input("Entrez le nom de la collection: ")
        if nom_collection not in self.collections:
            print("Collection n'existe pas.")
            return
        try:
            self.collections[nom_collection].sauvegarder()
            print("Collection sauvegardée.")
        except Exception as e:
            print(f"Erreur lors de la sauvegarde: {e}")
    
    def charger_collection(self):
        nom = input("Entrez le nom de la collection à charger: ")
        try:
            coll = collection.Collection(nom, [])
            coll.charger()
            self.collections[nom] = coll
            print("Collection chargée.")
        except FileNotFoundError:
            print("Fichier non trouvé.")
        except Exception as e:
            print(f"Erreur lors du chargement: {e}")
    
    def run(self):
        while True:
            print("\nMenu:")
            print("1. Ajouter un film")
            print("2. Afficher collection")
            print("3. Sauvegarder collection")
            print("4. Charger collection")
            print("5. Quitter")
            choix = input("Choisissez une option: ")
            try:
                if choix == "1":
                    self.ajouter_film()
                elif choix == "2":
                    self.afficher_collection()
                elif choix == "3":
                    self.sauvegarder_collection()
                elif choix == "4":
                    self.charger_collection()
                elif choix == "5":
                    break
                else:
                    print("Option invalide.")
            except Exception as e:
                print(f"Erreur inattendue: {e}")

if __name__ == "__main__":
    gestion = GestionClub()
    gestion.run()
