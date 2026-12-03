import type { ArcItem } from "@/components/ui/arc-gallery";
import type { PhantomGalleryItem } from "@/components/ui/cue-phantom-infinite-gallery";

export interface GalleryPhoto {
  src: string;
  caption: string;
  aspect: "aspect-square" | "aspect-[4/3]" | "aspect-[3/4]";
}

export interface GalleryChapter {
  id: string;
  num: string;
  title: string;
  period: string;
  summary: string;
  photos: GalleryPhoto[];
}

export const GALLERY_CHAPTERS: GalleryChapter[] = [
  {
    id: "kasabisa-pitch",
    num: "01",
    title: "Kasabisa Pitch",
    period: "Accra",
    summary:
      "Presenting Khijani and our classroom critical thinking model at the Kasabisa Pitch.",
    photos: [
      {
        src: "/images/Kasabisa Pitch/cover.jpeg",
        caption: "Opening frame from the Kasabisa Pitch",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/1.jpeg",
        caption: "Presenting Khijani to judges and guests",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/2.jpeg",
        caption: "Walking through classroom conundrum flow",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/3.jpeg",
        caption: "Sharing pilot observations from Accra schools",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/4.jpeg",
        caption: "Audience engagement during the pitch",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/5.jpeg",
        caption: "Pitch Q&A with panel",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/6.jpeg",
        caption: "Discussing the six-dimension Khijani Index",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/7.jpeg",
        caption: "On stage at Kasabisa Pitch",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/8.jpeg",
        caption: "Demonstrating student class codes",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/9.jpeg",
        caption: "Panel feedback and discussion",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/10.jpeg",
        caption: "Room view during the session",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/11.jpeg",
        caption: "Pitch presentation moment",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/13.jpeg",
        caption: "Portrait from the Kasabisa Pitch",
        aspect: "aspect-[3/4]",
      },
      {
        src: "/images/Kasabisa Pitch/15.jpeg",
        caption: "Conversations after the pitch",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/16.jpeg",
        caption: "Connecting with educators and founders",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/17.jpeg",
        caption: "Team moment at the venue",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/19.jpeg",
        caption: "Reflections following the event",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Kasabisa Pitch/20.jpeg",
        caption: "Closing frame from Kasabisa Pitch",
        aspect: "aspect-[4/3]",
      },
    ],
  },
  {
    id: "hult-prize",
    num: "02",
    title: "Hult Prize Ghana 2026",
    period: "Nationals",
    summary:
      "Presenting Khijani on the national stage after two completed Accra school pilots.",
    photos: [
      {
        src: "/images/Hult prize/3.jpg",
        caption: "The team on the national showcase stage",
        aspect: "aspect-[4/3]",
      },
      {
        src: "/images/Hult prize/1.jpg",
        caption: "On stage at Hult Prize Ghana Nationals",
        aspect: "aspect-[3/4]",
      },
      {
        src: "/images/Hult prize/2.jpg",
        caption: "Delivering the national pitch",
        aspect: "aspect-[3/4]",
      },
      {
        src: "/images/Hult prize/4.jpg",
        caption: "After the national round",
        aspect: "aspect-[4/3]",
      },
    ],
  },
  {
    id: "first-pilot",
    num: "03",
    title: "First Pilot",
    period: "Accra",
    summary:
      "The first live classroom debate, vote, and written student reflections in Accra.",
    photos: [
      {
        src: "/images/Pilot 1/3.jpg",
        caption: "Stakeholder debate in the classroom",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 1/2.jpg",
        caption: "Students reading the opening dilemma",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 1/4.jpg",
        caption: "Vote phase — hands raised during class discussion",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 1/5.jpg",
        caption: "Facilitators and students after the first session",
        aspect: "aspect-square",
      },
    ],
  },
  {
    id: "second-pilot",
    num: "04",
    title: "Second Pilot",
    period: "Accra",
    summary:
      "A second school cohort joining via KH- codes with Wonder Heights International School.",
    photos: [
      {
        src: "/images/Pilot 2/1.jpg",
        caption: "Classroom session running in a single period",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 2/2.jpg",
        caption: "Teachers reviewing class-wide reasoning patterns",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 2/3.jpg",
        caption: "Students completing written reflections",
        aspect: "aspect-square",
      },
    ],
  },
];

export const ARC_GALLERY_ITEMS: ArcItem[] = [
  {
    image: "/images/Kasabisa Pitch/cover.jpeg",
    title: "Kasabisa Pitch",
    caption: "Presenting Khijani and our classroom critical thinking model at the Kasabisa Pitch.",
    href: "/gallery#kasabisa-pitch",
  },
  {
    image: "/images/Hult prize/3.jpg",
    title: "Hult Prize Ghana 2026",
    caption: "Presenting classroom-tested critical thinking on the national stage.",
    href: "/gallery#hult-prize",
  },
  {
    image: "/images/Pilot 1/3.jpg",
    title: "First Pilot",
    caption: "The first classroom debate, live vote, and written student reflections in Accra.",
    href: "/gallery#first-pilot",
  },
  {
    image: "/images/Pilot 2/1.jpg",
    title: "Second Pilot",
    caption: "A second school cohort in Accra joining via KH- codes and tracking Index growth.",
    href: "/gallery#second-pilot",
  },
];

export const PHANTOM_GALLERY_ITEMS: PhantomGalleryItem[] =
  GALLERY_CHAPTERS.flatMap((chapter) =>
    chapter.photos.map((photo) => ({
      src: photo.src,
      title: chapter.title,
      subtitle: chapter.period,
      desc: photo.caption,
      chapterId: chapter.id,
    }))
  );
