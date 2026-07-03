const { loadAssistantKnowledge } = require('../assistant/pluginLoader');

const knowledgeBase = loadAssistantKnowledge();

const FOLLOW_UP_WORDS = [
  'it',
  'that',
  'this',
  'they',
  'them',
  'those',
  'price',
  'cost',
  'pricing',
  'timeline',
  'duration',
  'how much',
  'how long',
  'what about'
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(value) {
  return normalizeText(value).split(' ').filter(Boolean);
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = new Array(b.length + 1);

  for (let i = 0; i < a.length; i += 1) {
    current[0] = i + 1;
    for (let j = 0; j < b.length; j += 1) {
      const substitutionCost = a[i] === b[j] ? 0 : 1;
      current[j + 1] = Math.min(
        current[j] + 1,
        previous[j + 1] + 1,
        previous[j] + substitutionCost
      );
    }
    for (let j = 0; j < previous.length; j += 1) {
      previous[j] = current[j];
    }
  }

  return previous[b.length];
}

function tokenMatchesKeyword(tokens, keyword) {
  const normalizedKeyword = normalizeText(keyword);
  if (!normalizedKeyword) return false;
  if (normalizedKeyword.includes(' ')) return false;

  return tokens.some((token) => {
    if (token === normalizedKeyword) return true;
    if (token.length > 4 && normalizedKeyword.length > 4) {
      const distance = levenshtein(token, normalizedKeyword);
      const maxLength = Math.max(token.length, normalizedKeyword.length);
      return distance <= 1 || 1 - distance / maxLength >= 0.82;
    }
    return false;
  });
}

function includesPhrase(normalizedQuestion, phrase) {
  const normalizedPhrase = normalizeText(phrase);
  return normalizedPhrase && normalizedQuestion.includes(normalizedPhrase);
}

function isFollowUp(normalizedQuestion) {
  return FOLLOW_UP_WORDS.some((word) => normalizedQuestion.includes(word));
}

function scoreIntent(intent, normalizedQuestion, tokens, context = {}) {
  let score = 0;

  intent.patterns.forEach((pattern) => {
    if (includesPhrase(normalizedQuestion, pattern)) {
      score += 12 + Math.min(normalizeText(pattern).length / 5, 8);
    }
  });

  intent.keywords.forEach((keyword) => {
    const normalizedKeyword = normalizeText(keyword);
    if (normalizedKeyword.includes(' ')) {
      if (includesPhrase(normalizedQuestion, normalizedKeyword)) score += 7;
    } else if (tokenMatchesKeyword(tokens, normalizedKeyword)) {
      score += 3.5;
    }
  });

  intent.groups.forEach((group) => {
    const matchedAll = group.every((word) => {
      const normalizedWord = normalizeText(word);
      return normalizedWord.includes(' ')
        ? includesPhrase(normalizedQuestion, normalizedWord)
        : tokenMatchesKeyword(tokens, normalizedWord);
    });
    if (matchedAll) score += 8;
  });

  if (context.lastIntent && intent.id === context.lastIntent && isFollowUp(normalizedQuestion)) {
    score += 6;
  }

  if (context.lastIntent && isFollowUp(normalizedQuestion)) {
    if (intent.id.endsWith('.quote') && /cost|price|pricing|quote|how much|budget/.test(normalizedQuestion)) score += 12;
    if (intent.id.endsWith('.timeline') && /timeline|duration|how long|delivery|ready/.test(normalizedQuestion)) score += 12;
    if (intent.id.endsWith('.consultation') && /book|schedule|meeting|consultation|talk/.test(normalizedQuestion)) score += 10;
    if ((intent.id.endsWith('.security_support') || intent.id.endsWith('.cybersecurity')) && /secure|security|privacy|safe|protect/.test(normalizedQuestion)) score += 10;
  }

  return score;
}

function chooseResponse(intent, context = {}) {
  const responses = intent.responses.map((text, index) => ({
    id: `${intent.id}_${index + 1}`,
    text
  }));
  const available = responses.filter((response) => response.id !== context.lastResponseId);
  const pool = available.length ? available : responses;
  const seed = Date.now() + normalizeText(context.lastQuestion || '').length;
  return pool[seed % pool.length];
}

function chooseUnknown(context = {}) {
  const responses = knowledgeBase.unknownResponses.map((text, index) => ({
    id: `unknown_${index + 1}`,
    text
  }));
  const available = responses.filter((response) => response.id !== context.lastResponseId);
  const pool = available.length ? available : responses;
  return pool[(Date.now() + normalizeText(context.lastQuestion || '').length) % pool.length];
}

function getAssistantReply(question, context = {}) {
  const normalizedQuestion = normalizeText(question);
  const tokens = tokenize(question);

  if (!normalizedQuestion) {
    return {
      answer: 'Please type a question first.',
      intent: 'empty',
      confidence: 0,
      responseId: 'empty_1',
      suggestions: knowledgeBase.quickQuestions
    };
  }

  const scored = knowledgeBase.intents
    .map((intent) => ({
      intent,
      score: scoreIntent(intent, normalizedQuestion, tokens, context)
    }))
    .sort((a, b) => b.score - a.score);

  const best = scored[0];
  const confidence = best ? Math.min(best.score / 28, 1) : 0;

  if (!best || best.score < 5) {
    const unknown = chooseUnknown({ ...context, lastQuestion: question });
    return {
      answer: unknown.text,
      intent: 'unknown',
      confidence: 0,
      responseId: unknown.id,
      suggestions: knowledgeBase.quickQuestions
    };
  }

  const response = chooseResponse(best.intent, { ...context, lastQuestion: question });

  return {
    answer: response.text,
    intent: best.intent.id,
    intentTitle: best.intent.title,
    pluginId: best.intent.pluginId,
    confidence: Number(confidence.toFixed(2)),
    responseId: response.id,
    suggestions: best.intent.suggestions || knowledgeBase.quickQuestions
  };
}

module.exports = {
  getAssistantReply,
  normalizeText
};
