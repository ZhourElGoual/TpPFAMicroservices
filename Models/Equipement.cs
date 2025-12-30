using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace GestionEquipements.Models
{
    public class Equipement
    {
        public int Id { get; set; }
        public string Nom { get; set; } = null!;
        public string Description { get; set; } = null!;
        public bool Etat { get; set; } // true = on, false = off

       
        public int PieceId { get; set; }

        [JsonIgnore]
        public Piece? Piece { get; set; }
    }
}
