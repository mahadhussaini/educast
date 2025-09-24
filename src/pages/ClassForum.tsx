import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { InstructorSidebar } from '../components/layout/InstructorSidebar';
import { StudentSidebar } from '../components/layout/StudentSidebar';
import { DiscussionForum } from '../components/forum/DiscussionForum';
import { useAuth } from '../contexts/AuthContext';

// Mock data - replace with API calls
const mockPosts = [
  {
    id: '1',
    authorId: '1',
    authorName: 'John Instructor',
    authorRole: 'instructor' as const,
    title: 'Welcome to React Fundamentals!',
    content: 'Hello everyone! Welcome to our React Fundamentals class. I\'m excited to have you all here.\n\nThis discussion forum is where we can:\n• Ask questions about the material\n• Share resources and helpful links\n• Discuss real-world applications\n• Connect with fellow learners\n\nPlease introduce yourselves and let me know what you hope to achieve in this course!',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    replies: [
      {
        id: '1-1',
        authorId: '2',
        authorName: 'Alice Student',
        authorRole: 'student' as const,
        content: 'Hi John! I\'m Alice, a frontend developer looking to deepen my React knowledge. I\'m particularly interested in state management and performance optimization.',
        createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        upvotes: 3,
        downvotes: 0,
      },
      {
        id: '1-2',
        authorId: '3',
        authorName: 'Bob Student',
        authorRole: 'student' as const,
        content: 'Hello! I\'m Bob, relatively new to React. Looking forward to learning the fundamentals and building some cool projects.',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        upvotes: 2,
        downvotes: 0,
      },
      {
        id: '1-3',
        authorId: '1',
        authorName: 'John Instructor',
        authorRole: 'instructor' as const,
        content: 'Great to have you both here! We\'ll be covering everything from basic components to advanced patterns. Feel free to ask questions anytime - there are no dumb questions in programming! 😉',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        upvotes: 4,
        downvotes: 0,
      },
    ],
    upvotes: 5,
    downvotes: 0,
    isPinned: true,
    tags: ['introduction', 'welcome'],
  },
  {
    id: '2',
    authorId: '4',
    authorName: 'Carol Student',
    authorRole: 'student' as const,
    title: 'Question about useState vs useReducer',
    content: 'Hi everyone! I\'ve been reading about React hooks and I\'m confused about when to use useState vs useReducer. \n\nFrom what I understand:\n• useState is for simple state\n• useReducer is for complex state logic\n\nBut I\'d love to hear more specific examples from people who have used both. When do you decide to switch from useState to useReducer?',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    replies: [
      {
        id: '2-1',
        authorId: '1',
        authorName: 'John Instructor',
        authorRole: 'instructor' as const,
        content: 'Excellent question Carol! \n\n**useState** is perfect for:\n• Simple values (strings, numbers, booleans)\n• Independent state updates\n• When you have 1-2 state variables\n\n**useReducer** is better for:\n• Complex state logic with multiple related values\n• When state updates depend on the previous state\n• When you have many state transitions\n• When you want to centralize state logic\n\nA good rule of thumb: If you find yourself writing complex useEffect dependencies or have many interconnected state variables, consider useReducer.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        upvotes: 8,
        downvotes: 0,
      },
      {
        id: '2-2',
        authorId: '2',
        authorName: 'Alice Student',
        authorRole: 'student' as const,
        content: 'Thanks for the detailed explanation John! I\'ve been working on a form with multiple validation states and interdependent fields. Sounds like useReducer might be perfect for that.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        upvotes: 2,
        downvotes: 0,
      },
    ],
    upvotes: 6,
    downvotes: 0,
    tags: ['hooks', 'useState', 'useReducer', 'state-management'],
  },
  {
    id: '3',
    authorId: '5',
    authorName: 'David Student',
    authorRole: 'student' as const,
    title: 'Useful React Resources',
    content: 'I\'ve been collecting some great React resources. Here are a few that have helped me:\n\n**Official Documentation:**\n• React Docs: https://react.dev\n• React Router: https://reactrouter.com\n\n**Learning Platforms:**\n• freeCodeCamp React curriculum\n• Egghead.io React courses\n• Frontend Masters\n\n**Communities:**\n• React subreddit (r/reactjs)\n• React Discord\n• Dev.to React articles\n\nWhat are your favorite React learning resources?',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    replies: [
      {
        id: '3-1',
        authorId: '3',
        authorName: 'Bob Student',
        authorRole: 'student' as const,
        content: 'Thanks for sharing! I\'ve been using the React docs a lot, but I didn\'t know about Egghead.io. Their video format is perfect for visual learners like me.',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
        upvotes: 3,
        downvotes: 0,
      },
      {
        id: '3-2',
        authorId: '1',
        authorName: 'John Instructor',
        authorRole: 'instructor' as const,
        content: 'Great resource collection David! I\'d also recommend:\n\n• Kent C. Dodds\' Epic React (advanced)\n• React Patterns by Michael Chan\n• The React Developer Roadmap on GitHub\n\nKeep up the great sharing! 📚',
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
        upvotes: 5,
        downvotes: 0,
      },
    ],
    upvotes: 7,
    downvotes: 0,
    tags: ['resources', 'learning', 'community'],
  },
];

