'use client'
import CoverSlide from './CoverSlide'
import QuoteSlide from './QuoteSlide'
import CoupleSlide from './CoupleSlide'
import EventSlide from './EventSlide'
import GallerySlide from './GallerySlide'
import RsvpSlide from './RsvpSlide'

export default function ElegantGoldTemplate({ slidesConfig }: { slidesConfig: any }) {
  const slides = [
    <CoverSlide key="cover" data={slidesConfig} />,
    <QuoteSlide key="quote" data={slidesConfig} />,
    <CoupleSlide key="couple" data={slidesConfig} />,
    <EventSlide key="event" data={slidesConfig} />,
    <GallerySlide key="gallery" data={slidesConfig} />,
    <RsvpSlide key="rsvp" data={slidesConfig} />,
  ]

  return (
    <div className="snap-y snap-mandatory overflow-y-scroll h-screen">
      {slides.map((slide, i) => (
        <div key={i} className="snap-start">{slide}</div>
      ))}
    </div>
  )
}