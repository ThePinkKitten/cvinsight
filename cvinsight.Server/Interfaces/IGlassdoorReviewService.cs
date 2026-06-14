using System.Threading.Tasks;
using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface IGlassdoorReviewService
    {
        Task<ReviewFetchResult> GetGlassdoorReviewsAsync(string companyName, string language = "vi");
    }
}

