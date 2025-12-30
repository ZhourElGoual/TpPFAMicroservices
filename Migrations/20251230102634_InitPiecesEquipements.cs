using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GestionEquipements5.Migrations
{
    /// <inheritdoc />
    public partial class InitPiecesEquipements : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Description",
                table: "Pieces");

            migrationBuilder.DropColumn(
                name: "Prix",
                table: "Pieces");

            migrationBuilder.RenameColumn(
                name: "Type",
                table: "Equipements",
                newName: "Description");

            migrationBuilder.AddColumn<bool>(
                name: "Etat",
                table: "Equipements",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Etat",
                table: "Equipements");

            migrationBuilder.RenameColumn(
                name: "Description",
                table: "Equipements",
                newName: "Type");

            migrationBuilder.AddColumn<string>(
                name: "Description",
                table: "Pieces",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<decimal>(
                name: "Prix",
                table: "Pieces",
                type: "decimal(18,2)",
                nullable: false,
                defaultValue: 0m);
        }
    }
}
