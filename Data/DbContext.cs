using Microsoft.EntityFrameworkCore;
using GestionEquipements.Models;

namespace GestionEquipements.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Piece> Pieces { get; set; }
        public DbSet<Equipement> Equipements { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Piece>()
                .HasMany(p => p.Equipements)
                .WithOne(e => e.Piece)
                .HasForeignKey(e => e.PieceId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
