import Image from 'next/image'
import Link from 'next/link'
import type {SanityImageSource} from '@sanity/image-url'
import {client} from '@/sanity/lib/client'
import {urlFor} from '@/sanity/lib/image'
import {getPublishedArticles} from '@/lib/published'
export const revalidate = 60

type ArticleCard = {
  _id: string
  title: string
  slug: string
  subtitle: string
  publishedAt: string | null
  authorName: string | null
  coverImage: (SanityImageSource & {alt?: string}) | null
}

type FeedItem = {
  key: string
  href: string
  title: string
  subtitle: string | null
  date: string | null
  authorName: string | null
  coverImage: (SanityImageSource & {alt?: string}) | null
}

const ARTICLES_QUERY = `*[_type == "article" && status == "published"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  subtitle,
  publishedAt,
  "authorName": author->name,
  coverImage
}`

export default async function Home() {
  const articles = await client.fetch<ArticleCard[]>(ARTICLES_QUERY)

  let community: Awaited<ReturnType<typeof getPublishedArticles>> = []
  try {
    community = await getPublishedArticles()
  } catch {
    community = []
  }

  const items: FeedItem[] = [
    ...articles.map((a) => ({
      key: a._id,
      href: `/articles/${a.slug}`,
      title: a.title,
      subtitle: a.subtitle,
      date: a.publishedAt,
      authorName: a.authorName,
      coverImage: a.coverImage,
    })),
    ...community.map((c) => ({
      key: `community-${c.id}`,
      href: `/community/${c.id}`,
      title: c.title,
      subtitle: c.summary,
      date: c.reviewed_at,
      authorName: c.authorName,
      coverImage: null,
    })),
  ].sort(
    (a, b) =>
      (b.date ? new Date(b.date).getTime() : 0) -
      (a.date ? new Date(a.date).getTime() : 0)
  )

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">Latest Articles</h1>
      <ul className="mt-8 space-y-10">
        {items.map((item) => (
          <li key={item.key}>
            {item.coverImage && (
              <Link href={item.href}>
                <Image
                  src={urlFor(item.coverImage).width(800).height(450).url()}
                  alt={item.coverImage.alt ?? item.title}
                  width={800}
                  height={450}
                  className="mb-4 aspect-video w-full rounded-lg object-cover"
                />
              </Link>
            )}
            <h2 className="text-xl font-semibold">
              <Link href={item.href} className="hover:underline">
                {item.title}
              </Link>
            </h2>
            {item.subtitle && <p className="opacity-70">{item.subtitle}</p>}
            <p className="text-sm opacity-50">
              {item.authorName}
              {item.date ? ` · ${new Date(item.date).toLocaleDateString()}` : ''}
            </p>
          </li>
        ))}
      </ul>
    </main>
  )
}