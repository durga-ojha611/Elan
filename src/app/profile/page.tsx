"use client";

import { useAuthStore } from '@/store/useAuthStore';
import { useLogout, useDeleteAccount, useGetMyOrders } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { LogOut, Trash2, ShoppingBag, Calendar, Mail, User as UserIcon, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface OrderItem {
  productName: string;
  image?: string;
  size?: string;
  color?: string;
  qty: number;
  unitPrice: number;
}

interface Order {
  _id: string;
  createdAt: string;
  status: string;
  items: OrderItem[];
  total: number;
}

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const { mutate: deleteAccount, isPending: isDeleting } = useDeleteAccount();
  const { data: orders, isLoading: isLoadingOrders } = useGetMyOrders();
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center px-4">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="font-sans text-xs uppercase tracking-widest text-[#38140f]/60 mt-4">Checking credentials...</p>
      </div>
    );
  }

  const handleDeleteAccount = () => {
    deleteAccount();
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'processing': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'shipped': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'delivered': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'cancelled': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffff] py-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
      {/* Title Header */}
      <div className="border-b border-[#38140f]/10 pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-sans text-xs uppercase tracking-[0.4em] text-primary">Member Dashboard</span>
          <h1 className="font-serif text-4xl uppercase tracking-widest text-[#38140f] font-bold mt-2">My Profile</h1>
        </div>
        <button
          onClick={() => logout()}
          disabled={isLoggingOut}
          className="px-6 py-2.5 border border-[#38140f]/20 hover:border-primary hover:text-primary transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold flex items-center gap-2 cursor-pointer"
        >
          <LogOut size={14} />
          {isLoggingOut ? 'Signing out...' : 'Sign Out'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Column: Account Details */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <div className="bg-[#38140f]/5 border border-[#38140f]/10 p-8 rounded-xl flex flex-col gap-6">
            <h3 className="font-serif text-lg uppercase tracking-wider text-[#38140f] font-bold border-b border-[#38140f]/10 pb-3">
              Account Details
            </h3>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#38140f]/10 flex items-center justify-center text-[#38140f] shrink-0">
                  <UserIcon size={18} />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#38140f]/50">Full Name</p>
                  <p className="font-sans text-sm font-semibold text-[#38140f]">{user.fullName}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#38140f]/10 flex items-center justify-center text-[#38140f] shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#38140f]/50">Email Address</p>
                  <p className="font-sans text-sm font-semibold text-[#38140f] break-all">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#38140f]/10 flex items-center justify-center text-[#38140f] shrink-0">
                  <Shield size={18} />
                </div>
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-wider text-[#38140f]/50">Role</p>
                  <p className="font-sans text-sm font-semibold text-[#38140f] capitalize">{user.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Settings / Danger Zone */}
          <div className="border border-rose-100 p-8 rounded-xl bg-rose-50/10 flex flex-col gap-4">
            <h3 className="font-serif text-lg uppercase tracking-wider text-rose-800 font-bold border-b border-rose-100 pb-3">
              Danger Zone
            </h3>
            <p className="font-sans text-xs text-[#38140f]/60 leading-relaxed uppercase tracking-wider">
              Once you delete your account, there is no going back. All saved wishlists, cart states, and profile details will be permanently wiped.
            </p>

            <AnimatePresence mode="wait">
              {!showConfirmDelete ? (
                <motion.button
                  key="delete-btn"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowConfirmDelete(true)}
                  className="w-full py-3 border border-rose-200 text-rose-700 hover:bg-rose-50 transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Trash2 size={14} />
                  Delete Account
                </motion.button>
              ) : (
                <motion.div
                  key="confirm-box"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col gap-3 mt-2"
                >
                  <p className="font-sans text-[10px] text-rose-600 font-bold uppercase tracking-widest text-center">
                    Are you absolutely sure?
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={handleDeleteAccount}
                      disabled={isDeleting}
                      className="flex-1 py-2.5 bg-rose-600 text-white font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-rose-700 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {isDeleting ? 'Deleting...' : 'Yes, Delete'}
                    </button>
                    <button
                      onClick={() => setShowConfirmDelete(false)}
                      className="flex-1 py-2.5 border border-[#38140f]/20 text-[#38140f] font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-[#38140f]/5 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Order History */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="border border-[#38140f]/10 p-8 rounded-xl">
            <h3 className="font-serif text-xl uppercase tracking-wider text-[#38140f] font-bold border-b border-[#38140f]/10 pb-4 mb-6 flex items-center gap-2.5">
              <ShoppingBag size={20} className="text-[#38140f]" />
              Order History
            </h3>

            {isLoadingOrders ? (
              <div className="py-20 flex flex-col justify-center items-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="font-sans text-[10px] uppercase tracking-widest text-[#38140f]/50 mt-4">Loading your orders...</p>
              </div>
            ) : !orders || orders.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-sans text-sm text-[#38140f]/60 uppercase tracking-widest">You haven&apos;t placed any orders yet.</p>
                <button
                  onClick={() => router.push('/products')}
                  className="mt-6 px-8 py-3 bg-primary text-primary-foreground font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary/95 transition-colors cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {(orders as Order[]).map((order: Order) => (
                  <div key={order._id} className="border border-[#38140f]/10 rounded-xl p-6 hover:border-[#38140f]/30 transition-all duration-300">
                    {/* Order Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#38140f]/5 pb-4 mb-4">
                      <div>
                        <p className="font-sans text-[9px] uppercase tracking-wider text-[#38140f]/50">Order Reference</p>
                        <p className="font-sans text-xs font-bold text-[#38140f] break-all">{order._id}</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="font-sans text-[9px] uppercase tracking-wider text-[#38140f]/50">Placed On</p>
                          <p className="font-sans text-xs font-semibold text-[#38140f] flex items-center gap-1">
                            <Calendar size={12} className="text-[#38140f]/60" />
                            {new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                          </p>
                        </div>
                        <div>
                          <p className="font-sans text-[9px] uppercase tracking-wider text-[#38140f]/50 text-right">Status</p>
                          <span className={`inline-block px-2.5 py-0.5 text-[9px] uppercase tracking-wider font-bold rounded border ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="flex flex-col gap-4">
                      {order.items.map((item: OrderItem, index: number) => (
                        <div key={index} className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            {/* Product thumbnail */}
                            <div className="w-14 h-18 bg-[#38140f]/5 rounded-lg overflow-hidden border border-[#38140f]/10 relative shrink-0">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.productName}
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-[8px] uppercase tracking-widest text-[#38140f]/30">No Img</div>
                              )}
                            </div>
                            <div>
                              <p className="font-sans text-xs font-bold text-[#38140f] line-clamp-1">{item.productName || ' Bespoke Item'}</p>
                              <p className="font-sans text-[10px] text-[#38140f]/60 uppercase tracking-widest mt-0.5">
                                Qty: {item.qty} {item.size && `| Size: ${item.size}`} {item.color && `| Color: ${item.color}`}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-sans text-xs font-bold text-[#38140f]">
                              ${(item.unitPrice * item.qty).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Footer Total */}
                    <div className="border-t border-[#38140f]/5 mt-4 pt-4 flex items-center justify-between">
                      <p className="font-sans text-[10px] uppercase tracking-widest text-[#38140f]/60">Total Amount</p>
                      <p className="font-sans text-sm font-bold text-primary">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
