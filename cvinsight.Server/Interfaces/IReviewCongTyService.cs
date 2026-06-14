using System.Threading.Tasks;
using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface IReviewCongTyService
    {
        Task<ReviewCongTyCandidateData> SearchCandidatesAsync(string companyName);
        Task<ReviewFetchResult> FetchReviewsAsync(string slug);
    }
}

