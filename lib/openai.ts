const DEFAULT_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_MODEL = "gpt-4.1-mini";

interface ResponsesApiTextOutput {
  type: string;
  text?: string;
}

interface ResponsesApiOutputItem {
  type: string;
  content?: ResponsesApiTextOutput[];
}

interface ResponsesApiResult {
  output?: ResponsesApiOutputItem[];
  output_text?: string;
  error?: {
    message?: string;
  };
}

export async function requestModelJson(prompt: string) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("服务端缺少 OPENAI_API_KEY 环境变量");
  }

  const baseUrl = process.env.OPENAI_BASE_URL || DEFAULT_BASE_URL;
  const model = process.env.OPENAI_MODEL || DEFAULT_MODEL;

  const response = await fetch(`${baseUrl}/responses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: prompt
    }),
    cache: "no-store"
  });

  const payload = (await response.json()) as ResponsesApiResult;

  if (!response.ok) {
    throw new Error(payload.error?.message || "模型接口调用失败");
  }

  if (payload.output_text) {
    return payload.output_text;
  }

  const text = payload.output
    ?.flatMap((item) => item.content || [])
    .map((item) => item.text || "")
    .join("\n")
    .trim();

  if (!text) {
    throw new Error("模型未返回有效内容");
  }

  return text;
}
