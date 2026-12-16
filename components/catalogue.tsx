'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { InstagramIcon } from '@/components/instagram-icon'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import type { Product } from '@/data/products'
import { enquiryLink, siteConfig } from '@/data/site-config'

const collectionImages = [
  '/images/P1.png',
  '/images/P2.png',
  '/images/P3.png',
  '/images/P4.png',
  '/images/P5.png',
  '/images/P6.png',
]

function ProductSlider({ product }: { product: Product }) {
  const images = [product.image, ...(product.slides ?? [])]
  const [activeIndex, setActiveIndex] = useState(0)

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + images.length) % images.length)
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % images.length)
  }

  return (
    <div className="product-image product-slider">
      <Image
        src={images[activeIndex]}
        alt={product.name}
        fill
        sizes="(max-width: 700px) 50vw, 25vw"
      />
      {images.length > 1 && (
        <>
          <button type="button" className="slider-button slider-button-prev" onClick={showPrevious} aria-label="Previous product image">
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="slider-button slider-button-next" onClick={showNext} aria-label="Next product image">
            <ChevronRight size={18} />
          </button>
          <div className="slider-dots" aria-label="Product image slides">
            {images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={index === activeIndex ? 'slider-dot active' : 'slider-dot'}
                onClick={() => setActiveIndex(index)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={index === activeIndex}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function Catalogue({ products }: { products: Product[] }) {
  const reducedMotion = useReducedMotion()
  const categories = Array.from(new Set(products.map((product) => product.category))).map((name, index) => ({
    name,
    image: collectionImages[index] ?? products.find((product) => product.category === name)!.image,
  }))
  function selectCategory(category: string) {
    const product = products.find((item) => item.category === category)
    if (product) {
      document.getElementById(`product-${product.order}`)?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })
    }
  }
  return <>
    <section id="collections" className="section collections-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span>✦</span> THE CROWN EDIT</p>
          <h2>Explore Our <em>Collections</em></h2>
        </div>
        <p>Thoughtfully selected fabrics, textures and colours. Choose a collection to explore its fabric and enquire directly with our team.</p>
      </div>
      <div className="category-grid">{categories.map((category) => <button className="category-card" key={category.name} onClick={() => selectCategory(category.name)} aria-label={`Explore ${category.name}`}>
        <div className="category-image"><Image src={category.image} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" /></div><div className="category-title"><div><span>Explore the range</span><h3>{category.name}</h3></div><span className="category-arrow"><ArrowUpRight size={19}/></span></div>
      </button>)}</div>
    </section>
    <section className="section signature-section" id="signature">
      <div className="center-heading"><p className="eyebrow"><span>✦</span> THOUGHTFULLY CURATED <span>✦</span></p><h2>Discover Our <em>Fabric Range</em></h2><p>Choose any fabric to ask us directly about shades, availability and pricing.</p></div>
      <div className="filter-row" aria-label="Fabric catalogue">
        <button
          type="button"
          className="active"
          aria-pressed="true"
          onClick={() => document.getElementById('signature')?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' })}
        >
          All
        </button>
      </div>
      <p className="sample-note centered">Explore our fabric photographs and enquire for available shades and details.</p>
      <div className="product-grid">{products.map((product, i) => <motion.article id={`product-${product.order}`} key={product.name} initial={reducedMotion ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08, duration: .5 }} className="product-card">
        <ProductSlider product={product} />
        <div className="product-content">
          <span className="product-category">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <details>
            <summary>View details <ArrowRight size={15}/></summary>
            {product.collection ? (
              <>
                <p><strong>Collection:</strong> {product.collection}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Product Type:</strong> {product.productType}</p>
                <p><strong>Selling Type:</strong> {product.sellingType}</p>
              </>
            ) : (
              <p>Please contact Crown Textiles for current shades, widths, pricing and availability.</p>
            )}
          </details>
          <a
            className={siteConfig.whatsapp ? 'product-whatsapp-button whatsapp-button' : 'product-whatsapp-button'}
            href={enquiryLink(product.name)}
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.whatsapp ? <WhatsAppIcon size={17} /> : <InstagramIcon size={16} />}
            <span className="product-button-label">
              {siteConfig.whatsapp ? 'Enquire on WhatsApp' : 'DM on Instagram'}
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </motion.article>)}</div>
    </section>
  </>
}
