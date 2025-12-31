'use client'

import { useState, useRef } from 'react'

export default function Home() {
  const [recording, setRecording] = useState(false)
  const [videoURL, setVideoURL] = useState<string | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      })

      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' })
        const url = URL.createObjectURL(blob)
        setVideoURL(url)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setRecording(true)
    } catch (err) {
      alert('Error accessing camera/microphone. Please allow permissions.')
      console.error(err)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop()
      setRecording(false)
    }
  }

  const downloadVideo = () => {
    if (videoURL) {
      const a = document.createElement('a')
      a.href = videoURL
      a.download = `short-video-${Date.now()}.webm`
      a.click()
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🎬 How to Create Short Videos</h1>
        <p>Complete guide with tools and tips for creating engaging short-form content</p>
      </header>

      <div className="card">
        <h2>📝 Step-by-Step Process</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Plan Your Content</h4>
            <p>Define your message, target audience, and video goal. Write a brief script or outline key points.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Set Up Your Shot</h4>
            <p>Find good lighting (natural light or ring light), clean background, and stable camera position.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Record Your Video</h4>
            <p>Use your smartphone or camera. Keep it short (15-60 seconds), speak clearly, and be authentic.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h4>Edit Your Video</h4>
            <p>Trim clips, add text overlays, transitions, music, and effects to make it engaging.</p>
          </div>
          <div className="step">
            <div className="step-number">5</div>
            <h4>Add Finishing Touches</h4>
            <p>Include captions for accessibility, eye-catching thumbnails, and optimize for your platform.</p>
          </div>
          <div className="step">
            <div className="step-number">6</div>
            <h4>Publish & Share</h4>
            <p>Upload to your platform, use relevant hashtags, and engage with your audience.</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🛠️ Best Tools for Creating Short Videos</h2>

        <h3>Mobile Apps (Easiest)</h3>
        <div className="tools-grid">
          <div className="tool">
            <div className="tool-icon">📱</div>
            <h4>TikTok</h4>
            <p>Built-in editor with effects, filters, and music library</p>
          </div>
          <div className="tool">
            <div className="tool-icon">📸</div>
            <h4>Instagram Reels</h4>
            <p>Great for Instagram audience with creative tools</p>
          </div>
          <div className="tool">
            <div className="tool-icon">▶️</div>
            <h4>YouTube Shorts</h4>
            <p>Perfect for vertical videos up to 60 seconds</p>
          </div>
          <div className="tool">
            <div className="tool-icon">✂️</div>
            <h4>CapCut</h4>
            <p>Professional editing with templates and effects</p>
          </div>
        </div>

        <h3>Desktop Software (Advanced)</h3>
        <div className="tools-grid">
          <div className="tool">
            <div className="tool-icon">🎨</div>
            <h4>DaVinci Resolve</h4>
            <p>Free professional editor with color grading</p>
          </div>
          <div className="tool">
            <div className="tool-icon">🎬</div>
            <h4>Adobe Premiere Rush</h4>
            <p>Simplified Premiere for quick edits</p>
          </div>
          <div className="tool">
            <div className="tool-icon">🖥️</div>
            <h4>iMovie</h4>
            <p>Free Mac editor with templates</p>
          </div>
          <div className="tool">
            <div className="tool-icon">🌐</div>
            <h4>Canva Video</h4>
            <p>Browser-based with templates and stock media</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>💡 Pro Tips for Engaging Short Videos</h2>
        <ul className="tips-list">
          <li>
            <strong>Hook in First 3 Seconds:</strong> Start with something attention-grabbing to prevent scrolling
          </li>
          <li>
            <strong>Use Vertical Format:</strong> 9:16 ratio works best for mobile platforms
          </li>
          <li>
            <strong>Add Captions:</strong> 85% of videos are watched without sound - make yours accessible
          </li>
          <li>
            <strong>Keep It Concise:</strong> Get to the point quickly, aim for 15-30 seconds initially
          </li>
          <li>
            <strong>Use Trending Music:</strong> Platform algorithms favor trending sounds
          </li>
          <li>
            <strong>Good Lighting is Key:</strong> Natural daylight or a ring light improves quality dramatically
          </li>
          <li>
            <strong>Tell a Story:</strong> Even short videos need a beginning, middle, and end
          </li>
          <li>
            <strong>Call to Action:</strong> Tell viewers what to do next (like, follow, comment)
          </li>
          <li>
            <strong>Post Consistently:</strong> Regular posting helps build an audience
          </li>
          <li>
            <strong>Analyze Performance:</strong> Check metrics to see what works and iterate
          </li>
        </ul>
      </div>

      <div className="card">
        <h2>🎯 Platform-Specific Specs</h2>
        <div className="platform-grid">
          <div className="platform">
            <div className="platform-icon">📱</div>
            <h4>TikTok</h4>
            <p>15-60 seconds</p>
            <p>9:16 vertical</p>
            <p>1080x1920px</p>
          </div>
          <div className="platform">
            <div className="platform-icon">📸</div>
            <h4>Instagram Reels</h4>
            <p>15-90 seconds</p>
            <p>9:16 vertical</p>
            <p>1080x1920px</p>
          </div>
          <div className="platform">
            <div className="platform-icon">▶️</div>
            <h4>YouTube Shorts</h4>
            <p>Up to 60 seconds</p>
            <p>9:16 vertical</p>
            <p>1080x1920px</p>
          </div>
          <div className="platform">
            <div className="platform-icon">👥</div>
            <h4>Facebook Reels</h4>
            <p>Up to 60 seconds</p>
            <p>9:16 vertical</p>
            <p>1080x1920px</p>
          </div>
          <div className="platform">
            <div className="platform-icon">💼</div>
            <h4>LinkedIn Video</h4>
            <p>15-30 seconds ideal</p>
            <p>1:1 or 16:9</p>
            <p>Professional content</p>
          </div>
          <div className="platform">
            <div className="platform-icon">🐦</div>
            <h4>Twitter/X</h4>
            <p>Up to 2:20 minutes</p>
            <p>Various ratios</p>
            <p>Quick, punchy content</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🎥 Try Recording Now!</h2>
        <div className="recorder-section">
          <h3>Browser-Based Video Recorder</h3>
          <p>Record a quick video right here to practice</p>

          {!recording && !videoURL && (
            <button className="btn" onClick={startRecording}>
              🔴 Start Recording
            </button>
          )}

          {recording && (
            <>
              <div className="status">⏺️ Recording in progress...</div>
              <br />
              <button className="btn btn-stop" onClick={stopRecording}>
                ⏹️ Stop Recording
              </button>
            </>
          )}

          {videoURL && (
            <div className="video-preview">
              <video src={videoURL} controls width="400" />
              <br />
              <button className="btn" onClick={downloadVideo}>
                💾 Download Video
              </button>
              <button className="btn" onClick={() => {
                setVideoURL(null)
                chunksRef.current = []
              }}>
                🔄 Record Another
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2>📚 Content Ideas for Short Videos</h2>
        <ul className="tips-list">
          <li>Quick tutorials or how-tos in your niche</li>
          <li>Behind-the-scenes glimpses of your work</li>
          <li>Before/after transformations</li>
          <li>Product demos or unboxings</li>
          <li>Day-in-the-life content</li>
          <li>Quick tips or life hacks</li>
          <li>Reaction videos to trends</li>
          <li>Q&A sessions answering common questions</li>
          <li>Challenges or trends participation</li>
          <li>Personal stories or experiences</li>
        </ul>
      </div>
    </div>
  )
}
