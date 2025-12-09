const chatStream = document.getElementById('chatStream');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

const API_KEY = 'AIzaSyAiOcYwrLD6Qu3kTgEWR608ijnqHsnmF7I';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const addBubble = (role, text) => {
    const bubble = document.createElement('div');
    bubble.className = `bubble ${role}`;
    bubble.innerHTML = text.replace(/\n/g, '<br>');
    chatStream.appendChild(bubble);
    chatStream.scrollTop = chatStream.scrollHeight;
};

const sendPrompt = async message => {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                role: 'user',
                parts: [{
                    text: `You are a calm, upbeat chat companion who specializes in resume building, bullet writing, and interview framing. Respond in a conversational tone, follow the user's lead if they want to talk about other topics, and only steer back to resumes when they explicitly ask. Offer concrete, recruiter-minded advice when prompted.\nUser: ${message}`
                }]
            }]
        })
    });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated. Try rephrasing your question.';
    return text;
};

chatForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    addBubble('user', message);
    chatInput.value = '';
    chatInput.focus();

    try {
        const reply = await sendPrompt(message);
        addBubble('assistant', reply);
    } catch (error) {
        addBubble('assistant', `Error: ${error.message}`);
    }
});

addBubble('assistant', 'Hi! I can chat casually or help fine-tune your resume whenever you need.');
