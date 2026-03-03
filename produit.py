class Produit:
    """Classe représentant un produit e-commerce avec gestion de TVA."""
    
    # Attribut de classe : taux de TVA par défaut (20%)
    taux_tva = 0.20
    
    def __init__(self, nom: str, prix_ht: float):
        """Constructeur qui initialise le nom et le prix hors taxe du produit."""
        self.nom = nom
        self.prix_ht = prix_ht
    
    def prix_ttc(self) -> float:
        """Calcule et retourne le prix TTC en utilisant le taux de TVA de la classe."""
        return self.prix_ht * (1 + Produit.taux_tva)
    
    def __str__(self) -> str:
        """Retourne une chaîne lisible pour les clients/marketing."""
        return f"Produit : {self.nom} - Prix TTC : {self.prix_ttc()} €"
    
    def __repr__(self) -> str:
        """Retourne une chaîne technique non ambiguë pour les développeurs."""
        return f"Produit(nom='{self.nom}', prix_ht={self.prix_ht})"
    
    def __eq__(self, other) -> bool:
        """Compare deux produits selon leur nom et prix HT (égalité de valeurs)."""
        if not isinstance(other, Produit):
            return False
        return self.nom == other.nom and self.prix_ht == other.prix_ht


# Tests manuels
if __name__ == "__main__":
    # Création des produits
    p1 = Produit("Laptop", 1000)
    p2 = Produit("Laptop", 1000)
    p3 = Produit("Souris", 20)
    
    # Test __str__ (affichage client)
    print(p1)  # Doit afficher : Produit : Laptop - Prix TTC : 1200.0 €
    
    # Test __repr__ (affichage technique)
    print(repr(p3))  # Doit afficher : Produit(nom='Souris', prix_ht=20)
    
    # Test __eq__ (égalité de valeurs)
    print(p1 == p2)  # Doit retourner True (égalité de valeurs)
    print(p1 is p2)  # Doit retourner False (pas le même objet en mémoire)
    
    # Test attribut de classe (modification du taux de TVA)
    print(f"Avant modification - Prix TTC: {p1.prix_ttc()}")  # 1200.0
    Produit.taux_tva = 0.25
    print(f"Après modification - Prix TTC: {p1.prix_ttc()}")  # Doit passer à 1250.0
