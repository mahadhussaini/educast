import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { ChatInterface } from '../components/chat/ChatInterface';
import { cn } from '../utils';

// Mock participants data
const mockParticipants = [
  { id: '1', name: 'John Instructor', role: 'instructor', isVideoOn: true, isAudioOn: true, isScreenSharing: false, hasRaisedHand: false },
  { id: '2', name: 'Alice Student', role: 'student', isVideoOn: true, isAudioOn: false, isScreenSharing: false, hasRaisedHand: true },
  { id: '3', name: 'Bob Student', role: 'student', isVideoOn: false, isAudioOn: true, isScreenSharing: false, hasRaisedHand: false },
  { id: '4', name: 'Carol Student', role: 'student', isVideoOn: true, isAudioOn: true, isScreenSharing: false, hasRaisedHand: false },
  { id: '5', name: 'David Student', role: 'student', isVideoOn: false, isAudioOn: false, isScreenSharing: false, hasRaisedHand: true },
];

interface VideoTileProps {
  participant: typeof mockParticipants[0];
  isLocal?: boolean;
}

const VideoTile: React.FC<VideoTileProps> = ({ participant, isLocal = false }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // In a real implementation, this would handle WebRTC streams
  useEffect(() => {
    if (videoRef.current && participant.isVideoOn) {
      // Simulate video stream - in real app, this would be WebRTC stream
      // navigator.mediaDevices.getUserMedia({ video: true })
      //   .then(stream => { videoRef.current!.srcObject = stream; });
    }
  }, [participant.isVideoOn]);

  return (
    <div className={cn(
      'relative bg-gray-900 rounded-lg overflow-hidden',
      participant.isScreenSharing ? 'col-span-full row-span-2' : 'aspect-video'
    )}>
      {participant.isVideoOn ? (
        <video
          ref={videoRef}
          autoPlay
          muted={isLocal}
          className="w-full h-full object-cover"
          poster={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=200&fit=crop&crop=face`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gray-800">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-white text-xl font-medium">
                {participant.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <p className="text-white text-sm">{participant.name}</p>
          </div>
        </div>
      )}

      {/* Participant info overlay */}
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="bg-black bg-opacity-50 text-white text-sm px-2 py-1 rounded">
            {participant.name}
          </span>
          {participant.role === 'instructor' && (
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
              Instructor
            </span>
          )}
        </div>

        <div className="flex items-center space-x-1">
          {!participant.isAudioOn && (
            <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
          )}
          {participant.hasRaisedHand && (
            <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✋</span>
            </div>
          )}
        </div>
      </div>

      {/* Screen sharing indicator */}
      {participant.isScreenSharing && (
        <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
          Screen Sharing
        </div>
      )}
    </div>
  );
};

export const LiveClass: React.FC = () => {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [participants, setParticipants] = useState(mockParticipants);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [hasRaisedHand, setHasRaisedHand] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState<'participants' | 'chat'>('participants');

  // Mock class data
  const classData = {
    id: classId,
    title: 'Introduction to React',
    instructor: 'John Instructor',
    description: 'Live class session',
  };

  const currentUser = participants.find(p => p.id === user?.id) || {
    id: user?.id || 'local',
    name: user?.name || 'You',
    role: user?.role || 'student',
    isVideoOn,
    isAudioOn,
    isScreenSharing,
    hasRaisedHand,
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    setParticipants(prev => prev.map(p =>
      p.id === currentUser.id ? { ...p, isVideoOn: !isVideoOn } : p
    ));
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    setParticipants(prev => prev.map(p =>
      p.id === currentUser.id ? { ...p, isAudioOn: !isAudioOn } : p
    ));
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    setParticipants(prev => prev.map(p =>
      p.id === currentUser.id ? { ...p, isScreenSharing: !isScreenSharing } : p
    ));
  };

  const toggleRaiseHand = () => {
    setHasRaisedHand(!hasRaisedHand);
    setParticipants(prev => prev.map(p =>
      p.id === currentUser.id ? { ...p, hasRaisedHand: !hasRaisedHand } : p
    ));
  };

  const leaveClass = () => {
    navigate(user?.role === 'instructor' ? '/instructor/dashboard' : '/student/dashboard');
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={cn(
      'min-h-screen bg-gray-900 flex flex-col',
      isFullscreen ? 'fixed inset-0 z-50' : ''
    )}>
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-white text-lg font-semibold">{classData.title}</h1>
            <span className="text-gray-400 text-sm">•</span>
            <span className="text-gray-300 text-sm">{participants.length} participants</span>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleFullscreen}
              className="text-gray-300 hover:text-white"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={leaveClass}
              className="text-red-400 hover:text-red-300"
            >
              Leave
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Video Grid */}
        <div className="flex-1 p-4">
          <div className={cn(
            'grid gap-4 h-full',
            participants.some(p => p.isScreenSharing)
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          )}>
            {participants.map((participant) => (
              <VideoTile
                key={participant.id}
                participant={participant}
                isLocal={participant.id === currentUser.id}
              />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Sidebar Tabs */}
          <div className="border-b border-gray-700">
            <div className="flex">
              <button
                onClick={() => setActiveTab('participants')}
                className={cn(
                  'flex-1 px-4 py-3 text-sm font-medium transition-colors',
                  activeTab === 'participants'
                    ? 'text-white bg-gray-700 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                )}
              >
                Participants ({participants.length})
              </button>
              <button
                onClick={() => setActiveTab('chat')}
                className={cn(
                  'flex-1 px-4 py-3 text-sm font-medium transition-colors',
                  activeTab === 'chat'
                    ? 'text-white bg-gray-700 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                )}
              >
                Chat
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1">
            {activeTab === 'participants' ? (
              <div className="p-4 space-y-2 overflow-y-auto">
                {participants.map((participant) => (
                  <div key={participant.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-700">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {participant.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{participant.name}</p>
                        {participant.role === 'instructor' && (
                          <p className="text-blue-400 text-xs">Instructor</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      {!participant.isAudioOn && (
                        <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      )}
                      {participant.hasRaisedHand && (
                        <span className="text-yellow-500 text-sm">✋</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ChatInterface />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <footer className="bg-gray-800 border-t border-gray-700 px-4 py-4">
        <div className="flex items-center justify-center space-x-4">
          {/* Video Toggle */}
          <Button
            variant="ghost"
            size="lg"
            onClick={toggleVideo}
            className={cn(
              'rounded-full w-12 h-12 p-0',
              !isVideoOn ? 'bg-red-600 hover:bg-red-700 text-white' : 'text-gray-300 hover:text-white'
            )}
          >
            {isVideoOn ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            )}
          </Button>

          {/* Audio Toggle */}
          <Button
            variant="ghost"
            size="lg"
            onClick={toggleAudio}
            className={cn(
              'rounded-full w-12 h-12 p-0',
              !isAudioOn ? 'bg-red-600 hover:bg-red-700 text-white' : 'text-gray-300 hover:text-white'
            )}
          >
            {isAudioOn ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </Button>

          {/* Screen Share */}
          <Button
            variant="ghost"
            size="lg"
            onClick={toggleScreenShare}
            className={cn(
              'rounded-full w-12 h-12 p-0',
              isScreenSharing ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'text-gray-300 hover:text-white'
            )}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </Button>

          {/* Raise Hand (Students only) */}
          {user?.role === 'student' && (
            <Button
              variant="ghost"
              size="lg"
              onClick={toggleRaiseHand}
              className={cn(
                'rounded-full w-12 h-12 p-0',
                hasRaisedHand ? 'bg-yellow-600 hover:bg-yellow-700 text-white' : 'text-gray-300 hover:text-white'
              )}
            >
              <span className="text-xl">✋</span>
            </Button>
          )}

          {/* Leave Button */}
          <Button
            variant="ghost"
            size="lg"
            onClick={leaveClass}
            className="bg-red-600 hover:bg-red-700 text-white rounded-full w-12 h-12 p-0 ml-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 17l-4 4m0 0l-4-4m4 4V3" />
            </svg>
          </Button>
        </div>
      </footer>
    </div>
  );
};