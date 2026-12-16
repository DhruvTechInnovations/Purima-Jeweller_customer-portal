"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import {
  User as UserIcon,
  Mail,
  Phone,
  ShieldCheck,
  CreditCard,
  Lock,
  LogOut,
  Calendar,
  Sparkles,
  Edit3,
  CheckCircle2,
  ChevronRight,
  Package,
  TrendingUp,
  Coins,
} from "lucide-react";
import WhatsAppIcon from "./Whatsapp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

import {
  userService,
  type UserProfile,
  type UserSchemeSubscription,
  type UserInvestment,
} from "@/services/userService";
import { Loader2, AlertCircle } from "lucide-react";
// @ts-ignore
import confetti from "canvas-confetti";
import { useRazorpay, type RazorpayPaymentResponse } from "@/services/useRazorpay";
import {
  createSchemeOrder,
  verifySchemePayment,
  type RazorpayOrderRequest,
} from "@/services/razorpayService";

export default function Profile() {
  const { user, logout } = useAuth();
  const { openPaymentModal } = useRazorpay();
  const [activeTab, setActiveTab] = useState<"profile" | "schemes" | "investments">("profile");

  // Loading & Data States
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [schemes, setSchemes] = useState<UserSchemeSubscription[]>([]);
  const [investments, setInvestments] = useState<UserInvestment[]>([]);

  // Payment States
  const [payingSchemeId, setPayingSchemeId] = useState<string | number | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<{
    type: "success" | "error";
    message: string;
    schemeId?: string | number;
  } | null>(null);

  // Form states
  const [name, setName] = useState(user?.name || user?.fullName);
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const router = useRouter();

  const handlePayScheme = async (s: UserSchemeSubscription) => {
    const pay = Number(s.monthly_amount || s.amount_inr || s.monthly_savings || 0);

    setPayingSchemeId(s.id);
    setPaymentStatus(null);

    try {
      const orderPayload: RazorpayOrderRequest = {
        scheme_name: s.scheme_name || "Gold Savings Scheme",
        amount_inr: pay,
        customer_name: userProfile?.full_name || userProfile?.name || user?.name || user?.fullName || "Valued Customer",
        customer_email: userProfile?.email || user?.email || "",
        customer_phone: userProfile?.mobile || userProfile?.phone || user?.phone || "",
        preferred_start_date: s.next_payment_date || new Date().toISOString().substring(0, 10),
      };

      // Step 1: Call backend to create Razorpay order
      const orderData = await createSchemeOrder(orderPayload);

      // Step 2: Open Razorpay checkout modal
      openPaymentModal(
        orderData,
        // onSuccess
        async (response: RazorpayPaymentResponse) => {
          try {
            // Step 3: Verify HMAC signature with backend
            const verification = await verifySchemePayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verification.success) {
              setPaymentStatus({
                type: "success",
                message: `Payment successful for ${s.scheme_name || "Gold Savings Scheme"}!`,
                schemeId: s.id,
              });

              // Fire confetti
              confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ["#68182E", "#efcb4d", "#f9db72", "#ffffff"],
              });

              // Refresh user scheme list
              const updatedSchemes = await userService.getUserSchemes().catch(() => null);
              if (updatedSchemes) {
                setSchemes(updatedSchemes);
              }
            } else {
              setPaymentStatus({
                type: "error",
                message: verification.message || "Payment verification failed. Please contact support.",
                schemeId: s.id,
              });
            }
          } catch (err: any) {
            console.error("Payment verification error:", err);
            setPaymentStatus({
              type: "error",
              message: "Payment verification failed. Please contact our support team.",
              schemeId: s.id,
            });
          } finally {
            setPayingSchemeId(null);
          }
        },
        // onDismiss
        () => {
          setPayingSchemeId(null);
        }
      );
    } catch (err: any) {
      console.error("Create Razorpay order error:", err);
      setPaymentStatus({
        type: "error",
        message: err?.response?.data?.message || "Could not initiate payment. Please try again.",
        schemeId: s.id,
      });
      setPayingSchemeId(null);
    }
  };

  // Fetch API profile, schemes & investments on mount
  useEffect(() => {
    async function fetchUserData() {
      try {
        setLoading(true);
        const [profileData, schemesData, investmentsData] = await Promise.all([
          userService.getProfile().catch(() => null),
          userService.getUserSchemes().catch(() => []),
          userService.getUserInvestments().catch(() => []),
        ]);
        console.log('profile data', profileData)

        if (profileData) {
          setUserProfile(profileData);
          setName(profileData.full_name || profileData.name || user?.name || user?.fullName || "Valued Customer");
          setEmail(profileData.email || user?.email || "");
          setPhone(profileData.mobile || profileData.phone || user?.phone || "");
        }
        if (schemesData) {
          setSchemes(schemesData);
        }
        if (investmentsData && investmentsData.length > 0) {
          setInvestments(investmentsData);
        } else if (Array.isArray((profileData as any)?.investments)) {
          setInvestments((profileData as any).investments);
        }
      } catch (err) {
        console.error("Failed to load profile data", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUserData();
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await userService.updateProfile({ name, email, phone }).catch(() => null);
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to update profile", err);
    }
  };

  // const handlePasswordChange = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (newPassword !== confirmPassword) {
  //     setPasswordMsg("New passwords do not match.");
  //     return;
  //   }
  //   setPasswordMsg("Password updated successfully!");
  //   setCurrentPassword("");
  //   setNewPassword("");
  //   setConfirmPassword("");
  //   setTimeout(() => setPasswordMsg(""), 3000);
  // };

  // User initials for avatar
  const getInitials = (fullName: string) => {
    if (!fullName) return "PJ";
    const parts = fullName.trim().split(" ");
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return fullName.slice(0, 2).toUpperCase();
  };

  if (loading) {
    return (<div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[var(--brand-maroon)]/5 flex items-center justify-center mb-4 border border-[var(--brand-maroon)]/10">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--brand-maroon)]" />
      </div>
      <h3 className="text-base font-semibold text-[var(--brand-maroon)] mb-1">
        Verifying Account Session
      </h3>
      <p className="text-xs text-gray-500 max-w-xs">
        Please wait while we securely validate your credentials…
      </p>
    </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header Profile Banner */}
        <div className="bg-gradient-to-r from-[var(--brand-maroon)] to-[#7d3f4c] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-[var(--brand-gold-1)]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
            {/* Avatar Circle */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[var(--brand-gold-1)] to-amber-200 text-[var(--brand-maroon)] font-bold text-3xl flex items-center justify-center shadow-lg border-2 border-white/20 shrink-0">
              {getInitials(name)}
            </div>

            <div className="text-center sm:text-left space-y-2 flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white/90 text-xs font-medium border border-white/15">
                <Sparkles className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                Purnima Privileges Member
              </div>
              <h1 className="text-3xl font-bold text-white tracking-tight">{name}</h1>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-xs text-white/80 font-light pt-1">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                  {email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                  {phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Verified Account
                </span>
              </div>
            </div>

            <Button
              onClick={logout}
              variant="outline"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-xl cursor-pointer flex items-center gap-2 self-center sm:self-start text-xs py-2 px-4"
            >
              <LogOut className="w-4 h-4 text-[var(--brand-gold-1)]" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Left Sidebar Tabs */}
          <div className="lg:col-span-1 space-y-2">
            <div className="bg-white rounded-2xl p-3 border border-amber-900/10 shadow-sm space-y-1">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "profile"
                  ? "bg-[var(--brand-maroon)] text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50"
                  }`}
              >
                <span className="flex items-center gap-3">
                  <UserIcon className="w-4 h-4" />
                  Personal Info
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>

              <button
                onClick={() => setActiveTab("schemes")}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "schemes"
                  ? "bg-[var(--brand-maroon)] text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50"
                  }`}
              >
                <span className="flex items-center gap-3">
                  <CreditCard className="w-4 h-4" />
                  My Schemes
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>

              <button
                onClick={() => setActiveTab("investments")}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "investments"
                  ? "bg-[var(--brand-maroon)] text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-50"
                  }`}
              >
                <span className="flex items-center gap-3">
                  <TrendingUp className="w-4 h-4" />
                  My Investments
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button>

              {/* <button
                onClick={() => setActiveTab("security")}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${activeTab === "security"
                    ? "bg-[var(--brand-maroon)] text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-50"
                  }`}
              >
                <span className="flex items-center gap-3">
                  <Lock className="w-4 h-4" />
                  Security
                </span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </button> */}
            </div>

            {/* Loyalty Quick Badge */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 text-center space-y-2">
              <Sparkles className="w-6 h-6 text-[var(--brand-gold-1)] mx-auto" />
              <h4 className="text-xs font-semibold text-[var(--brand-maroon)] uppercase tracking-wider">
                Gold Rewards Club
              </h4>
              <p className="text-xs text-gray-600 font-light">
                Earn benefits & zero wastage on gold purchase redemptions.
              </p>
            </div>
          </div>

          {/* Right Tab Content Panel */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/10 shadow-sm min-h-[450px]">

              {/* TAB 1: PERSONAL INFO */}
              {activeTab === "profile" && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                    <div>
                      <h3 className="text-xl font-bold text-[var(--brand-maroon)]">Personal Information</h3>
                      <p className="text-xs text-gray-500 font-light mt-0.5">Manage your account details and contact preferences.</p>
                    </div>
                    {/* {!isEditing && (
                      <Button
                        onClick={() => setIsEditing(true)}
                        variant="outline"
                        className="rounded-xl border-[var(--brand-maroon)]/20 text-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/5 text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit Profile
                      </Button>
                    )} */}
                  </div>

                  {saveSuccess && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Profile details updated successfully!
                    </div>
                  )}

                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="prof-name" className="text-xs font-medium text-gray-700">Full Name</Label>
                        <Input
                          id="prof-name"
                          disabled={!isEditing}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="rounded-xl border-gray-200 focus:border-[var(--brand-gold-1)] text-sm disabled:bg-gray-50 disabled:opacity-80"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="prof-phone" className="text-xs font-medium text-gray-700">Phone Number</Label>
                        <Input
                          id="prof-phone"
                          disabled={!isEditing}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="rounded-xl border-gray-200 focus:border-[var(--brand-gold-1)] text-sm disabled:bg-gray-50 disabled:opacity-80"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="prof-email" className="text-xs font-medium text-gray-700">Email Address</Label>
                      <Input
                        id="prof-email"
                        type="email"
                        disabled={!isEditing}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="rounded-xl border-gray-200 focus:border-[var(--brand-gold-1)] text-sm disabled:bg-gray-50 disabled:opacity-80"
                      />
                    </div>

                    {isEditing && (
                      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                          className="rounded-xl border-gray-200 text-gray-600 text-xs cursor-pointer"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          className="rounded-xl bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 text-xs cursor-pointer"
                        >
                          Save Changes
                        </Button>
                      </div>
                    )}
                  </form>

                  {/* Account Summary Stats */}
                  <div className="pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-900/10">
                      <span className="text-[10px] text-gray-500 block uppercase font-medium">Status</span>
                      <span className="text-sm font-semibold text-emerald-600 flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Active Member
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-900/10">
                      <span className="text-[10px] text-gray-500 block uppercase font-medium">Gold Rate Locked</span>
                      <span className="text-sm font-semibold text-[var(--brand-maroon)] mt-0.5 block">Standard Daily</span>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-900/10">
                      <span className="text-[10px] text-gray-500 block uppercase font-medium">KYC Verification</span>
                      <span className="text-sm font-semibold text-emerald-600 mt-0.5 block">Verified</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: MY SCHEMES */}
              {activeTab === "schemes" && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-[var(--brand-maroon)]">Enrolled Schemes</h3>
                    <p className="text-xs text-gray-500 font-light mt-0.5">View your active monthly gold savings plans and payment history.</p>
                  </div>

                  {paymentStatus && (
                    <div
                      className={`p-4 rounded-2xl text-xs flex items-center justify-between gap-3 border shadow-sm ${paymentStatus.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-red-50 border-red-200 text-red-800"
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {paymentStatus.type === "success" ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                        )}
                        <span className="font-medium">{paymentStatus.message}</span>
                      </div>
                      <button
                        onClick={() => setPaymentStatus(null)}
                        className="text-gray-400 hover:text-gray-600 font-bold text-base cursor-pointer px-1"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    {schemes.length > 0 ? (
                      schemes.map((s) => {
                        const monthlyAmount = Number(s.monthly_savings)?.toFixed(3) || s.amount_inr || 0;
                        const paid = s.paid_installments ?? s.installments_paid ?? 0;
                        const statusText = s.subscription_status || s.status || "ACTIVE";
                        const dueDate = s.next_payment_date
                          ? new Date(s.next_payment_date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                          : s.next_due_date || "Next Month";
                        const pay = Number(s.monthly_amount || s.amount_inr || s.monthly_savings || 0);

                        return (
                          <div key={s.id} className="p-5 rounded-2xl border border-[var(--brand-gold-1)]/30 bg-gradient-to-r from-amber-50/60 to-orange-50/30 space-y-4">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                              <div>
                                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-semibold text-[var(--brand-maroon)] bg-[var(--brand-gold-1)]/20 px-2.5 py-0.5 rounded-full mb-1">
                                  <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)]" /> {statusText}
                                </div>
                                <h4 className="text-lg font-bold text-[var(--brand-maroon)]">{s.scheme_name || "Gold Savings Scheme"}</h4>
                              </div>
                              <div className="text-left sm:text-right">
                                <span className="text-xs text-gray-500 block">Monthly Savings</span>
                                <span className="text-lg font-extrabold text-[var(--brand-maroon)]">{monthlyAmount.toLocaleString("en-IN")} grams</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2 border-t border-amber-900/10">
                              <div>
                                <span className="text-gray-500 block">Tenure</span>
                                <span className="font-semibold text-gray-800">{s.total_installments || 11} Months</span>
                              </div>
                              <div className="flex flex-col justify-center">
                                <span className="text-gray-500 block mb-1">Pay Now</span>
                                <Button
                                  onClick={() => handlePayScheme(s)}
                                  disabled={payingSchemeId === s.id}
                                  className="self-start bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white rounded-xl text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer font-semibold shadow-sm"
                                >
                                  {payingSchemeId === s.id ? (
                                    <>
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                      Processing...
                                    </>
                                  ) : (
                                    <>
                                      <CreditCard className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                                      Pay {pay > 0 ? `₹${pay.toLocaleString("en-IN")}` : "Now"}
                                    </>
                                  )}
                                </Button>
                              </div>
                              <div>
                                <span className="text-gray-500 block">Installments Paid</span>
                                <span className="font-semibold text-emerald-600">{paid} / {s.total_installments || 11}</span>
                              </div>
                              <div>
                                <span className="text-gray-500 block">Next Due Date</span>
                                <span className="font-semibold text-gray-800">{dueDate}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      /* Fallback Display */
                      // <div className="p-5 rounded-2xl border border-[var(--brand-gold-1)]/30 bg-gradient-to-r from-amber-50/60 to-orange-50/30 space-y-4">
                      //   <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      //     <div>
                      //       <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-semibold text-[var(--brand-maroon)] bg-[var(--brand-gold-1)]/20 px-2.5 py-0.5 rounded-full mb-1">
                      //         <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)]" /> Active Subscription
                      //       </div>
                      //       <h4 className="text-lg font-bold text-[var(--brand-maroon)]">Easy Gold Scheme</h4>
                      //     </div>
                      //     <div className="text-left sm:text-right">
                      //       <span className="text-xs text-gray-500 block">Monthly Savings</span>
                      //       <span className="text-lg font-extrabold text-[var(--brand-maroon)]">₹5,000 / mo</span>
                      //     </div>
                      //   </div>

                      //   <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2 border-t border-amber-900/10">
                      //     <div>
                      //       <span className="text-gray-500 block">Tenure</span>
                      //       <span className="font-semibold text-gray-800">12 Months</span>
                      //     </div>
                      //     <div>
                      //       <span className="text-gray-500 block">Installments Paid</span>
                      //       <span className="font-semibold text-emerald-600">1 / 12</span>
                      //     </div>
                      //     <div>
                      //       <span className="text-gray-500 block">Next Due Date</span>
                      //       <span className="font-semibold text-gray-800">Next Month</span>
                      //     </div>
                      //     <div>
                      //       <span className="text-gray-500 block">Wastage Benefit</span>
                      //       <span className="font-semibold text-amber-700">0% Making Charges</span>
                      //     </div>
                      //   </div>
                      // </div>
                      <div className="flex gap-4 items-center">

                        Start Investing in Gold Today
                        <Button onClick={() => router.push('/schemes')}>Schemes</Button>


                      </div>
                    )}

                    {/* Information alert */}
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-600 flex items-start gap-2.5">
                      <Package className="w-4 h-4 text-[var(--brand-maroon)] shrink-0 mt-0.5" />
                      <span>
                        Need assistance with scheme payments or maturing your plan? Visit your Purnima Jeweller showroom or contact customer support at <span className="font-semibold">9849760254</span>.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: MY INVESTMENTS (BULK INVESTMENTS) */}
              {activeTab === "investments" && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-[var(--brand-maroon)]">My Investments</h3>
                      <p className="text-xs text-gray-500 font-light mt-0.5">
                        Track any bulk or custom gold investments you have made with Purnima Jeweller.
                      </p>
                    </div>
                    {investments.length > 0 && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-[var(--brand-maroon)] text-xs font-semibold border border-amber-300/60 self-start sm:self-auto">
                        <Coins className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                        <span>{investments.length} {investments.length === 1 ? "Investment" : "Investments"}</span>
                      </div>
                    )}
                  </div>

                  {investments.length > 0 ? (
                    <div className="space-y-5">
                      {/* Portfolio Summary Row */}
                      {(() => {
                        const totalInvested = investments.reduce(
                          (sum, inv) => sum + Number(inv.amount_inr ?? inv.invested_amount ?? inv.amount ?? inv.investment_amount ?? 0),
                          0
                        );
                        const totalGrams = investments.reduce(
                          (sum, inv) => sum + Number(inv.gold_grams ?? inv.gold_weight ?? inv.weight_grams ?? 0),
                          0
                        );

                        return (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#241018] via-[#3d1324] to-[#1a0710] text-white border border-amber-400/40 shadow-sm">
                              <span className="text-[10px] uppercase tracking-wider text-amber-200/80 block font-medium">
                                Total Bulk Invested
                              </span>
                              <span className="text-xl font-extrabold text-amber-300 mt-1 block">
                                ₹{totalInvested.toLocaleString("en-IN")}
                              </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-900/10">
                              <span className="text-[10px] uppercase tracking-wider text-gray-500 block font-medium">
                                Total Gold Weight
                              </span>
                              <span className="text-xl font-bold text-[var(--brand-maroon)] mt-1 block">
                                {totalGrams > 0 ? `${totalGrams.toFixed(3)} g` : "At Bullion Rate"}
                              </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-900/10">
                              <span className="text-[10px] uppercase tracking-wider text-gray-500 block font-medium">
                                Portfolio Benefit
                              </span>
                              <span className="text-sm font-bold text-emerald-700 mt-1.5 flex items-center gap-1.5">
                                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                                0% Making & Wastage
                              </span>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Investment Cards */}
                      <div className="space-y-4">
                        {investments.map((inv, idx) => {
                          const title = inv.investment_name || inv.scheme_name || inv.title || "Sovereign Gold Wealth Portfolio";
                          const amount = Number(inv.amount_inr ?? inv.invested_amount ?? inv.amount ?? inv.investment_amount ?? 0);
                          const grams = Number(inv.gold_grams ?? inv.gold_weight ?? inv.weight_grams ?? 0);
                          const lockedRate = Number(inv.gold_rate_per_gram ?? inv.locked_rate ?? 0);
                          const statusText = inv.investment_status || inv.status || "ACTIVE";
                          const investmentType = inv.investment_type || inv.type || "Bulk Investment";
                          const rawDate = inv.investment_date || inv.created_at;
                          const formattedDate = rawDate
                            ? new Date(rawDate).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                            : "Recorded";
                          const formattedMaturity = inv.maturity_date
                            ? new Date(inv.maturity_date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                            : null;
                          const refCode = inv.reference_id || inv.receipt_number || `#INV-${inv.id ?? inv.payment_id ?? idx + 1}`;

                          return (
                            <div
                              key={inv.id ?? inv.payment_id ?? inv.reference_id ?? idx}
                              className="p-5 rounded-2xl border border-[var(--brand-gold-1)]/40 bg-gradient-to-r from-amber-50/60 via-white to-orange-50/30 space-y-4 shadow-xs"
                            >
                              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-[var(--brand-maroon)] bg-[var(--brand-gold-1)]/25 px-2.5 py-0.5 rounded-full">
                                      <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)]" /> {statusText}
                                    </span>
                                    <span className="inline-flex items-center text-[10px] uppercase font-semibold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300/50">
                                      {investmentType}
                                    </span>
                                  </div>
                                  <h4 className="text-lg font-bold text-[var(--brand-maroon)]">{title}</h4>
                                </div>

                                <div className="text-left sm:text-right">
                                  <span className="text-xs text-gray-500 block">Invested Amount</span>
                                  <span className="text-xl font-extrabold text-[var(--brand-maroon)]">
                                    ₹{amount.toLocaleString("en-IN")}
                                  </span>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-3 border-t border-amber-900/10">
                                <div>
                                  <span className="text-gray-500 block">Gold Weight</span>
                                  <span className="font-semibold text-gray-800">
                                    {grams > 0 ? `${grams.toFixed(3)} grams` : "916 Hallmarked"}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-gray-500 block">
                                    {lockedRate > 0 ? "Locked Rate / g" : "Investment Date"}
                                  </span>
                                  <span className="font-semibold text-gray-800 flex items-center gap-1">
                                    {lockedRate > 0 ? (
                                      `₹${lockedRate.toLocaleString("en-IN")}`
                                    ) : (
                                      <>
                                        <Calendar className="w-3.5 h-3.5 text-[var(--brand-maroon)]/70" />
                                        {formattedDate}
                                      </>
                                    )}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-gray-500 block">
                                    {lockedRate > 0 ? "Investment Date" : formattedMaturity ? "Maturity Date" : "Purity"}
                                  </span>
                                  <span className="font-semibold text-gray-800">
                                    {lockedRate > 0
                                      ? formattedDate
                                      : formattedMaturity || "22K (916 BIS)"}
                                  </span>
                                </div>

                                <div>
                                  <span className="text-gray-500 block">Reference ID</span>
                                  <span className="font-semibold text-[var(--brand-maroon)]">{refCode}</span>
                                </div>
                              </div>

                              {inv.notes && (
                                <p className="text-xs text-gray-600 bg-white/80 rounded-xl p-2.5 border border-amber-900/10">
                                  {inv.notes}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[var(--brand-gold-1)]/30 bg-gradient-to-br from-amber-50/60 via-white to-amber-50/30 p-6 sm:p-8 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#241018] to-[#3d1324] text-amber-300 flex items-center justify-center mx-auto shadow-md border border-amber-400/40">
                        <TrendingUp className="w-7 h-7" />
                      </div>
                      <div className="space-y-1.5 max-w-md mx-auto">
                        <h4 className="text-lg font-bold text-[var(--brand-maroon)]">
                          No Bulk Investments Found
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                          Any bulk or custom gold investments you make under our{" "}
                          <span className="font-semibold text-[var(--brand-maroon)]">
                            Sovereign Gold Wealth Portfolio
                          </span>{" "}
                          will appear here once recorded with our investment desk.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Button
                          onClick={() => router.push("/schemes")}
                          className="bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white rounded-xl text-xs px-5 py-2.5 cursor-pointer font-semibold shadow-sm"
                        >
                          View Investment Plan
                        </Button>
                        <a
                          href="tel:+919849760254"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--brand-maroon)]/20 bg-white hover:bg-amber-50 text-[var(--brand-maroon)] text-xs font-semibold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                          Call +91 9849760254
                        </a>
                        <a
                          href="https://wa.me/919533942594?text=Hi%20Purnima%20Jeweller%2C%20I%20would%20like%20to%20enquire%20about%20bulk%20gold%20investments."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                          WhatsApp Desk
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Information alert */}
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-600 flex items-start gap-2.5">
                    <Package className="w-4 h-4 text-[var(--brand-maroon)] shrink-0 mt-0.5" />
                    <span>
                      Questions about your bulk gold investments or redemption? Contact our investment specialist at{" "}
                      <a href="tel:+919849760254" className="font-semibold text-[var(--brand-maroon)] hover:underline">
                        +91 9849760254
                      </a>{" "}
                      or email{" "}
                      <a href="mailto:contact@purnimajeweller.com" className="font-semibold text-[var(--brand-maroon)] hover:underline">
                        contact@purnimajeweller.com
                      </a>
                      .
                    </span>
                  </div>
                </div>
              )}

              {/* TAB 3: SECURITY */}
              {/* {activeTab === "security" && (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-[var(--brand-maroon)]">Security & Credentials</h3>
                    <p className="text-xs text-gray-500 font-light mt-0.5">Update your account password and security preferences.</p>
                  </div>

                  {passwordMsg && (
                    <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                      passwordMsg.includes("successfully")
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}>
                      <CheckCircle2 className="w-4 h-4" />
                      {passwordMsg}
                    </div>
                  )}

                  <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
                    <div className="space-y-1.5">
                      <Label htmlFor="curr-pass" className="text-xs font-medium text-gray-700">Current Password</Label>
                      <Input
                        id="curr-pass"
                        type="password"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="rounded-xl border-gray-200 text-sm"
                        placeholder="••••••••"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="new-pass" className="text-xs font-medium text-gray-700">New Password</Label>
                      <Input
                        id="new-pass"
                        type="password"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="rounded-xl border-gray-200 text-sm"
                        placeholder="••••••••"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="conf-pass" className="text-xs font-medium text-gray-700">Confirm New Password</Label>
                      <Input
                        id="conf-pass"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="rounded-xl border-gray-200 text-sm"
                        placeholder="••••••••"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="rounded-xl bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 text-xs cursor-pointer pt-2"
                    >
                      Update Password
                    </Button>
                  </form>
                </div>
              )} */}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}