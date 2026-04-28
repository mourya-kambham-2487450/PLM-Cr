using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PlmCr.Api.Data;
using PlmCr.Api.Models;

namespace PlmCr.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TraceLinksController : ControllerBase
    {
        private readonly PlmCrDbContext _context;
        public TraceLinksController(PlmCrDbContext context) => _context = context;

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var links = await _context.TraceLinks
                .Include(t => t.Artifact)
                .Include(t => t.ChangeRequest)
                .Select(t => new
                {
                    t.Id,
                    t.ChangeRequestId,
                    t.ArtifactId,
                    ArtifactRef = t.Artifact != null ? t.Artifact.Ref : null,
                    ArtifactType = t.Artifact != null ? t.Artifact.Type : null,
                    ChangeRequestTitle = t.ChangeRequest != null ? t.ChangeRequest.Title : null,
                    ChangeRequestStatus = t.ChangeRequest != null ? t.ChangeRequest.Status : null
                })
                .ToListAsync();
            return Ok(links);
        }
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] TraceLinkDto dto)
        {
            var link = new TraceLink
            {
                ChangeRequestId = dto.ChangeRequestId,
                ArtifactId = dto.ArtifactId
            };
            _context.TraceLinks.Add(link);
            await _context.SaveChangesAsync();
            return Ok(link);
        }
        public class TraceLinkDto
        {
            public int ChangeRequestId { get; set; }
            public int ArtifactId { get; set; }
        }
    }
}