const config = {
  chat_title: "Chat-Bot Cliente-Servidor",
  server_name: "Servidor",
  user_name: "Cliente"
};

const messagesArea = document.getElementById('messages-area');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');


const botResponses = {
  saudacoes: {
    keywords: ['oi', 'olá', 'ola', 'hey', 'bom dia', 'boa tarde', 'boa noite'],
    responses: [
      'Olá! Como posso ajudar você hoje?',
      'Oi! Estou aqui para responder suas perguntas.',
      'Olá! Seja bem-vindo(a)! Em que posso ajudar?'
    ]
  },
  despedidas: {
    keywords: ['tchau', 'até logo', 'ate logo', 'adeus', 'bye', 'até mais', 'ate mais'],
    responses: [
      'Até logo! Foi um prazer ajudar você.',
      'Tchau! Volte sempre que precisar.',
      'Até mais! Tenha um ótimo dia!'
    ]
  },
  agradecimentos: {
    keywords: ['obrigado', 'obrigada', 'valeu', 'thanks', 'agradeço'],
    responses: [
      'Por nada! Estou aqui para ajudar.',
      'Disponha! Fico feliz em ajudar.',
      'De nada! Qualquer coisa, é só chamar.'
    ]
  },
  ajuda: {
    keywords: ['ajuda', 'help', 'socorro', 'o que você faz', 'o que voce faz'],
    responses: [
      'Sou um chat-bot simples. Posso responder perguntas básicas sobre o sistema cliente-servidor.',
      'Estou aqui para ajudar! Posso responder perguntas simples e fornecer informações básicas.',
      'Posso ajudar com informações básicas. Pergunte-me algo!'
    ]
  },
  sistema: {
    keywords: ['sistema', 'servidor', 'cliente', 'como funciona', 'funcionamento'],
    responses: [
      'Este é um sistema de chat cliente-servidor. O cliente envia mensagens e o servidor responde.',
      'O sistema funciona com comunicação entre cliente e servidor, processando suas mensagens.',
      'Este chat simula uma comunicação cliente-servidor, onde suas mensagens são processadas localmente.'
    ]
  },
  nome: {
    keywords: ['seu nome', 'como você se chama', 'como voce se chama', 'quem é você', 'quem e voce'],
    responses: [
      'Sou um chat-bot simples criado para demonstrar comunicação cliente-servidor.',
      'Pode me chamar de Chat-Bot! Estou aqui para ajudar.',
      'Sou apenas um bot simples, mas posso responder suas perguntas básicas.'
    ]
  },
  horario: {
    keywords: ['que horas', 'horário', 'horario', 'hora'],
    responses: [
      `Agora são ${new Date().toLocaleTimeString('pt-BR')}.`,
      `O horário atual é ${new Date().toLocaleTimeString('pt-BR')}.`
    ]
  },
  data: {
    keywords: ['que dia', 'data', 'hoje'],
    responses: [
      `Hoje é ${new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`,
      `A data de hoje é ${new Date().toLocaleDateString('pt-BR')}.`
    ]
  }
};

function addMessage(text, type, senderName) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;

  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'message-bubble';

  const senderSpan = document.createElement('div');
  senderSpan.className = 'message-sender';
  senderSpan.textContent = senderName;

  const textSpan = document.createElement('div');
  textSpan.textContent = text;

  bubbleDiv.appendChild(senderSpan);
  bubbleDiv.appendChild(textSpan);
  messageDiv.appendChild(bubbleDiv);
  messagesArea.appendChild(messageDiv);
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

function getBotResponse(userMessage) {
  const messageLower = userMessage.toLowerCase().trim();
  
  
  for (const category in botResponses) {
    const { keywords, responses } = botResponses[category];
    
    
    for (const keyword of keywords) {
      if (messageLower.includes(keyword)) {
        
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
  }
  
  
  const defaultResponses = [
    'Desculpe, não entendi sua pergunta. Pode reformular?',
    'Não tenho certeza sobre isso. Pode perguntar de outra forma?',
    'Hmm, não compreendi. Tente fazer uma pergunta mais simples.',
    'Ainda estou aprendendo. Pode tentar perguntar de outra maneira?'
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  
  addMessage(text, 'user', config.user_name);
  messageInput.value = '';
  sendButton.disabled = true;
  messageInput.disabled = true;

  
  setTimeout(() => {
    const botResponse = getBotResponse(text);
    addMessage(botResponse, 'server', config.server_name);
    sendButton.disabled = false;
    messageInput.disabled = false;
    messageInput.focus();
  }, 500 + Math.random() * 500); 
}

sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});


addMessage('Olá! Bem-vindo ao chat-bot. Como posso ajudar você hoje?', 'server', config.server_name);
