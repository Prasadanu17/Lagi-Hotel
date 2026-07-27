import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../../data/content'
import 'swiper/css'
import 'swiper/css/pagination'

export default function TestimonialSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      slidesPerView={1}
      spaceBetween={40}
      loop
      autoplay={{ delay: 5500, disableOnInteraction: false }}
      pagination={{ clickable: true, el: '.testimonial-pagination' }}
      className="w-full"
    >
      {TESTIMONIALS.map((t) => (
        <SwiperSlide key={t.name}>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 text-center">
            <Quote className="text-champagne" size={32} />
            <p className="font-serif-lux text-2xl italic leading-relaxed text-ivory/90 sm:text-3xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex flex-col gap-1">
              <span className="text-sm uppercase tracking-[0.2em] text-champagne">{t.name}</span>
              <span className="text-xs text-ivory/50">{t.origin}</span>
            </div>
          </div>
        </SwiperSlide>
      ))}
      <div className="testimonial-pagination mt-10 flex justify-center gap-2" />
    </Swiper>
  )
}