export const ClassForum: React.FC = () => {
  const { classId } = useParams<{ classId: string }>();
  const { user } = useAuth();
  const [posts, setPosts] = useState(mockPosts);
  const [classInfo, setClassInfo] = useState({
    title: 'Introduction to React',
    instructor: 'John Instructor',
  });

  const handleCreatePost = (title: string, content: string, tags?: string[]) => {
    const newPost = {
      id: Date.now().toString(),
      authorId: user?.id || 'unknown',
      authorName: user?.name || 'Anonymous',
      authorRole: user?.role as 'instructor' | 'student' || 'student',
      title,
      content,
      createdAt: new Date(),
      replies: [],
      upvotes: 0,
      downvotes: 0,
      tags: tags || [],
    };

    setPosts(prev => [newPost, ...prev]);
  };

  const handleReply = (postId: string, content: string, parentReplyId?: string) => {
    const newReply = {
      id: Date.now().toString(),
      authorId: user?.id || 'unknown',
      authorName: user?.name || 'Anonymous',
      authorRole: user?.role as 'instructor' | 'student' || 'student',
      content,
      createdAt: new Date(),
      upvotes: 0,
      downvotes: 0,
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          replies: [...post.replies, newReply],
        };
      }
      return post;
    }));
  };

  const handleVote = (postId: string, type: 'up' | 'down', replyId?: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        if (replyId) {
          // Vote on a reply
          return {
            ...post,
            replies: post.replies.map(reply => {
              if (reply.id === replyId) {
                const currentVote = reply.userVote;
                let upvotes = reply.upvotes;
                let downvotes = reply.downvotes;

                // Remove previous vote
                if (currentVote === 'up') upvotes--;
                if (currentVote === 'down') downvotes--;

                // Add new vote
                if (type !== currentVote) {
                  if (type === 'up') upvotes++;
                  if (type === 'down') downvotes++;
                }

                return {
                  ...reply,
                  upvotes,
                  downvotes,
                  userVote: type === currentVote ? null : type,
                };
              }
              return reply;
            }),
          };
        } else {
          // Vote on post
          const currentVote = post.userVote;
          let upvotes = post.upvotes;
          let downvotes = post.downvotes;

          // Remove previous vote
          if (currentVote === 'up') upvotes--;
          if (currentVote === 'down') downvotes--;

          // Add new vote
          if (type !== currentVote) {
            if (type === 'up') upvotes++;
            if (type === 'down') downvotes++;
          }

          return {
            ...post,
            upvotes,
            downvotes,
            userVote: type === currentVote ? null : type,
          };
        }
      }
      return post;
    }));
  };

  const handlePin = (postId: string) => {
    setPosts(prev => prev.map(post =>
      post.id === postId
        ? { ...post, isPinned: !post.isPinned }
        : post
    ));
  };

  const handleLock = (postId: string) => {
    setPosts(prev => prev.map(post =>
      post.id === postId
        ? { ...post, isLocked: !post.isLocked }
        : post
    ));
  };

  const SidebarComponent = user?.role === 'instructor' ? InstructorSidebar : StudentSidebar;

  return (
    <Layout sidebar={<SidebarComponent />}>
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <DiscussionForum
          classId={classId}
          classTitle={classInfo.title}
          posts={posts}
          onCreatePost={handleCreatePost}
          onReply={handleReply}
          onVote={handleVote}
          onPin={handlePin}
          onLock={handleLock}
          canModerate={user?.role === 'instructor'}
        />
      </div>
    </Layout>
  );
};
