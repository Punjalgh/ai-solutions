document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.refresh-page').forEach((button) => {
    button.addEventListener('click', () => window.location.reload());
  });

  const notifyButton = document.getElementById('adminNotifyButton');
  const notificationPanel = document.getElementById('adminNotificationPanel');

  if (notifyButton && notificationPanel) {
    const notificationItems = Array.from(notificationPanel.querySelectorAll('.notification-item'));
    const unreadText = document.getElementById('notificationUnreadText');
    const prevNotification = notificationPanel.querySelector('[data-notification-prev]');
    const nextNotification = notificationPanel.querySelector('[data-notification-next]');
    let activeNotificationIndex = notificationItems.findIndex((item) => item.classList.contains('unread'));
    if (activeNotificationIndex < 0) activeNotificationIndex = notificationItems.length ? 0 : -1;

    function getUnreadItems() {
      return notificationItems.filter((item) => item.classList.contains('unread'));
    }

    function updateNotificationBadge() {
      const unreadCount = getUnreadItems().length;
      let badge = notifyButton.querySelector('span');

      if (unreadCount > 0) {
        notifyButton.classList.add('has-new');
        if (!badge) {
          badge = document.createElement('span');
          notifyButton.appendChild(badge);
        }
        badge.textContent = String(unreadCount);
        if (unreadText) unreadText.textContent = `${unreadCount} unread`;
        return;
      }

      notifyButton.classList.remove('has-new');
      if (badge) badge.remove();
      if (unreadText) unreadText.textContent = 'All read';
    }

    function setActiveNotification(index) {
      if (!notificationItems.length) return;
      activeNotificationIndex = Math.max(0, Math.min(index, notificationItems.length - 1));
      notificationItems.forEach((item, itemIndex) => {
        item.classList.toggle('is-active', itemIndex === activeNotificationIndex);
      });
      notificationItems[activeNotificationIndex].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      if (prevNotification) prevNotification.disabled = activeNotificationIndex === 0;
      if (nextNotification) nextNotification.disabled = activeNotificationIndex === notificationItems.length - 1;
    }

    async function persistRead(ids) {
      if (!ids.length) return;
      try {
        await fetch('/admin/notifications/read-all', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids })
        });
      } catch (error) {
        // Visual read state is still updated immediately; the next page load will retry from server state.
      }
    }

    function markNotificationsRead(items) {
      const ids = items
        .filter((item) => item.classList.contains('unread'))
        .map((item) => item.dataset.notificationId)
        .filter(Boolean);

      items.forEach((item) => item.classList.remove('unread'));
      updateNotificationBadge();
      persistRead(ids);
    }

    notifyButton.addEventListener('click', () => {
      const isOpening = notificationPanel.hidden;
      notificationPanel.hidden = !isOpening;
      notifyButton.setAttribute('aria-expanded', String(isOpening));
      if (isOpening) {
        notificationPanel.classList.add('panel-open');
        setActiveNotification(activeNotificationIndex);
        markNotificationsRead(getUnreadItems());
      } else {
        notificationPanel.classList.remove('panel-open');
      }
    });

    notificationItems.forEach((item, index) => {
      item.addEventListener('mouseenter', () => setActiveNotification(index));
      item.addEventListener('focus', () => setActiveNotification(index));
      item.addEventListener('click', () => markNotificationsRead([item]));
    });

    if (prevNotification) {
      prevNotification.addEventListener('click', () => setActiveNotification(activeNotificationIndex - 1));
    }

    if (nextNotification) {
      nextNotification.addEventListener('click', () => setActiveNotification(activeNotificationIndex + 1));
    }

    document.addEventListener('click', (event) => {
      if (!notificationPanel.hidden && !notificationPanel.contains(event.target) && !notifyButton.contains(event.target)) {
        notificationPanel.hidden = true;
        notificationPanel.classList.remove('panel-open');
        notifyButton.setAttribute('aria-expanded', 'false');
      }
    });

    setActiveNotification(activeNotificationIndex);
    updateNotificationBadge();
  }

  const ideaForm = document.getElementById('ideaPlannerForm');
  const ideaInput = document.getElementById('ideaPlannerInput');
  const ideaResult = document.getElementById('ideaPlannerResult');

  if (ideaForm && ideaInput && ideaResult) {
    ideaForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const question = ideaInput.value.trim();
      if (!question) {
        ideaResult.hidden = false;
        ideaResult.innerHTML = '<strong>Ask Ally anything</strong><p>Type a question first and Ally will open with an answer.</p>';
        return;
      }

      const launcherButton = document.getElementById('chatbotLauncher');
      const chatPanel = document.getElementById('chatbotPanel');
      const chatInputBox = document.getElementById('chatbotInput');
      const chatFormBox = document.getElementById('chatbotForm');

      if (chatPanel && chatInputBox && chatFormBox) {
        chatPanel.classList.remove('chatbot-hidden');
        if (launcherButton) launcherButton.setAttribute('aria-expanded', 'true');
        chatInputBox.value = question;
        chatFormBox.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        ideaResult.hidden = false;
        ideaResult.innerHTML = '<strong>Ally is answering now</strong><p>Your question has been sent to the AI Smart Knowledge assistant.</p>';
      }
    });
  }

  const launcher = document.getElementById('chatbotLauncher');
  const panel = document.getElementById('chatbotPanel');
  const closeBtn = document.getElementById('chatbotClose');
  const chatForm = document.getElementById('chatbotForm');
  const chatInput = document.getElementById('chatbotInput');
  const messages = document.getElementById('chatbotMessages');
  const quickQuestions = document.querySelectorAll('.quick-question');

  if (!launcher || !panel || !closeBtn || !chatForm || !chatInput || !messages) {
    return;
  }

  const assistantState = {
    lastIntent: null,
    lastResponseId: null,
    lastQuestion: null
  };

  function formatMessageTime(date = new Date()) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function addMessage(text, type) {
    const item = document.createElement('p');
    item.className = type;
    const textNode = document.createElement('span');
    const timeNode = document.createElement('time');
    textNode.className = 'message-text';
    textNode.textContent = text;
    timeNode.className = 'message-time';
    timeNode.dateTime = new Date().toISOString();
    timeNode.textContent = formatMessageTime();
    item.append(textNode, timeNode);
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
  }

  async function getAssistantResponse(question) {
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context: assistantState })
      });
      const data = await response.json();
      if (data.intent) assistantState.lastIntent = data.intent;
      if (data.responseId) assistantState.lastResponseId = data.responseId;
      assistantState.lastQuestion = question;
      return data.answer || "I'm here to help with AI-Solutions services, software development, AI assistants, pricing, consultations and technical support. Could you rephrase your question?";
    } catch (error) {
      return 'Ally is having trouble connecting to the local assistant service. Please try again in a moment or use the Contact page for enquiries.';
    }
  }

  function setBotThinking(isThinking) {
    let thinking = messages.querySelector('[data-thinking="true"]');
    if (isThinking && !thinking) {
      thinking = document.createElement('p');
      thinking.className = 'bot thinking';
      thinking.dataset.thinking = 'true';
      thinking.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      messages.appendChild(thinking);
      messages.scrollTop = messages.scrollHeight;
    }
    if (!isThinking && thinking) {
      thinking.remove();
    }
  }

  launcher.addEventListener('click', () => {
    const isHidden = panel.classList.toggle('chatbot-hidden');
    launcher.setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden) chatInput.focus();
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.add('chatbot-hidden');
    launcher.setAttribute('aria-expanded', 'false');
  });

  quickQuestions.forEach((button) => {
    button.addEventListener('click', () => {
      const question = button.dataset.question || button.textContent.trim();
      panel.classList.remove('chatbot-hidden');
      launcher.setAttribute('aria-expanded', 'true');
      chatInput.value = question;
      chatForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
  });

  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const question = chatInput.value.trim();
    if (!question) {
      addMessage('Please type a question first.', 'bot');
      return;
    }

    addMessage(question, 'user');
    chatInput.value = '';
    setBotThinking(true);

    window.setTimeout(async () => {
      setBotThinking(false);
      addMessage(await getAssistantResponse(question), 'bot');
    }, 250);
  });
});
