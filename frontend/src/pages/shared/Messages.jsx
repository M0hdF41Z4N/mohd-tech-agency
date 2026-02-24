import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Loader2, Search, Send, User, UserPlus, X } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const Messages = () => {
    const [conversations, setConversations] = useState([]);
    const [activePartner, setActivePartner] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);
    const [chatableUsers, setChatableUsers] = useState([]);
    const [fetchingUsers, setFetchingUsers] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [inboxSearch, setInboxSearch] = useState('');
    const messagesEndRef = useRef(null);

    const fetchInbox = async () => {
        try {
            const res = await api.get('/messages');
            setConversations(res.data.conversations || []);
        } catch (err) {
            toast.error('Failed to load inbox');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInbox();
    }, []);

    const fetchChatableUsers = async () => {
        setFetchingUsers(true);
        try {
            const res = await api.get('/messages/users/chatable');
            setChatableUsers(res.data.users);
        } catch (err) {
            toast.error('Failed to load users');
        } finally {
            setFetchingUsers(false);
        }
    };

    const handleStartNewChat = (partner) => {
        // Check if conversation already exists in inbox
        const existing = conversations.find(c => c.partner._id === partner._id);
        if (existing) {
            setActivePartner(existing.partner);
        } else {
            // Add temporary conversation or just set active partner
            // In our UI, if we set active partner, it fetches conversation.
            // If it's a new chat, conversation will be empty.
            setActivePartner(partner);

            // Optionally add to conversations list if not there
            setConversations(prev => {
                if (prev.some(c => c.partner._id === partner._id)) return prev;
                return [{ partner, lastMessage: null, unreadCount: 0 }, ...prev];
            });
        }
        setIsNewChatModalOpen(false);
    };

    const filteredInbox = conversations.filter(c =>
        c.partner.name.toLowerCase().includes(inboxSearch.toLowerCase()) ||
        (c.partner.companyName && c.partner.companyName.toLowerCase().includes(inboxSearch.toLowerCase()))
    );

    const filteredUsers = chatableUsers.filter(u =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (u.companyName && u.companyName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (u.designation && u.designation.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const fetchConversation = async (partnerId) => {
        try {
            const res = await api.get(`/messages/${partnerId}`);
            setMessages(res.data.messages);
            // Also clear unread in local state
            setConversations(prev =>
                prev.map(c =>
                    c.partner._id === partnerId ? { ...c, unreadCount: 0 } : c
                )
            );
        } catch (err) {
            toast.error('Failed to load conversation');
        }
    };

    useEffect(() => {
        if (activePartner) {
            fetchConversation(activePartner._id);
        }
    }, [activePartner]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activePartner) return;
        try {
            const res = await api.post('/messages', {
                receiver: activePartner._id,
                content: newMessage
            });
            setMessages([...messages, res.data.message]);
            setNewMessage('');
            fetchInbox(); // Refresh last message in sidebar
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send message');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-10">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <div className="flex h-[calc(100vh-8rem)] bg-jira-surface rounded-sm shadow-[var(--shadow-jira-card)] border border-jira-border overflow-hidden animate-in fade-in duration-500">

            {/* Sidebar - Inbox view */}
            <div className="w-1/3 border-r border-jira-border bg-jira-bg flex flex-col">
                <div className="p-4 border-b border-jira-border bg-jira-surface">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-jira-text">Messages</h2>
                        <button
                            onClick={() => {
                                setIsNewChatModalOpen(true);
                                fetchChatableUsers();
                            }}
                            className="p-1.5 rounded-sm hover:bg-gray-100 text-jira-blue transition-colors"
                            title="New Chat"
                        >
                            <UserPlus size={18} />
                        </button>
                    </div>
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            value={inboxSearch}
                            onChange={(e) => setInboxSearch(e.target.value)}
                            className="w-full bg-white border border-jira-border rounded-sm pl-9 pr-4 py-1.5 text-sm focus:border-jira-blue focus:ring-1 focus:ring-jira-blue outline-none transition-all placeholder:text-jira-text-subtle text-jira-text"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto hidden-scrollbar">
                    {filteredInbox.length === 0 ? (
                        <div className="p-6 text-center text-sm text-jira-text-subtle">
                            {inboxSearch ? 'No conversations found.' : "You don't have any messages yet. Start a conversation using the button above."}
                        </div>
                    ) : (
                        <div className="divide-y divide-jira-border/50">
                            {filteredInbox.map((c) => (
                                <div
                                    key={c.partner._id}
                                    onClick={() => setActivePartner(c.partner)}
                                    className={`p-4 cursor-pointer transition-all ${activePartner?._id === c.partner._id ? 'bg-jira-blue-light border-l-[3px] border-jira-blue' : 'hover:bg-gray-50 border-l-[3px] border-transparent'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded bg-white flex items-center justify-center border border-jira-border shrink-0 text-jira-blue text-sm">
                                            <span className="font-bold">
                                                {c.partner.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-semibold text-[14px] text-jira-text truncate">{c.partner.name}</h4>
                                                <span className="text-[11px] text-jira-text-subtle">
                                                    {c.lastMessage && new Date(c.lastMessage.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <p className={`text-[12px] truncate ${c.unreadCount > 0 ? 'font-semibold text-jira-text' : 'text-jira-text-subtle'}`}>
                                                    {c.lastMessage?.content || 'No messages yet'}
                                                </p>
                                                {c.unreadCount > 0 && (
                                                    <span className="bg-jira-danger text-white text-[10px] font-bold px-1.5 py-0.5 rounded ml-2">
                                                        {c.unreadCount}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Main chat area */}
            <div className="flex-1 flex flex-col bg-jira-bg">
                {activePartner ? (
                    <>
                        <div className="px-6 py-4 border-b border-jira-border flex items-center gap-4 bg-jira-surface sticky top-0 z-10">
                            <div className="w-10 h-10 rounded bg-jira-blue-light flex items-center justify-center font-bold text-jira-blue-text text-sm border border-jira-border">
                                {activePartner.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="font-semibold text-jira-text text-[15px] leading-tight">{activePartner.name}</h3>
                                <p className="text-[12px] font-bold tracking-wide uppercase text-jira-text-subtle mt-0.5">
                                    {activePartner.role} {activePartner.companyName ? ` • ${activePartner.companyName}` : ''}
                                </p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400 font-medium">
                                    <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4">
                                        <User className="w-8 h-8 opacity-50" />
                                    </div>
                                    No messages. Type below to start a conversation!
                                </div>
                            ) : (
                                messages.map((m, index) => {
                                    const isViewer = m.sender._id !== activePartner._id;

                                    return (
                                        <div
                                            key={m._id || index}
                                            className={`flex ${isViewer ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[70%] rounded px-4 py-2 text-[14px] ${isViewer
                                                    ? 'bg-jira-blue-light text-jira-text border border-jira-blue/20'
                                                    : 'bg-jira-surface text-jira-text border border-jira-border shadow-[var(--shadow-jira-card)]'
                                                    }`}
                                            >
                                                <p className="leading-relaxed break-words">{m.content}</p>
                                                <span className={`text-[10px] mt-1.5 block font-medium ${isViewer ? 'text-jira-blue-text text-right' : 'text-jira-text-subtle text-right'}`}>
                                                    {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="p-4 bg-jira-surface border-t border-jira-border">
                            <form onSubmit={handleSendMessage} className="flex gap-2">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder={`Message ${activePartner.name.split(' ')[0]}...`}
                                    className="flex-1 bg-white border border-jira-border rounded-sm px-4 py-2 focus:border-jira-blue focus:ring-1 focus:ring-jira-blue outline-none transition-all text-[14px] text-jira-text"
                                />
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="bg-jira-blue text-white px-5 rounded-sm hover:bg-jira-blue-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center group"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center bg-jira-bg text-jira-text-subtle">
                        <div className="w-16 h-16 bg-jira-surface rounded flex items-center justify-center shadow-[var(--shadow-jira-card)] mb-6 border border-jira-border">
                            <Send className="w-8 h-8 opacity-50" />
                        </div>
                        <h3 className="text-sm font-bold text-jira-text mb-2">Your Messages</h3>
                        <p className="text-[13px]">Select a conversation from the sidebar to start chatting.</p>
                    </div>
                )}
            </div>

            <Modal
                isOpen={isNewChatModalOpen}
                onClose={() => setIsNewChatModalOpen(false)}
                title="Start New Conversation"
            >
                <div className="space-y-4">
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name, company or role..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-jira-border rounded-sm pl-9 pr-4 py-1.5 text-sm focus:border-jira-blue focus:ring-1 focus:ring-jira-blue outline-none transition-all placeholder:text-jira-text-subtle text-jira-text"
                        />
                    </div>

                    <div className="max-h-[60vh] overflow-y-auto hidden-scrollbar divide-y divide-jira-border">
                        {fetchingUsers ? (
                            <div className="flex flex-col items-center py-10 gap-3">
                                <Loader2 className="w-6 h-6 animate-spin text-jira-blue" />
                                <p className="text-xs text-jira-text-subtle">Finding people...</p>
                            </div>
                        ) : filteredUsers.length === 0 ? (
                            <div className="py-10 text-center text-jira-text-subtle text-sm">
                                No users found.
                            </div>
                        ) : (
                            filteredUsers.map((u) => (
                                <div
                                    key={u._id}
                                    onClick={() => handleStartNewChat(u)}
                                    className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors group"
                                >
                                    <div className="w-9 h-9 rounded bg-jira-blue-light flex items-center justify-center font-bold text-jira-blue-text text-sm border border-jira-border group-hover:bg-jira-blue group-hover:text-white transition-colors">
                                        {u.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-jira-text truncate group-hover:text-jira-blue transition-colors">
                                            {u.name}
                                        </p>
                                        <p className="text-[11px] text-jira-text-subtle uppercase font-bold tracking-tight">
                                            {u.role} {u.companyName || u.designation ? ` • ${u.companyName || u.designation}` : ''}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Messages;
