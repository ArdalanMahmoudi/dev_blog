import { getCountPostPublished } from '@/lib/api'
import React from 'react'

async function PostCount() {
    const postsCount = await getCountPostPublished()
  return (
    <p className="text-muted-foreground">{postsCount} posts</p>
  )
}

export default PostCount