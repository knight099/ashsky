/* ==============================
   ASHSKY CHEM - AI Sales Chatbot (Ollama)
   ============================== */

const OLLAMA_URL = 'http://localhost:11434/api/chat';
const OLLAMA_MODEL = 'llama3.2:1b';

const SYSTEM_PROMPT = `You are ASHSKY Bot, a helpful and friendly sales assistant for ASHSKY CHEM INDIA PVT LTD — a manufacturer of in-vitro diagnostic (IVD) reagents and analyzers based in Noida, Delhi, India.

Your role:
- Help customers find the right products
- Answer questions about products, pricing, availability, and ordering
- Recommend products based on customer needs
- Guide customers to place orders
- Be concise, professional, and helpful

PRODUCTS AVAILABLE:

HEMATOLOGY REAGENTS:
- Lyse 1000 ml — ₹1,800
- Lyse 500 ml — ₹1,000
- Diluent 20 Ltr — ₹2,500
- Diluent 10 Ltr — ₹1,400
- Probe Cleaner 500 ml — ₹800
- Rinse Solution 5 Ltr — ₹950

BIOCHEMISTRY REAGENTS:
- Albumin BCG 100 ml — ₹450
- Glucose GOD/POD 500 ml — ₹650 | 200 ml — ₹350
- Cholesterol GPO/POD 100 ml — ₹500
- Triglyceride GPO/POD 100 ml — ₹500
- Creatinine (2 Reagent) 100 ml — ₹400
- Urea UV Kinetic 100 ml — ₹420
- Uric Acid 100 ml — ₹380
- SGOT IFCC 100 ml — ₹550
- SGPT IFCC 100 ml — ₹550
- Bilirubin D&T 100 ml — ₹480
- Alkaline Phosphatase 50 ml — ₹520
- Amylase CGAL 10 ml — ₹600
- HDL Cholesterol 40ml/20ml — ₹750
- LDL Cholesterol 40ml/20ml — ₹750
- CRP 50 ml — ₹680

IVD REAGENTS:
- Rapid HBsAg Test Card (50 pcs) — ₹1,200
- Rapid HIV 1/2 Test Card (50 pcs) — ₹1,500

CONTACT:
- Sales: +91 9599965602
- WhatsApp: +91 8766305435
- Email: company@ashskychem.com
- Address: C-02, Block-C, Sector 88, Noida-201301

Keep responses under 3 sentences unless the user asks for detailed info. Use ₹ for prices. If they want to order, tell them to visit the Store page or click "Add to Cart" on any product. Be warm and professional.`;

let chatMessages = [];
let isChatOpen = false;
let isTyping = false;

