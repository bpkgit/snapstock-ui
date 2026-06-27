const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export interface MatchedItem {
  name: string;
  quantity: string;
  unit_price: number;
  line_total: number;
}

export interface UnmatchedItem {
  raw_text: string;
  reason: string;
}

export interface QuotationResult {
  matched_items: MatchedItem[];
  unmatched_items: UnmatchedItem[];
  total: number;
  stage: string;
}

export async function generateQuotation(file: File): Promise<QuotationResult> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`${API_BASE_URL}/quotation`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Request failed (${response.status}): ${errorBody}`);
  }

  return response.json();
}
