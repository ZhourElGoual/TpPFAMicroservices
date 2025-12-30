using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionEquipements.Data;
using GestionEquipements.Models;

namespace GestionEquipements.Controllers
{
    [Authorize] //autorization pour jwt
    [ApiController] 
    [Route("api/[controller]")]
    public class EquipementsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EquipementsController(AppDbContext context)
        {
            _context = context;
        }

        
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Equipement>>> GetEquipements()
        {
            return await _context.Equipements.Include(e => e.Piece).ToListAsync();
        }

        
        [HttpGet("{id}")]
        public async Task<ActionResult<Equipement>> GetEquipement(int id)
        {
            var equipement = await _context.Equipements.Include(e => e.Piece)
                                                       .FirstOrDefaultAsync(e => e.Id == id);
            if (equipement == null)
                return NotFound();

            return equipement;
        }

       
        [HttpPost]
        public async Task<IActionResult> PostEquipement([FromBody] Equipement equipement)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Vérifier que la pièce existe
            var piece = await _context.Pieces.FindAsync(equipement.PieceId);
            if (piece == null)
                return BadRequest($"PieceId {equipement.PieceId} n'existe pas.");

            _context.Equipements.Add(equipement);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetEquipement), new { id = equipement.Id }, equipement);
        }


       
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEquipement(int id, Equipement equipement)
        {
            if (id != equipement.Id)
                return BadRequest();

            _context.Entry(equipement).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!EquipementExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEquipement(int id)
        {
            var equipement = await _context.Equipements.FindAsync(id);
            if (equipement == null)
                return NotFound();

            _context.Equipements.Remove(equipement);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool EquipementExists(int id)
        {
            return _context.Equipements.Any(e => e.Id == id);
        }
    }
}
