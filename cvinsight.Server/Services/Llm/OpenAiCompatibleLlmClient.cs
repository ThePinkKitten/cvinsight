using System.Text;
using System.Text.Json;
using cvinsight.Server.Interfaces;
using cvinsight.Server.Models;

namespace cvinsight.Server.Services.Llm;

public sealed class OpenAiCompatible : ILLMClient
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly LlmSettings _settings;

    public OpenAiCompatible(IHttpClientFactory httpClientFactory, LlmSettings settings)
    {
        _httpClientFactory = httpClientFactory;
        _settings = settings;
    }

    public async Task<string> GetResponseAsync(
        IReadOnlyList<LlmChatMessage> messages,
        double temperature = 0,
        CancellationToken cancellationToken = default)
    {
        var requestBody = new
        {
            model = _settings.Model,
            messages = messages.Select(m => new { role = m.Role, content = m.Content }).ToArray(),
            temperature
        };

        var client = _httpClientFactory.CreateClient("llm");
        var requestUri = $"{_settings.BaseUrl}/chat/completions";
        var bodyJson = JsonSerializer.Serialize(requestBody);

        const int maxAttempts = 3;

        for (int attempt = 1; attempt <= maxAttempts; attempt++)
        {
            try
            {
                using var jsonContent = new StringContent(bodyJson, Encoding.UTF8, "application/json");
                using var response = await client.PostAsync(requestUri, jsonContent, cancellationToken);
                if (!response.IsSuccessStatusCode)
                {
                    var errorResponse = await response.Content.ReadAsStringAsync(cancellationToken);
                    Console.WriteLine($"[LLM Client] API Error: {response.StatusCode} - {errorResponse}");
                    response.EnsureSuccessStatusCode();
                }

                var responseJson = await response.Content.ReadAsStringAsync(cancellationToken);
                using var doc = JsonDocument.Parse(responseJson);

                return doc.RootElement
                    .GetProperty("choices")[0]
                    .GetProperty("message")
                    .GetProperty("content")
                    .GetString() ?? "";
            }
            catch (Exception ex) when (attempt < maxAttempts)
            {
                int delayMs = (int)(Math.Pow(2, attempt) * 1000) + Random.Shared.Next(0, 1000);
                Console.WriteLine($"[LLM Client] Attempt {attempt} failed: {ex.Message}. Retrying in {delayMs}ms...");
                await Task.Delay(delayMs, cancellationToken);
            }
        }

        throw new HttpRequestException("Can't get result from LLM.");
    }
}

