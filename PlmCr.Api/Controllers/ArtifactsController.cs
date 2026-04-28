using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PlmCr.Api.Data;
namespace PlmCr.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ArtifactsController : ControllerBase
    {
        private readonly PlmCrDbContext _context;
        public ArtifactsController(PlmCrDbContext context) => _context = context;
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var artifacts = await _context.Artifacts.ToListAsync();
            return Ok(artifacts);
        }
    }
}