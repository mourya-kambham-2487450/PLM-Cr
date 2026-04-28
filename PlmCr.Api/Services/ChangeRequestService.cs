using PlmCr.Api.Models;
using PlmCr.Api.Repositories;

namespace PlmCr.Api.Services
{
    public class ChangeRequestService
    {
        private readonly IChangeRequestRepository _repo;
        public ChangeRequestService(IChangeRequestRepository repo) => _repo = repo;

        public Task<IEnumerable<ChangeRequest>> GetAllAsync() => _repo.GetAllAsync();
        public Task<ChangeRequest?> GetByIdAsync(int id) => _repo.GetByIdAsync(id);
        public Task AddAsync(ChangeRequest cr) => _repo.AddAsync(cr);
        public Task UpdateAsync(ChangeRequest cr) => _repo.UpdateAsync(cr);
        public Task DeleteAsync(int id) => _repo.DeleteAsync(id);

        public async Task<bool> ChangeStatusAsync(int id, string newStatus)
        {
            var cr = await _repo.GetByIdAsync(id);
            if (cr == null) return false;

            cr.Status = newStatus;
            await _repo.UpdateAsync(cr);
            return true;
        }

        public Task<IEnumerable<ChangeRequest>> GetFilteredAsync(string? status, string? sort) => 
            _repo.GetFilteredAsync(status, sort);

        public Task<IEnumerable<object>> GetTopArtifactsAsync(int topN) =>
            _repo.GetTopArtifactsAsync(topN);

        public Task<IEnumerable<object>> GetStatusCountsAsync() =>
            _repo.GetStatusCountsAsync();


    }
}
