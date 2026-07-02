import { Package, ShoppingCart, Users, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex justify-between items-center">
        <h1 className="font-serif text-3xl uppercase tracking-widest text-foreground">Dashboard</h1>
        <div className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 font-sans text-xs uppercase tracking-widest">
          Admin Role Active
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '$124,500', icon: DollarSign },
          { label: 'Total Orders', value: '842', icon: ShoppingCart },
          { label: 'Active Products', value: '1,204', icon: Package },
          { label: 'Registered Users', value: '3,492', icon: Users },
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-surface border border-border/50 flex flex-col gap-4">
            <div className="flex justify-between items-center text-foreground/60">
              <span className="font-sans text-xs uppercase tracking-widest">{stat.label}</span>
              <stat.icon size={16} />
            </div>
            <span className="font-serif text-3xl">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="flex flex-col gap-4">
        <h2 className="font-serif text-xl uppercase tracking-widest text-foreground border-b border-border/50 pb-4">
          Recent Orders
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border/50 bg-surface">
                <th className="p-4 font-sans text-xs uppercase tracking-widest text-foreground/60 font-normal">Order ID</th>
                <th className="p-4 font-sans text-xs uppercase tracking-widest text-foreground/60 font-normal">Customer</th>
                <th className="p-4 font-sans text-xs uppercase tracking-widest text-foreground/60 font-normal">Date</th>
                <th className="p-4 font-sans text-xs uppercase tracking-widest text-foreground/60 font-normal">Total</th>
                <th className="p-4 font-sans text-xs uppercase tracking-widest text-foreground/60 font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: '#ORD-0092', customer: 'Emma Watson', date: 'Oct 24, 2026', total: '$1,250.00', status: 'Processing' },
                { id: '#ORD-0091', customer: 'Michael B.', date: 'Oct 24, 2026', total: '$840.00', status: 'Shipped' },
                { id: '#ORD-0090', customer: 'Sarah Connor', date: 'Oct 23, 2026', total: '$2,100.00', status: 'Delivered' },
              ].map((order, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-surface/50 transition-colors">
                  <td className="p-4 font-sans text-sm">{order.id}</td>
                  <td className="p-4 font-sans text-sm">{order.customer}</td>
                  <td className="p-4 font-sans text-sm text-foreground/60">{order.date}</td>
                  <td className="p-4 font-serif">{order.total}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-background border border-border/50 font-sans text-[10px] uppercase tracking-widest text-foreground/70">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
