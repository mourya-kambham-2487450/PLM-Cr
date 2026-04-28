using Microsoft.EntityFrameworkCore;
using PlmCr.Api.Data;
using PlmCr.Api.Models;
using PlmCr.Api.Repositories;
using PlmCr.Api.Services;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.ReferenceHandler =
        System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
});
builder.Services.AddEndpointsApiExplorer();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<PlmCrDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<IChangeRequestRepository, ChangeRequestRepository>();
builder.Services.AddScoped<ChangeRequestService>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<PlmCrDbContext>();
    context.Database.EnsureCreated();

    if (!context.ChangeRequests.Any())
    {
        var statuses = new[] { "Open", "In Progress", "Closed" };
        for(int i = 1; i<=30; i++)
        {
            context.ChangeRequests.Add(new ChangeRequest
            {
                Title = $"Change Request {i}",
                Status = statuses[i % 3]
            });
        }
        context.SaveChanges();
    }

    if (!context.Artifacts.Any())
    {
        context.Artifacts.AddRange(
            new Artifact { Type = "Requirement", Ref = "ART-REQ-001" },
            new Artifact { Type = "Design", Ref = "ART-DES-001" },
            new Artifact { Type = "TestCase", Ref = "ART-TST-001" },
            new Artifact { Type = "Code", Ref = "ART-COD-001" },
            new Artifact { Type = "Document", Ref = "ART-DOC-001" }
        );
        context.SaveChanges();
    }

    if (!context.TraceLinks.Any())
    {
        var random = new Random(42);
        for (int i = 1; i <= 30; i++)
        {
            context.TraceLinks.Add(new TraceLink
            {
                ChangeRequestId = i,
                ArtifactId = random.Next(1,6)
            });
        }
        context.SaveChanges();
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors();

app.UseAuthorization();

app.MapControllers();

app.MapScalarApiReference(options =>
{
    options.Title = "PLM Change Request API";
    options.Theme = ScalarTheme.Moon;
});

app.Run();
