using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface IFeedbackService
    {
        Task<FeedbackResult> AnalyzeFeedback(string resume, string jobDescription, MatchingResult matching, string language = "auto");
    }
}

