using Microsoft.EntityFrameworkCore;
using PlmCr.Api.Models;

namespace PlmCr.Api.Data
{
    public class PlmCrDbContext : DbContext
    {
        public PlmCrDbContext(DbContextOptions<PlmCrDbContext> options) : base(options) { }
        
        public DbSet<ChangeRequest> ChangeRequests { get; set; }
        public DbSet<Artifact> Artifacts { get; set; }
        public DbSet<TraceLink> TraceLinks { get; set; }

    }
}
