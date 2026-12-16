import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Package,
  Phone,
  Scissors,
  Truck,
} from 'lucide-react'
import { Catalogue } from '@/components/catalogue'
import { InstagramIcon } from '@/components/instagram-icon'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { enquiryLabel, enquiryLink, siteConfig } from '@/data/site-config'
import type { Product } from '@/data/products'

const features = [
  { icon: Layers, title: 'Fabric Manufacturing', text: 'Explore cotton, khadi, linen, flex and more.' },
  { icon: Package, title: 'Bulk Orders', text: 'Connect with us to discuss your fabric requirements.' },
  { icon: Scissors, title: 'Custom Designs', text: 'Get in touch to discuss custom design enquiries.' },
  { icon: Truck, title: 'Across India', text: 'Supplying fabric to customers across India.' },
]

export function HomeContent({ products }: { products: Product[] }) {
  return (
    <>
      <SiteHeader />
      <main id="home">
        <section className="hero">
          <div className="hero-content">
            <p className="hero-kicker"><span /> THE ART OF BEAUTIFUL FABRIC</p>
            <h1>Elegance in<br /><em>Every Thread.</em></h1>
            <p>Discover timeless ethnic collections where traditional beauty meets contemporary elegance.</p>
            <div className="hero-buttons">
              <a className="button button-light" href="#collections">Explore Collections <ArrowRight size={17} /></a>
              <a
                className={siteConfig.whatsapp ? 'button whatsapp-button' : 'button button-outline'}
                href={enquiryLink()}
                target="_blank"
                rel="noreferrer"
              >
                {siteConfig.whatsapp ? <WhatsAppIcon size={18} /> : <InstagramIcon size={17} />}
                {enquiryLabel}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-art">
            <Image
              src="/images/product-05.png"
              alt="A colorful collection of textured fabrics from Crown Textiles"
              fill
              priority
              sizes="(max-width: 700px) 100vw, 50vw"
              className="hero-image"
            />
          </div>
        </section>

        <div className="brand-strip"><span>✦</span><p>Not just fabrics, we deliver trust.</p><span>✦</span></div>

        <Catalogue products={products} />

        <section className="section values-section">
          <div className="center-heading">
            <p className="eyebrow"><span>✦</span> THE CROWN EXPERIENCE <span>✦</span></p>
            <h2>Made for <em>Your Ideas</em></h2>
            <a className="text-link story-link" href="/about">GET TO KNOW OUR STORY <ArrowRight size={16} /></a>
          </div>
          <div className="values-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={27} strokeWidth={1} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="instagram-section">
          <div className="insta-head">
            <div>
              <p className="eyebrow"><span>✦</span> A CLOSER LOOK</p>
              <h2>Follow the <em>Fabric Story</em></h2>
              <p>Crown Textiles manufactures and supplies quality cotton, khadi and custom fabrics for retailers, designers and bulk buyers across India.</p>
            </div>
            <a className="button button-dark" href={siteConfig.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon size={17} /> Follow Us on Instagram <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="insta-content">
            <article>
              <span>01</span>
              <h3>Quality Fabric, Thoughtfully Made</h3>
              <p>We craft and source cotton, khadi and custom fabrics with a focus on comfort, texture and lasting quality.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Made for Your Business</h3>
              <p>From retail requirements to bulk orders, our team helps designers, boutiques and businesses find the right fabric.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Trusted Across India</h3>
              <p>With reliable supply and personal service, Crown Textiles serves customers and fabric partners across India.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div>
            <p className="eyebrow"><span>✦</span> WE WOULD LOVE TO HEAR FROM YOU</p>
            <h2>Let&apos;s <em>Connect</em></h2>
            <p>Have a question about fabrics, bulk orders or custom designs? Get in touch with Crown Textiles.</p>
            <div className="contact-buttons">
              {siteConfig.whatsapp && (
                <a className="button whatsapp-button" href={enquiryLink()} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={18} /> Enquire on WhatsApp
                </a>
              )}
              <a className="button button-light" href={siteConfig.phoneHref}><Phone size={16} /> Call {siteConfig.phone}</a>
              <a className="button button-outline" href={siteConfig.instagram} target="_blank" rel="noreferrer">
                <InstagramIcon size={17} /> {siteConfig.instagramHandle}
              </a>
            </div>
            {!siteConfig.whatsapp && <p className="contact-note">For enquiries, call us or send an Instagram DM.</p>}
          </div>
        </section>
      </main>
      <SiteFooter />
      <a
        className={siteConfig.whatsapp ? 'floating-contact whatsapp-button' : 'floating-contact'}
        href={enquiryLink()}
        target="_blank"
        rel="noreferrer"
        aria-label={enquiryLabel}
      >
        {siteConfig.whatsapp ? <WhatsAppIcon size={22} /> : <InstagramIcon size={22} />}
      </a>
    </>
  )
}
