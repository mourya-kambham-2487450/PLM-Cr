using PlmCr.Api.Models;

namespace PlmCr.Api.Repositories
{
    public interface IChangeRequestRepository
    {
        Task<IEnumerable<ChangeRequest>> GetAllAsync();
        Task<ChangeRequest?> GetByIdAsync(int id);
        Task AddAsync(ChangeRequest cr);
        Task UpdateAsync(ChangeRequest cr);
        Task DeleteAsync(int id);


        Task<IEnumerable<ChangeRequest>> GetFilteredAsync(string? status, string? sort);
        Task<IEnumerable<object>> GetTopArtifactsAsync(int topN);
        Task<IEnumerable<object>> GetStatusCountsAsync();
    }
}
