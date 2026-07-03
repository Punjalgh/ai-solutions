function cleanText(value) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>]/g, '');
}

function cleanBody(body, fields) {
  const cleaned = {};
  fields.forEach((field) => {
    cleaned[field] = cleanText(body[field]);
  });
  return cleaned;
}

module.exports = { cleanText, cleanBody };
