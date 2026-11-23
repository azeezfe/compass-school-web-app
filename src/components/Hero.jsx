import { SUBJECTS } from '../data'
import Icon3D from './Icon3D'
import LeadForm from './LeadForm'
import VideoBox from './VideoBox'

export default function Hero() {
  return (
    <section className="relative pb-[clamp(56px,8vw,96px)] pt-[clamp(28px,5vw,64px)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_10%,rgba(255,106,61,.12),transparent_70%)]" />
      <div className="wrap grid grid-cols-1 items-start gap-x-[clamp(28px,5vw,64px)] [grid-template-areas:'text''media''form'] md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] md:[grid-template-areas:'text_media''form_media']">
        <div className="[grid-area:text]">
          <span className="label">Prezident maktabiga tayyorlov</span>
          <h1 className="text-[clamp(38px,5.6vw,64px)] font-bold leading-[1.05]">
            Farzandingizni <em className="em">Prezident maktabiga</em> ishonch bilan tayyorlaymiz
          </h1>
          <p className="mt-4 text-[17px] text-mute">8 oy · haftada 3 kun · offlayn, Toshkent</p>
          <div className="mb-7 mt-5 flex flex-wrap gap-2.5">
            {SUBJECTS.map((s) => (
              <span key={s.title} data-tilt className="flex items-center gap-2 rounded-full border border-line bg-bg2 py-1 pl-1 pr-4 text-[15px] font-semibold">
                <Icon3D name={s.icon} size={34} /> {s.title}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-7 [grid-area:media] md:mb-0">
          <VideoBox
            name="promo" poster="poster.jpg" label="Compass School promo videosi"
            className="mx-auto aspect-[9/16] w-[min(100%,calc(80vh*9/16))] max-w-[420px] rounded-3xl md:max-w-none"
          />
        </div>

        <div className="[grid-area:form] md:max-w-[540px]">
          <LeadForm id="form-top" />
        </div>
      </div>
    </section>
  )
}
