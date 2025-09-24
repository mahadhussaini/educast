import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { cn } from '../../utils';

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userRole: 'instructor' | 'student';
  content: string;
  timestamp: Date;
  type: 'text' | 'emoji' | 'system';
  reactions?: { emoji: string; count: number; users: string[] }[];
}

interface ChatInterfaceProps {
  className?: string;
}

const mockMessages: ChatMessage[] = [
  {
    id: '1',
    userId: '1',
    userName: 'John Instructor',
    userRole: 'instructor',
    content: 'Welcome to today\'s class! Feel free to ask questions.',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    type: 'text',
  },
  {
    id: '2',
    userId: '2',
    userName: 'Alice Student',
    userRole: 'student',
    content: 'Hi everyone! Excited to learn React today.',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    type: 'text',
  },
  {
    id: '3',
    userId: '3',
    userName: 'Bob Student',
    userRole: 'student',
    content: '👋',
    timestamp: new Date(Date.now() - 7 * 60 * 1000),
    type: 'emoji',
  },
  {
    id: '4',
    userId: '1',
    userName: 'John Instructor',
    userRole: 'instructor',
    content: 'Great to see everyone here! Let\'s dive into components.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    type: 'text',
  },
  {
    id: '5',
    userId: '4',
    userName: 'Carol Student',
    userRole: 'student',
    content: 'When would be a good time to ask questions?',
    timestamp: new Date(Date.now() - 3 * 60 * 1000),
    type: 'text',
  },
];

const emojiOptions = ['👍', '👎', '❤️', '😂', '😮', '🎉', '👏', '🤔', '✅', '❓'];

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ className }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const sendMessage = (content: string, type: 'text' | 'emoji' = 'text') => {
    if (!content.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: user?.id || 'unknown',
      userName: user?.name || 'Anonymous',
      userRole: user?.role as 'instructor' | 'student' || 'student',
      content: content.trim(),
      timestamp: new Date(),
      type,
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    setShowEmojiPicker(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(newMessage);
  };

  const handleEmojiClick = (emoji: string) => {
    sendMessage(emoji, 'emoji');
  };

  const addReaction = (messageId: string, emoji: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id !== messageId) return msg;

      const reactions = msg.reactions || [];
      const existingReaction = reactions.find(r => r.emoji === emoji);

      if (existingReaction) {
        const userId = user?.id || 'unknown';
        if (existingReaction.users.includes(userId)) {
          // Remove reaction
          const updatedUsers = existingReaction.users.filter(id => id !== userId);
          if (updatedUsers.length === 0) {
            return {
              ...msg,
              reactions: reactions.filter(r => r.emoji !== emoji)
            };
          }
          return {
            ...msg,
            reactions: reactions.map(r =>
              r.emoji === emoji
                ? { ...r, count: r.count - 1, users: updatedUsers }
                : r
            )
          };
        } else {
          // Add to existing reaction
          return {
            ...msg,
            reactions: reactions.map(r =>
              r.emoji === emoji
                ? { ...r, count: r.count + 1, users: [...r.users, userId] }
                : r
            )
          };
        }
      } else {
        // Add new reaction
        return {
          ...msg,
          reactions: [...reactions, { emoji, count: 1, users: [user?.id || 'unknown'] }]
        };
      }
    }));
  };

  return (
    <div className={cn('flex flex-col h-full bg-gray-800', className)}>
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-white font-medium">Class Chat</h3>
        <p className="text-gray-400 text-sm">{messages.length} messages</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className="group">
            <div className="flex items-start space-x-3">
              {/* Avatar */}
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                message.userRole === 'instructor' ? 'bg-blue-600 text-white' : 'bg-gray-600 text-white'
              )}>
                {message.userName.charAt(0).toUpperCase()}
              </div>

              {/* Message Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={cn(
                    'text-sm font-medium',
                    message.userRole === 'instructor' ? 'text-blue-400' : 'text-white'
                  )}>
                    {message.userName}
                  </span>
                  {message.userRole === 'instructor' && (
                    <span className="bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded">
                      Instructor
                    </span>
                  )}
                  <span className="text-gray-400 text-xs">
                    {formatTime(message.timestamp)}
                  </span>
                </div>

                <div className={cn(
                  'text-sm break-words',
                  message.type === 'emoji' ? 'text-2xl' : 'text-gray-200'
                )}>
                  {message.content}
                </div>

                {/* Reactions */}
                {message.reactions && message.reactions.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {message.reactions.map((reaction, index) => (
                      <button
                        key={index}
                        onClick={() => addReaction(message.id, reaction.emoji)}
                        className={cn(
                          'flex items-center space-x-1 px-2 py-1 rounded-full text-xs transition-colors',
                          reaction.users.includes(user?.id || 'unknown')
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        )}
                      >
                        <span>{reaction.emoji}</span>
                        <span>{reaction.count}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Reaction Button */}
              <button
                onClick={() => setShowEmojiPicker(showEmojiPicker === message.id ? null : message.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-200 transition-opacity p-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>

            {/* Emoji Picker for this message */}
            {showEmojiPicker === message.id && (
              <div className="ml-11 mt-2 p-2 bg-gray-700 rounded-lg">
                <div className="flex flex-wrap gap-1">
                  {emojiOptions.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => addReaction(message.id, emoji)}
                      className="w-8 h-8 hover:bg-gray-600 rounded flex items-center justify-center text-lg transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-700">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={500}
            />

            {/* Quick Emoji Button */}
            <button
              type="button"
              onClick={() => setShowEmojiPicker(showEmojiPicker === 'input' ? null : 'input')}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-200"
            >
              😊
            </button>
          </div>

          <Button
            type="submit"
            disabled={!newMessage.trim()}
            className="px-4 py-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </form>

        {/* Emoji Picker for Input */}
        {showEmojiPicker === 'input' && (
          <div className="mt-2 p-2 bg-gray-700 rounded-lg">
            <div className="flex flex-wrap gap-1">
              {emojiOptions.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => sendMessage(emoji, 'emoji')}
                  className="w-8 h-8 hover:bg-gray-600 rounded flex items-center justify-center text-lg transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
