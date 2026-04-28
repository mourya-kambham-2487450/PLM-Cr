namespace PlmCr.Api.Models
{
    public class TraceLink
    {
        public int Id { get; set; }

        public int ChangeRequestId { get; set; }
        public ChangeRequest ChangeRequest { get; set; } = null!;

        public int ArtifactId { get; set; }
        public Artifact Artifact { get; set; } = null!;

    }
}
