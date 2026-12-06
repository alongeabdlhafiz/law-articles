import type {Metadata} from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Meet Your Executive',
  description:
    'Meet the Head of Chambers of Femi Falana Chambers, Faculty of Law, Olabisi Onabanjo University.',
}

type Member = {
  photo: string
  name: string
  position: string
  level?: string
}

const members: Member[] = [
  {
    photo: '/hussaini.webp',
    name: 'Hussaini Muhammed',
    position: 'Deputy Head of Chamber',
    level: '400 Level',
  },
  {
    photo: '/Aliya.webp',
    name: 'Aliya Akinsanya Fadeke',
    position: 'General Secretary',
    level: '300 Level',
  },
  {
    photo: '/eyitayo.webp',
    name: 'Eyitayo Akinwande',
    position: 'Head of Research',
    level: '500 Level',
  },
  {
    photo: '/Alagbe.webp',
    name: 'Alagbe Daniel Marvelous',
    position: 'Head of Publications and Publicity',
    level: '300 Level',
  },
  {
    photo: '/funke.webp',
    name: 'Shobowale Funke Kanyinsola',
    position: 'Director of Client Interview and Counselling Activities',
    level: '400 Level',
  },
  {
    photo: '/Happiness.webp',
    name: 'Happiness Adegbite',
    position: 'Director of Litigation and Mock Trial Activities',
    level: '400 Level',
  },
  {
    photo: '/tutuola.webp',
    name: 'Tutuola Adedamola Marvel',
    position: 'Director of Advocacy and Moot Court Activities',
    level: '400 Level',
  },
  {
    photo: '/victoria.webp',
    name: 'Temiloluwa Victoria Oladejo',
    position: 'Director of Training and Capacity Development',
    level: '400 Level',
  },
]

export default function ExecutivePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <h1 className="text-2xl font-bold sm:text-3xl">Meet Your Executives</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-[18rem_1fr] md:items-start">
        <div className="mx-auto w-full max-w-xs md:mx-0">
          <Image
            src="/head-of-chambers.webp"
            alt="Mufutau Rahmon Oluwaseun, Head of Chambers"
            width={480}
            height={600}
            priority
            className="h-auto w-full rounded-lg border-4 border-gold object-cover"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold">Mufutau Rahmon Oluwaseun</h2>
          <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-gold">
            Head of Chambers
          </p>
          <p className="mt-5 leading-relaxed">
            Mufutau Rahmon Oluwaseun is a 500-level student of the Faculty of
            Law, Olabisi Onabanjo University.
          </p>
          <p className="mt-4 leading-relaxed">
            In recognition of his outstanding academic performance and
            acknowledged excellence, he currently serves as the Head of Chambers
            of Femi Falana Chambers.
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <div key={member.photo}>
            <Image
              src={member.photo}
              alt={`${member.name}, ${member.position}`}
              width={480}
              height={600}
              className="aspect-[4/5] h-auto w-full rounded-lg border-4 border-gold object-cover"
            />
            <h2 className="mt-4 text-lg font-bold">{member.name}</h2>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-gold">
              {member.position}
            </p>
            {member.level && (
              <p className="mt-1 text-sm opacity-70">{member.level}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}