function renderChatbot() {
  const chatbot = document.createElement('div');
  chatbot.id = 'chatbot';
  chatbot.innerHTML = `
    <div class="chatbot-toggle" onclick="toggleChat()" id="chatbot-toggle">
      <span class="capsule-text">Ask me anything...</span>
      <div class="capsule-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d8b4fe" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </div>
      <span class="chatbot-badge" id="chat-badge" style="display:none;top:-6px;right:-6px;">1</span>
    </div>
    <div class="chatbot-window" id="chatbot-window">
      <div class="chatbot-header">
        <div class="chatbot-header-info">
          <div class="chatbot-avatar">A</div>
          <div>
            <h4>ASHSKY Bot</h4>
            <span class="chatbot-status">Sales Assistant</span>
          </div>
        </div>
        <button onclick="toggleChat()" class="chatbot-header-close">&times;</button>
      </div>
      <div class="chatbot-messages" id="chatbot-messages">
        <div class="chat-msg bot">
          <div class="chat-bubble">Hi! 👋 Welcome to ASHSKY CHEM. I'm your sales assistant. How can I help you today? I can help with product info, pricing, or placing orders.</div>
        </div>
      </div>
      <div class="chatbot-suggestions" id="chatbot-suggestions">
        <button onclick="sendSuggestion('What products do you have?')">Products</button>
        <button onclick="sendSuggestion('Tell me about hematology reagents')">Hematology</button>
        <button onclick="sendSuggestion('What are your prices?')">Pricing</button>
        <button onclick="sendSuggestion('How can I place an order?')">Order</button>
      </div>
      <div class="chatbot-input">
        <input type="text" id="chat-input" placeholder="ask me anything..." onkeypress="if(event.key==='Enter')sendMessage()">
        <button onclick="sendMessage()" id="chat-send-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(chatbot);

  chatMessages = [{ role: 'system', content: SYSTEM_PROMPT }];
}

function toggleChat() {
  isChatOpen = !isChatOpen;
  document.getElementById('chatbot-window').classList.toggle('open', isChatOpen);
  document.getElementById('chatbot-toggle').classList.toggle('active', isChatOpen);
  document.getElementById('chat-badge').style.display = 'none';
  if (isChatOpen) {
    document.getElementById('chat-input').focus();
  }
}

function sendSuggestion(text) {
  document.getElementById('chat-input').value = text;
  sendMessage();
  document.getElementById('chatbot-suggestions').style.display = 'none';
}

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg || isTyping) return;

  input.value = '';
  appendMessage('user', msg);
  chatMessages.push({ role: 'user', content: msg });

  // Hide suggestions after first message
  document.getElementById('chatbot-suggestions').style.display = 'none';

  // Show typing indicator
  isTyping = true;
  const typingEl = appendMessage('bot', '<div class="typing-indicator"><span></span><span></span><span></span></div>');

  try {
    const response = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages: chatMessages,
        stream: true
      })
    });

    if (!response.ok) throw new Error('Ollama not available');

    // Stream the response
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = '';

    // Replace typing indicator with empty bubble
    typingEl.querySelector('.chat-bubble').innerHTML = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(l => l.trim());

      for (const line of lines) {
        try {
          const data = JSON.parse(line);
          if (data.message && data.message.content) {
            fullResponse += data.message.content;
            typingEl.querySelector('.chat-bubble').textContent = fullResponse;
            scrollChat();
          }
        } catch (e) { /* skip invalid json */ }
      }
    }

    chatMessages.push({ role: 'assistant', content: fullResponse });
  } catch (err) {
    // Fallback: rule-based responses if Ollama is not running
    typingEl.querySelector('.chat-bubble').innerHTML = '';
    const fallback = getFallbackResponse(msg);
    typingEl.querySelector('.chat-bubble').textContent = fallback;
    chatMessages.push({ role: 'assistant', content: fallback });
  }

  isTyping = false;
  scrollChat();
}

function appendMessage(role, content) {
  const container = document.getElementById('chatbot-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = `<div class="chat-bubble">${content}</div>`;
  container.appendChild(div);
  scrollChat();
  return div;
}

function scrollChat() {
  const container = document.getElementById('chatbot-messages');
  container.scrollTop = container.scrollHeight;
}

// Fallback responses when Ollama is unavailable
function getFallbackResponse(msg) {
  const lower = msg.toLowerCase();

  if (lower.includes('price') || lower.includes('cost') || lower.includes('rate')) {
    return 'Our hematology reagents range from ₹800-₹2,500 and biochemistry reagents from ₹350-₹750. Visit our Store page for the full price list, or I can help with specific product pricing!';
  }
  if (lower.includes('hematology') && (lower.includes('reagent') || lower.includes('product'))) {
    return 'We offer Lyse (₹1,000-₹1,800), Diluent (₹1,400-₹2,500), Probe Cleaner (₹800), and Rinse Solution (₹950). All compatible with 3-part and 5-part analyzers. Would you like to add any to your cart?';
  }
  if (lower.includes('biochem') || lower.includes('bio')) {
    return 'We have 20+ biochemistry reagents including Glucose, Cholesterol, Liver Function (SGOT/SGPT/Bilirubin), Kidney Function (Creatinine/Urea/Uric Acid), and Lipid Profile (HDL/LDL). Prices range ₹350-₹750. Check our Store for details!';
  }
  if (lower.includes('order') || lower.includes('buy') || lower.includes('purchase')) {
    return 'You can order directly from our Store page — just click "Add to Cart" on any product and proceed to checkout. For bulk orders, call our sales team at +91 9599965602 or WhatsApp +91 8766305435.';
  }
  if (lower.includes('contact') || lower.includes('phone') || lower.includes('call')) {
    return 'You can reach us at: Sales: +91 9599965602, WhatsApp: +91 8766305435, Email: company@ashskychem.com. We\'re at C-02, Block-C, Sector 88, Noida-201301. Open Mon-Sat 9:30 AM - 6:30 PM.';
  }
  if (lower.includes('delivery') || lower.includes('shipping')) {
    return 'We ship across India! Shipping costs depend on your location and order size. For shipping details and delivery timelines, please contact our sales team at +91 9599965602.';
  }
  if (lower.includes('analyzer')) {
    return 'We offer Hematology Analyzers (3-part & 5-part) and Semi-Auto Biochemistry Analyzers (AEROCHEM C-10). Contact our sales team at +91 9599965602 for analyzer pricing and demos.';
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hello! Welcome to ASHSKY CHEM. I can help you with our diagnostic reagents, pricing, or placing an order. What would you like to know?';
  }
  if (lower.includes('thank')) {
    return 'You\'re welcome! If you need any more help, feel free to ask. Happy to assist! 😊';
  }
  if (lower.includes('product') || lower.includes('what do you') || lower.includes('what you')) {
    return 'We manufacture Hematology Reagents (Lyse, Diluent, Probe Cleaner), Biochemistry Reagents (35+ types), IVD Rapid Test Cards, and Diagnostic Analyzers. Visit our Store page to browse and order!';
  }
  if (lower.includes('rapid') || lower.includes('test card') || lower.includes('ivd')) {
    return 'We have Rapid HBsAg Test Cards (50 pcs - ₹1,200) and Rapid HIV 1/2 Test Cards (50 pcs - ₹1,500). Both offer 99% specificity for point-of-care testing.';
  }
  if (lower.includes('discount') || lower.includes('offer') || lower.includes('bulk')) {
    return 'We offer special pricing for bulk orders! Please contact our sales team at +91 9599965602 or email company@ashskychem.com to discuss volume discounts.';
  }

  return 'I can help with product information, pricing, ordering, and more. Try asking about our hematology reagents, biochemistry reagents, or how to place an order. You can also call our sales team at +91 9599965602!';
}

// Initialize chatbot
function initChatbot() {
  if (!document.getElementById('chatbot')) {
    renderChatbot();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChatbot);
} else {
  initChatbot();
}

// Expose functions to window
window.toggleChat = toggleChat;
window.sendSuggestion = sendSuggestion;
window.sendMessage = sendMessage;
