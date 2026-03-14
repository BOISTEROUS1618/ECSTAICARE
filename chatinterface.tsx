'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ArrowLeft, 
  Send, 
  Brain, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  Phone,
  MessageSquare,
  Loader2,
  User,
  Bot,
  Heart,
  Stethoscope,
  Activity
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  urgencyLevel?: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  suggestions?: string[];
}

interface ChatInterfaceProps {
  onBack: () => void;
}

const quickPrompts = [
  {
    id: 'fever',
    text: 'I have a fever and cough',
    icon: <Activity className="w-4 h-4" />
  },
  {
    id: 'headache',
    text: 'Persistent headache for 2 days',
    icon: <Brain className="w-4 h-4" />
  },
  {
    id: 'chest',
    text: 'Chest pain and shortness of breath',
    icon: <Heart className="w-4 h-4" />
  },
  {
    id: 'stomach',
    text: 'Stomach pain and nausea',
    icon: <Stethoscope className="w-4 h-4" />
  }
];

export function ChatInterface({ onBack }: ChatInterfaceProps): JSX.Element {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI Health Companion. I can help you understand your symptoms and provide medical guidance. Please describe what you\'re experiencing, and I\'ll do my best to help you.\n\n⚠️ **Important**: This is not a substitute for professional medical advice. In case of emergency, please call 911 or visit your nearest emergency room.',
      timestamp: new Date(),
      urgencyLevel: 'LOW'
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const getUrgencyColor = (urgencyLevel?: string): string => {
    switch (urgencyLevel) {
      case 'EMERGENCY':
        return 'bg-red-100 border-red-300 text-red-800';
      case 'HIGH':
        return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'MEDIUM':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'LOW':
        return 'bg-green-100 border-green-300 text-green-800';
      default:
        return 'bg-blue-100 border-blue-300 text-blue-800';
    }
  };

  const getUrgencyIcon = (urgencyLevel?: string): JSX.Element => {
    switch (urgencyLevel) {
      case 'EMERGENCY':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'HIGH':
        return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'MEDIUM':
        return <Info className="w-4 h-4 text-yellow-600" />;
      case 'LOW':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default:
        return <Info className="w-4 h-4 text-blue-600" />;
    }
  };

  const handleSendMessage = async (messageText?: string): Promise<void> => {
    const textToSend = messageText || inputMessage.trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
        urgencyLevel: data.urgencyLevel || 'LOW',
        suggestions: data.suggestions || []
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I\'m having trouble connecting right now. Please try again in a moment. If this persists, please contact your healthcare provider directly.',
        timestamp: new Date(),
        urgencyLevel: 'HIGH'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                {'Back'}
              </Button>
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {'AI Symptom Checker'}
                  </h1>
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {'Smart Medical Guidance'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                {'Online'}
              </Badge>
              <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
                <Phone className="w-4 h-4 mr-1" />
                {'Emergency'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Card className="h-[600px] flex flex-col bg-white shadow-lg">
          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.role === 'assistant' && (
                        <Bot className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      )}
                      {message.role === 'user' && (
                        <User className="w-5 h-5 text-white mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-wrap" style={{ fontFamily: 'Lato, sans-serif' }}>
                          {message.content}
                        </p>
                        {message.urgencyLevel && message.role === 'assistant' && (
                          <div className="mt-2">
                            <Badge className={`${getUrgencyColor(message.urgencyLevel)} border`}>
                              {getUrgencyIcon(message.urgencyLevel)}
                              <span className="ml-1 text-xs">
                                {message.urgencyLevel} Priority
                              </span>
                            </Badge>
                          </div>
                        )}
                        {message.suggestions && message.suggestions.length > 0 && (
                          <div className="mt-3 space-y-2">
                            <p className="text-xs text-gray-600 font-medium">
                              {'Recommended actions:'}
                            </p>
                            {message.suggestions.map((suggestion, index) => (
                              <div
                                key={index}
                                className="text-xs bg-white p-2 rounded border border-gray-200 text-gray-700"
                              >
                                {suggestion}
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="text-xs opacity-70 mt-2">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-lg p-4 bg-gray-100 text-gray-900">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-5 h-5 text-blue-600" />
                      <div className="flex items-center space-x-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
                          {'Analyzing your symptoms...'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Prompts */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                {'Try these common symptoms:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt) => (
                  <Button
                    key={prompt.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSendMessage(prompt.text)}
                    className="text-xs h-8"
                  >
                    {prompt.icon}
                    <span className="ml-1">{prompt.text}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center space-x-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe your symptoms..."
                className="flex-1"
                disabled={isLoading}
                style={{ fontFamily: 'Lato, sans-serif' }}
              />
              <Button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2" style={{ fontFamily: 'Lato, sans-serif' }}>
              {'⚠️ This AI assistant provides general information only. Always consult healthcare professionals for medical advice.'}
            </p>
          </div>
        </Card>
      </div>
    </div>
    );  









