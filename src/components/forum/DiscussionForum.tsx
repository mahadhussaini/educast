import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { cn, formatDateTime } from '../../utils';

interface DiscussionPost {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: 'instructor' | 'student';
  title: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
  replies: DiscussionReply[];
  isPinned?: boolean;
  isLocked?: boolean;
  tags?: string[];
  upvotes: number;
  downvotes: number;
  userVote?: 'up' | 'down' | null;
}

interface DiscussionReply {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: 'instructor' | 'student';
  content: string;
  createdAt: Date;
  updatedAt?: Date;
  parentId?: string;
  upvotes: number;
  downvotes: number;
  userVote?: 'up' | 'down' | null;
}

interface DiscussionForumProps {
  classId?: string;
  classTitle?: string;
  posts: DiscussionPost[];
  onCreatePost: (title: string, content: string, tags?: string[]) => void;
  onReply: (postId: string, content: string, parentReplyId?: string) => void;
  onVote: (postId: string, type: 'up' | 'down', replyId?: string) => void;
  onPin?: (postId: string) => void;
  onLock?: (postId: string) => void;
  canModerate?: boolean;
}

export const DiscussionForum: React.FC<DiscussionForumProps> = ({
  classId,
  classTitle,
  posts,
  onCreatePost,
  onReply,
  onVote,
  onPin,
  onLock,
  canModerate = false,
}) => {
  const { user } = useAuth();
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTags, setNewPostTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [filter, setFilter] = useState<'all' | 'unanswered' | 'pinned'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest' | 'popular'>('latest');

  const replyInputRef = useRef<HTMLTextAreaElement>(null);

  const filteredPosts = posts
    .filter(post => {
      if (filter === 'unanswered') return post.replies.length === 0;
      if (filter === 'pinned') return post.isPinned;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'latest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'popular':
          return (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes);
        default:
          return 0;
      }
    });

  const handleCreatePost = () => {
    if (newPostTitle.trim() && newPostContent.trim()) {
      onCreatePost(newPostTitle.trim(), newPostContent.trim(), newPostTags);
      setNewPostTitle('');
      setNewPostContent('');
      setNewPostTags([]);
      setShowCreateForm(false);
    }
  };

  const handleReply = (postId: string, parentReplyId?: string) => {
    if (replyContent.trim()) {
      onReply(postId, replyContent.trim(), parentReplyId);
      setReplyContent('');
      setReplyingTo(null);
    }
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !newPostTags.includes(tag) && newPostTags.length < 5) {
      setNewPostTags(prev => [...prev, tag]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setNewPostTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handleTagKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  const startReply = (postId: string) => {
    setReplyingTo(postId);
    setTimeout(() => replyInputRef.current?.focus(), 100);
  };

  const getVoteButtonClass = (currentVote: 'up' | 'down' | null, buttonType: 'up' | 'down') => {
    return cn(
      'flex items-center space-x-1 px-2 py-1 rounded transition-colors',
      currentVote === buttonType
        ? buttonType === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        : 'text-gray-500 hover:bg-gray-100'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {classTitle ? `${classTitle} Discussion` : 'Discussion Forum'}
          </h2>
          <p className="text-gray-600 mt-1">
            {posts.length} discussion{posts.length !== 1 ? 's' : ''} • {posts.reduce((sum, post) => sum + post.replies.length, 0)} replies
          </p>
        </div>

        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Discussion
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as typeof filter)}
                className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Discussions</option>
                <option value="unanswered">Unanswered</option>
                <option value="pinned">Pinned</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort by</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Post Form */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Start a New Discussion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <input
              type="text"
              placeholder="Discussion title..."
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg font-medium"
            />

            <textarea
              placeholder="Share your thoughts, ask questions, or start a discussion..."
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />

            {/* Tags */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Tags (Optional)</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {newPostTags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-800"
                  >
                    {tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="ml-1 text-primary-600 hover:text-primary-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              {newPostTags.length < 5 && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={handleTagKeyPress}
                    placeholder="Add a tag"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  />
                  <Button
                    type="button"
                    onClick={addTag}
                    variant="outline"
                    size="sm"
                    disabled={!tagInput.trim() || newPostTags.includes(tagInput.trim())}
                  >
                    Add
                  </Button>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowCreateForm(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreatePost}
                disabled={!newPostTitle.trim() || !newPostContent.trim()}
              >
                Post Discussion
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Posts List */}
      <div className="space-y-4">
        {filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No discussions yet</h3>
              <p className="text-gray-500 mb-4">Be the first to start a conversation!</p>
              <Button onClick={() => setShowCreateForm(true)}>Start Discussion</Button>
            </CardContent>
          </Card>
        ) : (
          filteredPosts.map((post) => (
            <Card key={post.id} className={cn(post.isPinned && 'ring-2 ring-blue-500')}>
              <CardContent className="p-6">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium',
                      post.authorRole === 'instructor' ? 'bg-blue-600 text-white' : 'bg-gray-600 text-white'
                    )}>
                      {post.authorName.charAt(0).toUpperCase()}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900">{post.authorName}</span>
                        {post.authorRole === 'instructor' && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            Instructor
                          </span>
                        )}
                        {post.isPinned && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                            📌 Pinned
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{formatDateTime(post.createdAt)}</span>
                        {post.updatedAt && post.updatedAt > post.createdAt && (
                          <span>• Edited {formatDateTime(post.updatedAt)}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Moderation Actions */}
                  {canModerate && (
                    <div className="flex items-center space-x-2">
                      {onPin && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onPin(post.id)}
                          className={cn(
                            'text-xs',
                            post.isPinned ? 'text-yellow-600' : 'text-gray-500'
                          )}
                        >
                          📌
                        </Button>
                      )}
                      {onLock && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onLock(post.id)}
                          className={cn(
                            'text-xs',
                            post.isLocked ? 'text-red-600' : 'text-gray-500'
                          )}
                        >
                          {post.isLocked ? '🔒' : '🔓'}
                        </Button>
                      )}
                    </div>
                  )}
                </div>

                {/* Post Content */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
                  <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {/* Voting */}
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => onVote(post.id, 'up')}
                        className={getVoteButtonClass(post.userVote, 'up')}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                        <span className="text-xs">{post.upvotes}</span>
                      </button>

                      <button
                        onClick={() => onVote(post.id, 'down')}
                        className={getVoteButtonClass(post.userVote, 'down')}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        <span className="text-xs">{post.downvotes}</span>
                      </button>
                    </div>

                    {/* Reply Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => startReply(post.id)}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                      Reply
                    </Button>
                  </div>

                  <div className="text-sm text-gray-500">
                    {post.replies.length} repl{post.replies.length !== 1 ? 'ies' : 'y'}
                  </div>
                </div>

                {/* Reply Form */}
                {replyingTo === post.id && (
                  <div className="mb-4 pl-4 border-l-2 border-gray-200">
                    <textarea
                      ref={replyInputRef}
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      placeholder="Write your reply..."
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <div className="flex justify-end space-x-2 mt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setReplyingTo(null);
                          setReplyContent('');
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleReply(post.id)}
                        disabled={!replyContent.trim()}
                      >
                        Reply
                      </Button>
                    </div>
                  </div>
                )}

                {/* Replies */}
                {post.replies.length > 0 && (
                  <div className="space-y-3 pl-4 border-l-2 border-gray-200">
                    {post.replies.map((reply) => (
                      <div key={reply.id} className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-start space-x-3 mb-2">
                          <div className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium',
                            reply.authorRole === 'instructor' ? 'bg-blue-600 text-white' : 'bg-gray-600 text-white'
                          )}>
                            {reply.authorName.charAt(0).toUpperCase()}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-gray-900 text-sm">{reply.authorName}</span>
                              {reply.authorRole === 'instructor' && (
                                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs rounded">
                                  Instructor
                                </span>
                              )}
                              <span className="text-xs text-gray-500">{formatDateTime(reply.createdAt)}</span>
                            </div>

                            <p className="text-gray-700 text-sm whitespace-pre-wrap">{reply.content}</p>

                            {/* Reply voting */}
                            <div className="flex items-center space-x-2 mt-2">
                              <button
                                onClick={() => onVote(post.id, 'up', reply.id)}
                                className={cn(
                                  'flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors',
                                  reply.userVote === 'up' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-100'
                                )}
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                </svg>
                                <span>{reply.upvotes}</span>
                              </button>

                              <button
                                onClick={() => onVote(post.id, 'down', reply.id)}
                                className={cn(
                                  'flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors',
                                  reply.userVote === 'down' ? 'bg-red-100 text-red-700' : 'text-gray-500 hover:bg-gray-100'
                                )}
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                                <span>{reply.downvotes}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
