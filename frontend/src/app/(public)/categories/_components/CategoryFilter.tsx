import React from 'react'
import CategorySelect from './CategorySelect'
import { getCategories } from '@/lib/api/admin'

async function CategoryFilter({params}) {
  const {slug} = await params
  const categories = await getCategories()
    return <CategorySelect categories={categories} currentSlug={slug}/>
}

export default CategoryFilter