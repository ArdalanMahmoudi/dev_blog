import MainContent from '@/components/layout/MainContent'
import React from 'react'
import CategoryCard from './_components/CategoryCard'
import { getCategories } from '@/lib/api/admin'


async function CategoriesPage() {
  const categories = await getCategories()
  return (
    <main>
      <MainContent>
        <div className="flex flex-col mb-6">
          <h1 className="text-3xl text-primary font-heading">Categories</h1>
          <p className='font-mono text-muted-foreground'>Browse posts by topic.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(c => (
            <CategoryCard key={c.id} category={c}/>
          ))}
        </div>
      </MainContent>
    </main>
  )
}

export default CategoriesPage