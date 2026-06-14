using System.Threading.Tasks;
using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface INote8ReviewService
    {
        Task<Note8CandidateData> SearchCandidatesAsync(string companyName);
        Task<ReviewFetchResult> FetchReviewsAsync(string slug, Note8CandidateData candidateData);
    }
}

