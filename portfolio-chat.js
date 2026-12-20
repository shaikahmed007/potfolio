(() => {
  const launcher = document.getElementById('chat-launcher');
  const panel = document.getElementById('chat-panel');
  const close = document.getElementById('chat-close');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const send = document.getElementById('chat-send');
  const messages = document.getElementById('chat-messages');
  const history = [];
  let pending = false;

  function addMessage(text, role) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-message ' + role;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
    return bubble;
  }

  function setOpen(open) {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    (open ? input : launcher).focus();
  }

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  addMessage('Hi! Ask me about Shaik Ahmedâ€™s skills, projects, or opportunities.', 'assistant');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || pending) return;
    pending = true;
    send.disabled = true;
    input.value = '';
    addMessage(question, 'user');
    const status = addMessage('Thinkingâ€¦', 'assistant');
    try {
      const response = await fetch('/.netlify/functions/portfolio-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: history.slice(-8) })
      });
      if (!response.ok) throw new Error('Chat unavailable');
      const data = await response.json();
      if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error('Empty answer');
      status.textContent = data.answer;
      history.push({ role: 'user', text: question }, { role: 'model', text: data.answer });
      if (history.length > 8) history.splice(0, history.length - 8);
    } catch {
      status.textContent = 'Chat is unavailable right now. Please try again later.';
    } finally {
      pending = false;
      send.disabled = false;
      messages.scrollTop = messages.scrollHeight;
      if (!panel.hidden) input.focus();
    }
  });
})();
