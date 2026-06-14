using cvinsight.Server.Models;

namespace cvinsight.Server.Interfaces
{
    public interface IAnalyzeService
    {
        Task<AnalyzeResult> Analyze(AnalyzeRequest request);
    }
}

