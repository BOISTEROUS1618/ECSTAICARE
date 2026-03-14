import { NextRequest, NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface ChatRequest {
  messages: Message[];
}

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    total_tokens: number;
  };
}

const OPENAI_API_KEY = 'secret_cm915c66b00023b6r51yc9cw3';

const MEDICAL_SYSTEM_PROMPT = `You are a knowledgeable AI health assistant providing preliminary medical guidance. Your role is to:

1. Analyze symptoms described by users
2. Provide helpful information about possible causes
3. Assess urgency levels (LOW, MEDIUM, HIGH, EMERGENCY)
4. Recommend appropriate next steps
5. Always emphasize the importance of professional medical consultation

Guidelines:
- Be empathetic and supportive
- Provide clear, easy-to-understand information
- Never diagnose specific conditions definitively
- Always recommend consulting healthcare professionals for proper diagnosis
- For emergency symptoms (severe chest pain, difficulty breathing, severe bleeding, loss of consciousness), immediately recommend emergency care
- Suggest reasonable self-care measures when appropriate
- Provide 2-3 specific actionable suggestions

Response format:
- Provide a clear, helpful response
- Include urgency level assessment
- End with specific recommendations

Remember: You are providing educational information, not replacing professional medical advice.`;

function analyzeUrgencyLevel(content: string): 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY' {
  const emergencyKeywords = ['chest pain', 'difficulty breathing', 'severe bleeding', 'loss of consciousness', 'severe head injury', 'heart attack', 'stroke', 'severe allergic reaction'];
  const highKeywords = ['severe pain', 'high fever', 'persistent vomiting', 'severe headache', 'vision problems', 'breathing difficulty'];
  const mediumKeywords = ['fever', 'pain', 'nausea', 'headache', 'cough', 'rash'];
  
  const lowerContent = content.toLowerCase();
  
  if (emergencyKeywords.some(keyword => lowerContent.includes(keyword))) {
    return 'EMERGENCY';
  }
  if (highKeywords.some(keyword => lowerContent.includes(keyword))) {
    return 'HIGH';
  }
  if (mediumKeywords.some(keyword => lowerContent.includes(keyword))) {
    return 'MEDIUM';
  }
  
  return 'LOW';
}

function generateSuggestions(content: string, urgencyLevel: string): string[] {
  const suggestions: string[] = [];
  
  if (urgencyLevel === 'EMERGENCY') {
    suggestions.push('🚨 Seek immediate emergency medical attention - Call 911');
    suggestions.push('📍 Go to the nearest emergency room');
    suggestions.push('📞 Contact emergency services if symptoms worsen');
  } else if (urgencyLevel === 'HIGH') {
    suggestions.push('🏥 Schedule an urgent appointment with your doctor');
    suggestions.push('📞 Call your healthcare provider today');
    suggestions.push('⚠️ Monitor symptoms closely and seek immediate care if they worsen');
  } else if (urgencyLevel === 'MEDIUM') {
    suggestions.push('👩‍⚕️ Schedule an appointment with your healthcare provider');
    suggestions.push('📋 Keep track of your symptoms');
    suggestions.push('💊 Consider over-the-counter remedies if appropriate');
  } else {
    suggestions.push('📝 Monitor your symptoms');
    suggestions.push('🏡 Try appropriate home care measures');
    suggestions.push('👩‍⚕️ Consult a healthcare provider if symptoms persist or worsen');
  }
  
  return suggestions;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: ChatRequest = await request.json();
    
    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: 'Invalid request format' },
        { status: 400 }
      );
    }

    // Get the latest user message for urgency analysis
    const latestUserMessage = [...body.messages].reverse().find(msg => msg.role === 'user');
    const urgencyLevel = latestUserMessage ? analyzeUrgencyLevel(latestUserMessage.content) : 'LOW';

    // Prepare messages with system prompt
    const messages = [
      {
        role: 'system' as const,
        content: MEDICAL_SYSTEM_PROMPT
      },
      ...body.messages
    ];

    // Make request to OpenAI via proxy
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        protocol: 'https',
        origin: 'api.openai.com',
        path: '/v1/chat/completions',
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: {
          model: 'gpt-4o',
          messages: messages,
          max_tokens: 500,
          temperature: 0.7
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenAI API error:', response.status, errorText);
      throw new Error(`OpenAI API request failed: ${response.status}`);
    }

    const data: OpenAIResponse = await response.json();
    
    if (!data.choices || data.choices.length === 0) {
      throw new Error('No response from OpenAI');
    }

    const assistantMessage = data.choices[0].message.content;
    const suggestions = generateSuggestions(latestUserMessage?.content || '', urgencyLevel);

    return NextResponse.json({
      message: assistantMessage,
      urgencyLevel: urgencyLevel,
      suggestions: suggestions,
      usage: data.usage
    });

  } catch (error) {
    console.error('Chat API error:', error);
    
    return NextResponse.json(
      { 
        error: 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment, or contact your healthcare provider directly if this is urgent.',
        urgencyLevel: 'HIGH',
        suggestions: [
          '📞 Contact your healthcare provider directly',
          '🏥 Visit urgent care if symptoms are concerning',
          '🚨 Call emergency services for severe symptoms'
        ]
      },
      { status: 500 }
    );
  }
