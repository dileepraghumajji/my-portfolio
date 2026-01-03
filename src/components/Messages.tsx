"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { Section } from './Section';
import { ShimmerButton } from './ShimmerButton';
import { User } from '@supabase/supabase-js';

// Define the shape of a message
interface Message {
  id: number;
  created_at: string;
  content: string;
  user_email: string;
  user_name: string | null;
  user_avatar: string | null;
}

export const Messages = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    // Check active session and listen for changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching messages:', error);
    } else {
      setMessages(data || []);
    }
    setLoading(false);
  };

  const handleSignIn = async () => {
    // Use environment variable for explicit control, fallback to window.location.origin for dev
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (typeof window !== 'undefined' ? window.location.origin : undefined);
    const redirectTo = baseUrl ? `${baseUrl}/#messages` : undefined;
    
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
      }
    });
    if (error) console.error('Error signing in:', error);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !messageInput.trim()) return;

    setSending(true);
    
    // We can get basic user info from user.user_metadata or user.identities
    const { user_metadata } = user;
    const userName = user_metadata.full_name || user_metadata.name || user.email?.split('@')[0] || 'Anonymous';
    const userAvatar = user_metadata.avatar_url || user_metadata.picture || null;

    const { error } = await supabase.from('messages').insert([
      {
        content: messageInput.trim(),
        user_email: user.email,
        user_name: userName,
        user_avatar: userAvatar,
      },
    ]);

    if (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    } else {
      setMessageInput('');
      fetchMessages(); // Refresh messages
    }
    setSending(false);
  };

  return (
    <Section id="messages">
      <h2 className="text-2xl font-bold mb-8 tracking-tight">Leave a Message</h2>

      {/* Message Form / Auth State */}
      <div className="mb-10 p-6 bg-card rounded-xl border-2 border-primary/10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-50" />
        {!user ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <p className="text-foreground font-medium">Sign in to leave a message for me.</p>
            <ShimmerButton
              onClick={handleSignIn}
              className="px-6 py-2.5 text-sm"
            >
              Sign in with Google
            </ShimmerButton>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {user.user_metadata.avatar_url && (
                    <img 
                      src={user.user_metadata.avatar_url} 
                      alt="Avatar" 
                      className="w-8 h-8 rounded-full border border-border"
                    />
                )}
                <span className="text-sm font-medium text-foreground">
                  Posting as {user.user_metadata.full_name || user.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors cursor-pointer hover:underline"
              >
                Sign out
              </button>
            </div>
            <textarea
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Write your message here..."
              className="w-full p-4 rounded-lg bg-background border border-input text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none transition-all resize-none min-h-[100px]"
              required
            />
            <div className="flex justify-end">
              <ShimmerButton
                type="submit"
                disabled={sending || !messageInput.trim()}
                className="px-8 py-3 bg-gradient-to-r from-primary to-violet-600 hover:from-primary/90 hover:to-violet-600/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-2">
                  <span>{sending ? 'Sending...' : 'Post Message'}</span>
                  {!sending && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  )}
                </div>
              </ShimmerButton>
            </div>
          </form>
        )}
      </div>

      {/* Messages List - Fixed Height & Scrollable */}
      <div className="space-y-6 h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        {loading ? (
            <p className="text-muted-foreground">Loading messages...</p>
        ) : messages.length === 0 ? (
            <p className="text-muted-foreground italic">No messages yet. Be the first to say hi!</p>
        ) : (
            messages.map((msg) => (
            <div key={msg.id} className="flex gap-4 group p-4 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-shrink-0">
                  {msg.user_avatar ? (
                    <img
                      src={msg.user_avatar}
                      alt={msg.user_name || 'User'}
                      className="w-10 h-10 rounded-full bg-muted object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold uppercase text-sm border border-border">
                      {(msg.user_name || msg.user_email || '?')[0]}
                    </div>
                  )}
                </div>
                <div className="flex-grow">
                    <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-semibold text-foreground">{msg.user_name || 'Anonymous'}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(msg.created_at).toLocaleDateString(undefined, { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                    </div>
                    <p className="text-foreground/80 whitespace-pre-wrap leading-relaxed">
                        {msg.content}
                    </p>
                </div>
            </div>
            ))
        )}
      </div>
    </Section>
  );
};
