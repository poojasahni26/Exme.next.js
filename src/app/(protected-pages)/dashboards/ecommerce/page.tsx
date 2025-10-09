// src/app/(protected-pages)/dashboards/ecommerce/page.tsx

import Overview from './_components/Overview'
import CustomerDemographic from './_components/CustomerDemographic'
import RecentOrder from './_components/RecentOrder'
import SalesTarget from './_components/SalesTarget'
import TopProduct from './_components/TopProduct'
import RevenueByChannel from './_components/RevenueByChannel'
//import type {  CustomerDemographicItem } from '@/mock/data/dashboardData'
import { eCommerceData } from '@/mock/data/dashboardData'


export default function Page() {
  const data = eCommerceData

  return (
    <div className="flex flex-col gap-4 max-w-full overflow-x-hidden">
      <div className="flex flex-col xl:flex-row gap-4">
        {/* Left Section */}
        <div className="flex flex-col gap-4 flex-1 xl:col-span-3">
          <Overview data={data.statisticData} />
        <CustomerDemographic
          data={data.customerDemographic.map((item) => ({
    ...item,
       coordinates: item.coordinates as [number, number],
               }))}
/>      
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-4 2xl:min-w-[360px]">
          <SalesTarget data={data.salesTarget} />
          <TopProduct data={data.topProduct} />
          <RevenueByChannel data={data.revenueByChannel} />
        </div>
      </div>

      {/* Bottom Section */}
      <RecentOrder data={data.recentOrders} />
    </div>
  )
}
