using Microsoft.AspNetCore.Mvc;
using cvinsight.Server.Interfaces;
using cvinsight.Server.Models;

namespace cvinsight.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Route("api/resume-analyses")]
    public class ResumeAnalysisController : ControllerBase
    {
        private readonly IAnalyzeService _analyzeService;
        public ResumeAnalysisController(IAnalyzeService analyzeService)
        {
            _analyzeService = analyzeService;
        }
        [HttpPost]
        [HttpPost("analyze")]
        public async Task<IActionResult> Analyze([FromBody] AnalyzeRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Resume) || string.IsNullOrWhiteSpace(request.JobDescription))
            {
                return BadRequest("Missing data");
            }
            var result = await _analyzeService.Analyze(request);

            return Ok(result);
        }
    }
}

