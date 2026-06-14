using System.Threading.Tasks;

namespace cvinsight.Server.Interfaces
{
    public interface IIndeedSearchService
    {
        Task<(string? slug, string? host, string? html)> SearchIndeedSlugHostAndHtmlAsync(string companyName);
    }
}

