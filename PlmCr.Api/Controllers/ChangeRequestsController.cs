using Microsoft.AspNetCore.Mvc;
using PlmCr.Api.Models;
using PlmCr.Api.Services;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace PlmCr.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChangeRequestsController : ControllerBase
    {
        private readonly ChangeRequestService _service;
        public ChangeRequestsController(ChangeRequestService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _service.GetAllAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var cr = await _service.GetByIdAsync(id);
            return cr == null ? NotFound() : Ok(cr);
        }

        [HttpPost]
        public async Task<IActionResult> Create(ChangeRequest cr)
        {
            await _service.AddAsync(cr);
            return CreatedAtAction(nameof(GetById), new { id = cr.Id }, cr);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, ChangeRequest cr)
        {
            if (id != cr.Id) return BadRequest();
            await _service.UpdateAsync(cr);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteAsync(id);
            return NoContent();
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> ChangeStatus(int id, [FromBody] string newStatus)
        {
            await _service.ChangeStatusAsync(id, newStatus);
            return NoContent();
        }

        [HttpGet("filter")]
        public async Task<IActionResult> GetFiltered([FromQuery] string? status, [FromQuery] string? sort)
        {
            var results = await _service.GetFilteredAsync(status, sort);
            return Ok(results);
        }

        [HttpGet("top-artifacts")]
        public async Task<IActionResult> GetTopArtifacts([FromQuery] int topN = 3)
        {
            var results = await _service.GetTopArtifactsAsync(topN);
            return Ok(results);
        }

        [HttpGet("status-counts")]
        public async Task<IActionResult> GetStatusCounts()
        {
            var results = await _service.GetStatusCountsAsync();
            return Ok(results);
        }

    }
}
