using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface IMatchingService
    {
        Task<MatchingResult> AnalyzeMatching(string resume, string jd);
    }
}

