using System.Threading.Tasks;
using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface ICompanyReviewsService
    {
        Task<CompanyReviewResult> GetCompanyReviewsAsync(string companyName, string language = "vi");
    }
}

