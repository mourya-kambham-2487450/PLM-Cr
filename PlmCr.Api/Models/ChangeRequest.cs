namespace PlmCr.Api.Models
{
    public class ChangeRequest
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Status { get; set; } = "Open";
        public ICollection<TraceLink> TraceLinks { get; set; } = new List<TraceLink>();

    }
}
