'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function EditorPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [currentTab, setCurrentTab] = useState('timeline');
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [playbackProgress, setPlaybackProgress] = useState(33);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
      setIsEditing(true);
    }
  };

  const handleExport = () => {
    setTimeout(() => {
      alert('Video exported successfully!');
      router.push('/dashboard');
    }, 2000);
  };

  const timelineTracks = [
    { id: 1, type: 'video', name: 'Main Video', duration: '00:30', color: 'bg-blue-500', width: 'w-full' },
    { id: 2, type: 'audio', name: 'Background Music', duration: '00:30', color: 'bg-green-500', width: 'w-full' },
    { id: 3, type: 'text', name: 'Title Overlay', duration: '00:10', color: 'bg-purple-500', width: 'w-1/3' },
  ];

  const tabLabels = {
    timeline: 'Timeline',
    effects: 'Effects',
    audio: 'Audio',
    export: 'Export'
  };

  // Progress bar widths based on playback progress
  const progressWidths = ['w-0', 'w-1/4', 'w-1/2', 'w-3/4', 'w-full'];
  const currentProgressWidth = progressWidths[Math.floor(playbackProgress / 25)];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Go back to previous page"
            >
              ← Back
            </button>
            <h1 className="text-2xl font-bold">Video Editor</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              aria-label="Save current project as draft"
            >
              Save Draft
            </button>
            <button
              onClick={handleExport}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
              aria-label="Export finished video"
            >
              Export Video
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <aside className="w-80 bg-gray-800 border-r border-gray-700 p-4">
          <div className="space-y-6">
            {/* Media Section */}
            <section aria-labelledby="media-section">
              <h2 id="media-section" className="text-lg font-semibold mb-3">Media</h2>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  className="bg-gray-700 p-4 rounded-lg cursor-pointer hover:bg-gray-600 flex flex-col items-center"
                  aria-label="Video assets"
                >
                  <div className="w-8 h-8 bg-blue-500 rounded mb-2"></div>
                  <span className="text-xs">Videos</span>
                </button>
                <button 
                  className="bg-gray-700 p-4 rounded-lg cursor-pointer hover:bg-gray-600 flex flex-col items-center"
                  aria-label="Audio assets"
                >
                  <div className="w-8 h-8 bg-green-500 rounded mb-2"></div>
                  <span className="text-xs">Audio</span>
                </button>
                <button 
                  className="bg-gray-700 p-4 rounded-lg cursor-pointer hover:bg-gray-600 flex flex-col items-center"
                  aria-label="Text overlays"
                >
                  <div className="w-8 h-8 bg-purple-500 rounded mb-2"></div>
                  <span className="text-xs">Text</span>
                </button>
                <button 
                  className="bg-gray-700 p-4 rounded-lg cursor-pointer hover:bg-gray-600 flex flex-col items-center"
                  aria-label="Visual effects"
                >
                  <div className="w-8 h-8 bg-yellow-500 rounded mb-2"></div>
                  <span className="text-xs">Effects</span>
                </button>
              </div>
            </section>

            {/* Project Files Section */}
            <section aria-labelledby="files-section">
              <h2 id="files-section" className="text-lg font-semibold mb-3">Project Files</h2>
              <div className="space-y-2">
                <div className="bg-gray-700 p-3 rounded-lg">
                  <p className="text-sm">interview.mp4</p>
                  <p className="text-xs text-gray-400">00:30 • 1080p</p>
                </div>
                <div className="bg-gray-700 p-3 rounded-lg">
                  <p className="text-sm">background_music.mp3</p>
                  <p className="text-xs text-gray-400">02:15 • 320kbps</p>
                </div>
              </div>
            </section>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {/* Preview Window */}
          <section 
            className="flex-1 bg-black flex items-center justify-center p-8"
            aria-label="Video preview"
          >
            {videoSrc ? (
              <div className="w-full h-full bg-gray-800 rounded-lg overflow-hidden">
                <video
                  src={videoSrc}
                  className="w-full h-full object-contain"
                  controls
                  aria-label="Video player"
                />
              </div>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-400 mb-4">No video loaded</p>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="video/*"
                  className="hidden"
                  id="video-upload"
                  aria-label="Upload video file"
                />
                <label htmlFor="video-upload" className="cursor-pointer">
                  <span className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors inline-block">
                    Upload Video
                  </span>
                </label>
              </div>
            )}
          </section>

          {/* Timeline Section */}
          <section 
            className="bg-gray-800 border-t border-gray-700 p-4"
            aria-label="Timeline editor"
          >
            <div className="flex space-x-4 mb-4" role="tablist" aria-label="Editor sections">
              {Object.entries(tabLabels).map(([tabKey, tabLabel]) => {
                const isSelected = currentTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    onClick={() => setCurrentTab(tabKey)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                    role="tab"
                    aria-selected={isSelected ? "true" : "false"} // Fixed: Convert boolean to string
                    id={`${tabKey}-tab`}
                  >
                    {tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="bg-gray-700 rounded-lg p-4" role="tabpanel" aria-labelledby="timeline-tab">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Timeline</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">00:00:00</span>
                  <div className="w-px h-4 bg-gray-600" aria-hidden="true"></div>
                  <span className="text-sm text-gray-400">00:00:30</span>
                </div>
              </div>

              <div className="space-y-3">
                {timelineTracks.map((track) => (
                  <div key={track.id} className="flex items-center space-x-3">
                    <div className="w-20 text-sm text-gray-400" aria-label={`${track.name} track`}>
                      {track.name}
                    </div>
                    <div 
                      className="flex-1 h-12 bg-gray-600 rounded relative"
                      aria-label={`${track.name} timeline track`}
                    >
                      <div
                        className={`h-full ${track.color} rounded absolute top-0 left-0 ${track.width}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-600">
                <div className="flex space-x-3 items-center">
                  <div 
                    className="flex-1 h-2 bg-gray-600 rounded-full"
                    aria-label={`Playback progress: ${playbackProgress}%`}
                  >
                    <div className={`h-2 bg-blue-500 rounded-full ${currentProgressWidth}`}></div>
                  </div>
                  <button 
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded text-sm"
                    aria-label="Play video"
                  >
                    Play
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}