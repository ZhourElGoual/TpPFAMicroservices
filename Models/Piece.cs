using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace GestionEquipements.Models
{
    public class Piece
    {
        public int Id { get; set; }
        public string Nom { get; set; } = null!;

       
        public ICollection<Equipement> Equipements { get; set; } = new List<Equipement>();
    }
}
