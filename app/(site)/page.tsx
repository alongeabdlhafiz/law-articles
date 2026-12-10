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
    <>
      <section className="border-b-4 border-gold bg-navy text-white">
        <div className="mx-auto max-w-3xl px-6 py-12 text-center sm:py-16">
          <h1 className="text-3xl font-bold tracking-wide sm:text-4xl">
            FEMI FALANA CHAMBERS
          </h1>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-gold sm:text-base">
            Faculty of Law, Olabisi Onabanjo University
          </p>

          <div className="mx-auto my-6 h-px w-24 bg-gold" />

          <p className="text-lg font-semibold leading-relaxed">
            Welcome to the Legal Publications Platform of Femi Falana Chambers.
          </p>
          <p className="mt-4 leading-relaxed text-white/90">
            This platform provides an avenue for legal research, scholarly
            contributions and intellectual engagement with contemporary legal
            issues. It is dedicated to promoting legal scholarship, critical
            thinking and the exchange of informed perspectives on developments
            in law and society.
          </p>
          <p className="mt-4 leading-relaxed text-white/90">
            Through articles, case commentaries and legal opinions, we seek to
            encourage a strong culture of research and writing while providing
            members with an opportunity to contribute meaningfully to legal
            discourse.
          </p>

          <p className="mt-8 text-sm font-bold italic tracking-widest text-gold sm:text-base">
            FOR KNOWLEDGE ADVOCACY AND JUSTICE
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="text-3xl font-bold">Latest Articles</h2>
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
              <h3 className="text-xl font-semibold">
                <Link href={item.href} className="hover:underline">
                  {item.title}
                </Link>
              </h3>
              {item.subtitle && <p className="opacity-70">{item.subtitle}</p>}
              <p className="text-sm opacity-50">
                {item.authorName}
                {item.date ? ` · ${new Date(item.date).toLocaleDateString()}` : ''}
              </p>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}