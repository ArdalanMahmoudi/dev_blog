import React from 'react'
import AdminBreadcrumb from './admin-breadcrumb'

function AdminTopbar() {
  return (
    <div className="w-full h-16 flex items-center justify-between p-3 shadow">
        <div className="flex w-full justify-between items-center">
            <AdminBreadcrumb/>
        </div>
        <p className='text-sm text-primary text-nowrap flex-1'>Welcome back! Here's your blog overview.</p>
    </div>
  )
}

export default AdminTopbar