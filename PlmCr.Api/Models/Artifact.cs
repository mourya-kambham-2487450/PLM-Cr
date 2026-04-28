namespace PlmCr.Api.Models
{
    public class Artifact
    {
        public int Id { get; set; }
        public string Type { get; set; } = string.Empty;
        public string Ref { get; set; } = string.Empty;
        public ICollection<TraceLink> TraceLinks { get; set; } = new List<TraceLink>();
    }
}
