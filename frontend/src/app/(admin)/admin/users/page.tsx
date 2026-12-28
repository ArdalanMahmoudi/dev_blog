import UsersTable from '@/components/admin/users-table';
import { PaginationDemo } from '@/components/common/Pagination';
import { Button } from '@/components/ui/button';
import { getUsersAdmin } from '@/lib/api/admin';
import { parsedInputsPagination } from '@/lib/utils';
import { Link, PlusIcon } from 'lucide-react';
import React from 'react'

async function UsersPage({searchParams}) {
 const {page, limit} = await searchParams
 const {pageNumber, pageLimit} = await parsedInputsPagination(page, limit)
 const users = await getUsersAdmin(pageNumber, pageLimit);
   if (!users.success) {
     return (
       <div className="flex flex-col items-center gap-3 py-12">
         <h2 className="text-lg font-semibold">Failed to retrieve users</h2>
 
         <p className="text-sm text-muted-foreground">
           An issue occurred while retrieving information. Please try again.
         </p>
       </div>
     );
   }

   
   const total = Math.ceil(users.total/ pageLimit)
   return (
     <div className="space-y-6 py-5 md:py-6">
       <div className="flex items-center justify-between">
         <div>
           <h2 className="text-2xl font-semibold tracking-tight">Users</h2>
 
           <p className="mt-1 text-sm text-muted-foreground">
             Your latest blog users.
           </p>
         </div>
 
         <div className="flex items-center gap-3">
           <Button render={<Link href="/admin/categories/new" />}>
             <PlusIcon className="size-4" />
             New Category
           </Button>
           
         </div>
       </div>
       {/* users-table */}
       <UsersTable users={users.data} />
       <PaginationDemo page={pageNumber} totalPage={total}/>
     </div>
   );
}

export default UsersPage