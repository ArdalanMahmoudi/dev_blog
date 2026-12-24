import React from 'react'
import TaxonomySelect from './TaxonomySelect'
import { getCategories, getTags } from '@/lib/api/public'

async function TaxonomyFilter({params, type}:{params:Promise<{slug:string}>, type:"tag" | "category"}) {
  const {slug} = await params
  const data = type === 'category' ? await getCategories() : await getTags()
    return <TaxonomySelect data={{item:data, type}} currentSlug={slug}/>
}

export default TaxonomyFilter