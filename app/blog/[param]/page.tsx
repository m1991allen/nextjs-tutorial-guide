import React from 'react'

export default async function page({ params }: { params: Promise<{ param: string }> }) {
      const { param } = await params;
      return (
            <div>
                  <h1>文章ID:{param}</h1>
            </div>
      )
}
