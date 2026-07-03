const fs = require('fs');
const path = require('path');

const pluginsDirectory = path.join(__dirname, 'plugins');

function loadAssistantPlugins() {
  return fs.readdirSync(pluginsDirectory)
    .filter((file) => file.endsWith('Plugin.js'))
    .sort()
    .map((file) => require(path.join(pluginsDirectory, file)));
}

function loadAssistantKnowledge() {
  const plugins = loadAssistantPlugins();
  const quickQuestions = [];
  const intents = [];

  plugins.forEach((plugin) => {
    if (Array.isArray(plugin.quickQuestions)) {
      quickQuestions.push(...plugin.quickQuestions);
    }

    plugin.intents.forEach((intent) => {
      intents.push({
        ...intent,
        pluginId: plugin.id,
        id: `${plugin.id}.${intent.id}`
      });
    });
  });

  return {
    quickQuestions: Array.from(new Set(quickQuestions)).slice(0, 8),
    unknownResponses: [
      "I'm the AI Solutions virtual assistant. I can help with our software development services, AI solutions, consultations, pricing, technical support, and company information. Please ask me something related to our company or services."
    ],
    intents
  };
}

module.exports = {
  loadAssistantKnowledge
};
