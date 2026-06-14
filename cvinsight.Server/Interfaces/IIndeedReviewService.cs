using System.Threading.Tasks;
using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface IIndeedReviewService
    {
        Task<ReviewFetchResult> GetIndeedReviewsAsync(string companyName);
    }
}

