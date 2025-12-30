using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionEquipements.Data;
using GestionEquipements.Models;

namespace GestionEquipements.Controllers
{
    [Authorize] // Nécessite un JWT valide
    [ApiController]
    [Route("api/[controller]")]
    public class PiecesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PiecesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/pieces
        //[HttpGet]
        //public async Task<IActionResult> GetPieces()
        //{
        //    var pieces = await _context.Pieces.ToListAsync();
        //    return Ok(pieces);
        //}

        // GET: api/pieces/{id}
        // GET: api/pieces
        [HttpGet]
        public async Task<IActionResult> GetPieces()
        {
            var pieces = await _context.Pieces
                                       .Include(p => p.Equipements) // <-- Inclure les équipements
                                       .ToListAsync();
            return Ok(pieces);
        }
        //[HttpGet("{id}")]
        public async Task<ActionResult<Piece>> GetPiece(int id)
        {
            var piece = await _context.Pieces.Include(p => p.Equipements)
                                             .FirstOrDefaultAsync(p => p.Id == id);

            if (piece == null)
                return NotFound();

            return piece;
        }

        // POST: api/pieces
        [HttpPost]
        public async Task<ActionResult<Piece>> CreatePiece(Piece piece)
        {
            _context.Pieces.Add(piece);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPiece), new { id = piece.Id }, piece);
        }

        // PUT: api/pieces/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePiece(int id, Piece piece)
        {
            if (id != piece.Id)
                return BadRequest();

            _context.Entry(piece).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PieceExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // DELETE: api/pieces/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePiece(int id)
        {
            var piece = await _context.Pieces.FindAsync(id);
            if (piece == null)
                return NotFound();

            _context.Pieces.Remove(piece); // <-- suppression une seule fois
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PieceExists(int id)
        {
            return _context.Pieces.Any(e => e.Id == id);
        }
    }
}
