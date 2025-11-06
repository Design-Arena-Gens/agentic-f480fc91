import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

export async function POST(request: NextRequest) {
  try {
    const { topic, platform } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY || '',
    })

    const content = []

    if (platform === 'instagram' || platform === 'both') {
      const instagramPrompt = `Generate engaging Instagram post content about: ${topic}

Requirements:
- Write a captivating caption (150-200 words)
- Include 15-20 relevant hashtags
- Make it engaging and shareable
- Use emojis appropriately
- Include a call-to-action

Format your response as JSON:
{
  "caption": "the post caption with emojis",
  "hashtags": ["hashtag1", "hashtag2", ...]
}`

      const igMessage = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        messages: [{ role: 'user', content: instagramPrompt }],
      })

      const igTextContent = igMessage.content.find((block) => block.type === 'text')
      if (igTextContent && 'text' in igTextContent) {
        try {
          const igData = JSON.parse(igTextContent.text)
          content.push({
            platform: 'instagram',
            content: igData.caption,
            hashtags: igData.hashtags,
            timestamp: new Date().toISOString(),
          })
        } catch (e) {
          // Fallback if JSON parsing fails
          content.push({
            platform: 'instagram',
            content: igTextContent.text,
            hashtags: ['#content', '#socialmedia', '#ai'],
            timestamp: new Date().toISOString(),
          })
        }
      }
    }

    if (platform === 'youtube' || platform === 'both') {
      const youtubePrompt = `Generate YouTube video content about: ${topic}

Requirements:
- Create an attention-grabbing title (60-70 characters)
- Write a detailed video description (300-400 words)
- Include 10-15 relevant tags/hashtags
- Add timestamps outline (5-7 key sections)
- Include SEO-optimized keywords

Format your response as JSON:
{
  "title": "the video title",
  "description": "the video description with timestamps",
  "hashtags": ["hashtag1", "hashtag2", ...]
}`

      const ytMessage = await anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2048,
        messages: [{ role: 'user', content: youtubePrompt }],
      })

      const ytTextContent = ytMessage.content.find((block) => block.type === 'text')
      if (ytTextContent && 'text' in ytTextContent) {
        try {
          const ytData = JSON.parse(ytTextContent.text)
          content.push({
            platform: 'youtube',
            title: ytData.title,
            description: ytData.description,
            hashtags: ytData.hashtags,
            content: ytData.description,
            timestamp: new Date().toISOString(),
          })
        } catch (e) {
          // Fallback if JSON parsing fails
          content.push({
            platform: 'youtube',
            title: `${topic} - Complete Guide`,
            description: ytTextContent.text,
            hashtags: ['#youtube', '#content', '#tutorial'],
            content: ytTextContent.text,
            timestamp: new Date().toISOString(),
          })
        }
      }
    }

    return NextResponse.json({ content })
  } catch (error: any) {
    console.error('Content generation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate content' },
      { status: 500 }
    )
  }
}
