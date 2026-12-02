// Aplica máscara numérica. Ex.: applyMask("12345678901", "999.999.999-99")
export const applyMask = (value, mask) => {
  if (!mask) return value;

  let masked = "";
  let valueIndex = 0;
  const numbers = String(value ?? "").replace(/\D/g, "");

  for (
    let maskIndex = 0;
    maskIndex < mask.length && valueIndex < numbers.length;
    maskIndex++
  ) {
    if (mask[maskIndex] === "9") {
      masked += numbers[valueIndex];
      valueIndex++;
    } else {
      masked += mask[maskIndex];
    }
  }

  return masked;
};

export const formatDate = (value, withTime = false) => {
  if (!value) return "–";
  const text = String(value);
  const date = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!date) return text;
  const base = `${date[3]}/${date[2]}/${date[1]}`;
  const time = text.match(/[ T](\d{2}):(\d{2})/);
  return withTime && time ? `${base} ${time[1]}:${time[2]}` : base;
};

export const formatMoney = (value) => {
  if (value === null || value === undefined || value === "") return "–";
  const number = Number(value);
  if (Number.isNaN(number)) return String(value);
  return number.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

// Valor vindo da API -> valor do campo do formulário
export const toInputValue = (field, value) => {
  if (value === null || value === undefined) return "";
  const text = String(value);
  if (field.type === "date") return text.slice(0, 10);
  if (field.type === "datetime-local") return text.slice(0, 16).replace(" ", "T");
  if (field.mask) return applyMask(text, field.mask);
  return text;
};

// Valor do campo do formulário -> valor enviado para a API
export const toPayloadValue = (field, value) => {
  if (value === "" || value === null || value === undefined) return null;
  // A API de resgates exige "YYYY-MM-DD HH:MM:SS"
  if (field.type === "datetime-local") return `${String(value).replace("T", " ")}:00`;
  return value;
};
