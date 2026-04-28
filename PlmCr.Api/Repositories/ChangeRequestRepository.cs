using Microsoft.EntityFrameworkCore;
using PlmCr.Api.Data;
using PlmCr.Api.Models;

namespace PlmCr.Api.Repositories
{
    public class ChangeRequestRepository : IChangeRequestRepository
    {
        private readonly PlmCrDbContext _context;
        public ChangeRequestRepository(PlmCrDbContext context) => _context = context;

        public async Task<IEnumerable<ChangeRequest>> GetAllAsync() =>
            await _context.ChangeRequests.ToListAsync();

        public async Task<ChangeRequest?> GetByIdAsync(int id) =>
            await _context.ChangeRequests.FindAsync(id);

        public async Task AddAsync(ChangeRequest cr)
        {
            _context.ChangeRequests.Add(cr);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(ChangeRequest cr)
        {
            _context.ChangeRequests.Update(cr);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var cr = await _context.ChangeRequests.FindAsync(id);
            if (cr != null)
            {
                _context.ChangeRequests.Remove(cr);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<IEnumerable<ChangeRequest>> GetFilteredAsync(string? status, string? sort)
        {
            IQueryable<ChangeRequest> query = _context.ChangeRequests;

            if (!string.IsNullOrEmpty(status))
            {
                query = query.Where(cr => cr.Status == status);
            }

            if (!string.IsNullOrEmpty(sort))
            {
                query = sort.ToLower() switch
                {
                    "title" => query.OrderBy(cr => cr.Title),
                    "status" => query.OrderBy(cr => cr.Status),
                    _ => query.OrderBy(cr => cr.Id)
                };
            }

            return await query.ToListAsync();
        }

        public async Task<IEnumerable<object>> GetTopArtifactsAsync(int topN)
        {
            var result = await _context.TraceLinks
                .Include(t => t.Artifact)
                .GroupBy(t => new { t.ArtifactId, t.Artifact.Ref })
                .Select(g => new
                {
                    ArtifactId = g.Key.ArtifactId,
                    ArtifactRef = g.Key.Ref,
                    ChangeRequestCount = g.Count()
                })
                .OrderByDescending(x => x.ChangeRequestCount)
                .Take(topN)
                .ToListAsync();

            return result;
        }

        public async Task<IEnumerable<object>> GetStatusCountsAsync()
        {
            var result = await _context.ChangeRequests
                .GroupBy(cr => cr.Status)
                .Select(g => new
                {
                    Status = g.Key,
                    Count = g.Count()
                })
                .ToListAsync();

            return result;
        }
    }
}
