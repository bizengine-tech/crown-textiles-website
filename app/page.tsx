import { HomeContent } from '@/components/home-content'
import { products } from '@/data/products'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('products')
  const publishedEntries = entries
    .map((entry) => entry.data)
    .filter((product) => product.status === 'published')
  const productsByName = new Map(
    [...products, ...publishedEntries].map((product) => [product.name, product]),
  )
  const catalogue = Array.from(productsByName.values()).sort((a, b) => a.order - b.order)

  return <HomeContent products={catalogue} />
}
