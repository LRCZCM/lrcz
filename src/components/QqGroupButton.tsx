import { buttonVariants } from '@heroui/react'
import { Users } from 'lucide-react'
import { site } from '@/app/site'

export function QqGroupButton() {
  return (
    <a
      href={site.qqGroupUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ size: 'lg', variant: 'tertiary' })}
    >
      <Users className="size-4" />
      QQ 群 {site.qqGroup}
    </a>
  )
}
