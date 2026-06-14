using System.Threading.Tasks;

namespace cvinsight.Server.Interfaces
{
    public interface IGlassdoorSearchService
    {
        Task<(string? slug, string? host, string? html)> SearchGlassdoorSlugHostAndHtmlAsync(string companyName);
    }
}

