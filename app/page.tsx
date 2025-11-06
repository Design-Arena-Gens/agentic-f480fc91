'use client'

import { useState } from 'react'
import { format } from 'date-fns'

interface GeneratedContent {
  platform: string
  content: string
  hashtags: string[]
  title?: string
  description?: string
  timestamp: string
}

export default function Home() {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState<'instagram' | 'youtube' | 'both'>('both')
  const [loading, setLoading] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[]>([])
  const [error, setError] = useState('')
  const [postStatus, setPostStatus] = useState<{ [key: string]: string }>({})

  const generateContent = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setError('')
    setGeneratedContent([])

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate content')
      }

      setGeneratedContent(data.content)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const postContent = async (content: GeneratedContent, index: number) => {
    setPostStatus({ ...postStatus, [index]: 'posting' })

    try {
      const response = await fetch('/api/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to post content')
      }

      setPostStatus({ ...postStatus, [index]: 'success' })
    } catch (err: any) {
      setPostStatus({ ...postStatus, [index]: `error: ${err.message}` })
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Social Media Agent
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            AI-powered content generation for Instagram & YouTube
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Content Topic
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Tips for healthy living, Tech reviews, Travel destinations..."
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              onKeyPress={(e) => e.key === 'Enter' && generateContent()}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Target Platform
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setPlatform('instagram')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  platform === 'instagram'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                Instagram
              </button>
              <button
                onClick={() => setPlatform('youtube')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  platform === 'youtube'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                YouTube
              </button>
              <button
                onClick={() => setPlatform('both')}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                  platform === 'both'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                Both
              </button>
            </div>
          </div>

          <button
            onClick={generateContent}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating Content...
              </span>
            ) : (
              'Generate Content'
            )}
          </button>

          {error && (
            <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg">
              {error}
            </div>
          )}
        </div>

        {generatedContent.length > 0 && (
          <div className="space-y-6">
            {generatedContent.map((content, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      content.platform === 'instagram'
                        ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                        : 'bg-red-500'
                    }`}>
                      <span className="text-white text-xl font-bold">
                        {content.platform === 'instagram' ? 'IG' : 'YT'}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
                        {content.platform}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {format(new Date(content.timestamp), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => postContent(content, index)}
                    disabled={postStatus[index] === 'posting'}
                    className={`px-6 py-2 rounded-lg font-medium transition-all ${
                      postStatus[index] === 'success'
                        ? 'bg-green-500 text-white'
                        : postStatus[index]?.startsWith('error')
                        ? 'bg-red-500 text-white'
                        : postStatus[index] === 'posting'
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {postStatus[index] === 'posting' ? 'Posting...' :
                     postStatus[index] === 'success' ? 'Posted!' :
                     postStatus[index]?.startsWith('error') ? 'Failed' : 'Post Now'}
                  </button>
                </div>

                {content.title && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Title
                    </h4>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">
                      {content.title}
                    </p>
                  </div>
                )}

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {content.platform === 'youtube' ? 'Description' : 'Caption'}
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {content.description || content.content}
                  </p>
                </div>

                {content.hashtags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                      Hashtags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {content.hashtags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {postStatus[index]?.startsWith('error') && (
                  <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg text-sm">
                    {postStatus[index].replace('error: ', '')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
