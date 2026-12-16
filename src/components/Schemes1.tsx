// "use client"
// import { motion, AnimatePresence } from "framer-motion";
// import {
//     ArrowRight,
//     Crown,
//     Gem,
//     Sparkles,
//     ShieldCheck,
//     Plus,
//     Check,
//     Loader2,
//     CreditCard,
//     AlertCircle,
//     XCircle,
// } from "lucide-react";

// import {
//     Card,
//     CardContent,
// } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";
// import { useState } from "react";
// import Link from "next/link";
// import { Checkbox } from "@/components/ui/checkbox";
// import { useAuth } from "@/providers/AuthProvider";
// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle,
//     DialogDescription,
// } from "@/components/ui/dialog";

// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// // @ts-ignore
// import confetti from "canvas-confetti";
// import { useRazorpay, type RazorpayPaymentResponse } from "@/services/useRazorpay";
// import {
//     createSchemeOrder,
//     verifySchemePayment,
//     type RazorpayOrderRequest,
// } from "@/services/razorpayService";

// const collections = [
//     {
//         id: "simple",
//         title: "Simple Savings",
//         subtitle: "Start Small, Save Smart",
//         icon: Sparkles,
//         color:
//             "from-emerald-50 to-teal-100",
//
//         amount:
//             "₹1,000 - ₹3,000",
//
//         description:
//             "Perfect for budget-friendly gold savings with easy monthly plans.",
//
//         schemes: [
//             {
//                 amount: "₹1,000",
//                 amountNum: 1000,
//                 name: "Swarna Bachat Scheme",
//                 features: [
//                     "Save ₹1,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },
//             {
//                 amount: "₹2,000",
//                 amountNum: 2000,
//                 name: "Swarna Nidhi Scheme",
//                 features: [
//                     "Save ₹2,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },
//             {
//                 amount: "₹3,000",
//                 amountNum: 3000,
//                 name: "Swarna Sparsh Scheme",
//                 features: [
//                     "Save ₹3,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },
//         ],
//     },
//     {
//         id: "classic",
//         title: "Classic Collection",
//         subtitle: "Start Your Golden Journey",
//         icon: ShieldCheck,
//         color:
//             "from-amber-50 to-yellow-100",

//         amount:
//             "₹5,000 - ₹20,000",

//         description:
//             "Perfect for first-time jewellery savings with flexible monthly plans.",

//         schemes: [
//             {
//                 amount: "₹5,000",
//                 amountNum: 5000,
//                 name: "Easy Gold Scheme",
//                 features: [
//                     "Save ₹5,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },
//             {
//                 amount: "₹10,000",
//                 amountNum: 10000,
//                 name: "Swarna Wings Scheme",
//                 features: [
//                     "Save ₹10,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"

//                 ]
//             },
//             {
//                 amount: "₹15,000",
//                 amountNum: 15000,
//                 name: "Swarna Sanchay Scheme",
//                 features: [
//                     "Save ₹15,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },
//             {
//                 amount: "₹20,000",
//                 amountNum: 20000,
//                 name: "Swarna Labh Scheme",
//                 features: [
//                     "Save ₹20,000 for 15 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },
//         ],
//     },

//     {
//         id: "royal",
//         featured: true,

//         title: "Premium Collection",

//         subtitle:
//             "Our Most Popular Plans",

//         icon: Crown,

//         color:
//             "from-[var(--brand-maroon)] to-[#7d3f4c]",

//         amount:
//             "₹25,000 - ₹50,000",

//         description:
//             "Designed for families, weddings and premium jewellery purchases.",

//         schemes: [

//             {
//                 amount: "₹25,000",
//                 amountNum: 25000,
//                 name: "Swarna Saheli Scheme",
//                 features: [
//                     "Save ₹25,000 for 12 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },

//             {
//                 amount: "₹30,000",
//                 amountNum: 30000,
//                 name: "Swarna Bhavishya Scheme",
//                 features: [
//                     "Save ₹30,000 for 12 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },

//             {
//                 amount: "₹35,000",
//                 amountNum: 35000,
//                 name: "Swarna Laxmi Scheme",
//                 features: [
//                     "Save ₹35,000 for 12 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },

//             {
//                 amount: "₹40,000",
//                 amountNum: 40000,
//                 name: "Swarna Kalash Scheme",
//                 features: [
//                     "Save ₹40,000 for 12 months",
//                     "Monthly installments",
//                     "No Wastage",
//                     "No Making charges"
//                 ]
//             },

//             {
//                 amount: "₹45,000",
//                 amountNum: 45000,
//                 name: "Dhanalaxmi Scheme",
//                 features: [
//                     "Save ₹45,000 for 12 months",
//                     "Monthly installments",
//                     "No Making charges",
//                     "10% Discount On Diamond Cost",
//                     "5% Discount on Wastage Charges",
//                     "1% Discount on GST"
//                 ]
//             },

//             {
//                 amount: "₹50,000",
//                 amountNum: 50000,
//                 name: "Maha Swarna Samriddhi",
//                 features: [
//                     "Save ₹50,000 for 12 months",
//                     "Monthly installments",
//                     "No Making charges",
//                     "10% Discount On Diamond Cost",
//                     "5% Discount on Wastage Charges",
//                     "1% Discount on GST"
//                 ]
//             },

//         ],
//     },

//     {
//         id: "signature",

//         title: "Elite Collection",

//         subtitle:
//             "Exclusive Investment",

//         icon: Gem,

//         color:
//             "from-gray-900 to-black",

//         amount:
//             "₹1,00,000",

//         description:
//             "An exclusive collection crafted for premium jewellery investments.",

//         schemes: [
//             {
//                 amount: "₹1,00,000",
//                 amountNum: 100000,
//                 name: "Kanak Swarna Samriddhi",
//                 features: [
//                     "Save ₹1,00,000 for 12 months",
//                     "Monthly installments",
//                     "No Making charges",
//                     "10% Discount On Diamond Cost",
//                     "5% Discount on Wastage Charges",
//                     "1% Discount on GST"
//                 ]
//             }
//         ]
//     }

// ];

// // ─── Payment states ───────────────────────────────────────────────────────────
// type PaymentState =
//     | "idle"
//     | "creating_order"   // calling backend to create Razorpay order
//     | "awaiting_payment" // Razorpay modal is open
//     | "verifying"        // calling backend to verify HMAC signature
//     | "success"
//     | "failed";

// export default function SavingsCollections1() {
//     const { requireAuth, user } = useAuth();
//     const { openPaymentModal } = useRazorpay();

//     const [selectedCollection, setSelectedCollection] = useState<any>(collections[0]);
//     const [selectedScheme, setSelectedScheme] = useState<any>();

//     // ─── Enrollment form ─────────────────────────────────────────────────────
//     const [isEnrollOpen, setIsEnrollOpen] = useState(false);
//     // ─── Enrollment form ─────────────────────────────────────────────────────
//     const [enrollForm, setEnrollForm] = useState({
//         nomineeName: "",
//         nomineeRelationship: "",
//         nomineeDob: "",
//         schemeName: "",
//         amount: "",
//         amountNum: 0,
//         startDate: "",
//     });

//     // ─── Payment state ────────────────────────────────────────────────────────
//     const [paymentState, setPaymentState] = useState<PaymentState>("idle");
//     const [paymentError, setPaymentError] = useState<string>("");
//     const [enrollmentId, setEnrollmentId] = useState<string>("");
//     const [agreeToTerms, setAgreeToTerms] = useState<boolean>(true);

//     // ─── Handlers ─────────────────────────────────────────────────────────────

//     const handleOpenEnroll = (scheme: any) => {
//         requireAuth(() => {
//             setEnrollForm({
//                 nomineeName: "",
//                 nomineeRelationship: "",
//                 nomineeDob: "",
//                 schemeName: scheme.name,
//                 amount: scheme.amount,
//                 amountNum: scheme.amountNum,
//                 startDate: new Date(Date.now() + 86400000 * 7).toISOString().substring(0, 10),
//             });
//             setPaymentState("idle");
//             setPaymentError("");
//             setAgreeToTerms(true);
//             setIsEnrollOpen(true);
//         }, `Sign in to enroll in ${scheme.name}`);
//     };

//     const handleModalClose = () => {
//         // Prevent closing while payment is in progress
//         if (paymentState === "creating_order" || paymentState === "verifying") return;
//         setIsEnrollOpen(false);
//         setPaymentState("idle");
//     };

//     /**
//      * Main payment flow:
//      * 1. Create order on backend
//      * 2. Open Razorpay modal
//      * 3. On success → verify HMAC signature with backend
//      */
//     const handlePayNow = async (e: React.FormEvent) => {
//         e.preventDefault();

//         if (!enrollForm.nomineeName || !enrollForm.nomineeRelationship || !enrollForm.nomineeDob || !agreeToTerms) return;

//         setPaymentState("creating_order");
//         setPaymentError("");

//         try {
//             const orderPayload: RazorpayOrderRequest = {
//                 scheme_name: enrollForm.schemeName,
//                 amount_inr: enrollForm.amountNum,
//                 customer_name: user?.name ?? "Customer",
//                 customer_email: user?.email ?? "",
//                 customer_phone: user?.phone ?? "",
//                 preferred_start_date: enrollForm.startDate,
//             };

//             // Step 1: Create Razorpay order via backend
//             const orderData = await createSchemeOrder(orderPayload);

//             setPaymentState("awaiting_payment");
//             setIsEnrollOpen(false); // Hide the scheme modal so Razorpay modal is front and center

//             // Step 2: Open Razorpay checkout
//             console.log('orderd data is', orderData)
//             openPaymentModal(
//                 orderData,
//                 // ── onSuccess ──────────────────────────────────────────────
//                 async (response: RazorpayPaymentResponse) => {
//                     setPaymentState("verifying");
//                     setIsEnrollOpen(true); // Re-open modal with verifying loading state active

//                     try {
//                         const verification = await verifySchemePayment({
//                             razorpay_order_id: response.razorpay_order_id,
//                             razorpay_payment_id: response.razorpay_payment_id,
//                             razorpay_signature: response.razorpay_signature,
//                         });

//                         if (verification.success) {
//                             console.log('verification success', verification);
//                             setPaymentState("success");
//                             const resData = (verification as any).data;
//                             setEnrollmentId(verification.enrollment_id || resData?.order?.id || resData?.payment?.id || response.razorpay_payment_id);

//                             // Fire confetti on success
//                             confetti({
//                                 particleCount: 150,
//                                 spread: 80,
//                                 origin: { y: 0.6 },
//                                 colors: ["#68182E", "#efcb4d", "#f9db72", "#ffffff"],
//                             });
//                         } else {
//                             console.log('verification failed', verification);
//                             setPaymentState("failed");
//                             setPaymentError(
//                                 verification.message ?? "Payment verification failed. Please contact support."
//                             );
//                         }
//                     } catch {
//                         setPaymentState("failed");
//                         setPaymentError("Payment verification failed. Please contact our support team.");
//                     }
//                 },
//                 // ── onDismiss ──────────────────────────────────────────────
//                 () => {
//                     // User closed Razorpay modal without paying
//                     setIsEnrollOpen(true); // Re-open scheme modal so user can retry or edit form
//                     setPaymentState("idle");
//                 }
//             );
//         } catch (err: any) {
//             setPaymentState("failed");
//             setPaymentError(
//                 err?.response?.data?.message ??
//                 "Could not initiate payment. Please try again."
//             );
//         }
//     };

//     const isSubmitDisabled =
//         paymentState === "creating_order" || !agreeToTerms;

//     return (
//         <div className="bg-white pt-10 pb-20">
//             <motion.div
//                 initial={{
//                     opacity: 0,
//                     y: 40
//                 }}
//                 whileInView={{
//                     opacity: 1,
//                     y: 0
//                 }}
//                 transition={{
//                     duration: .8
//                 }}
//                 viewport={{
//                     once: true
//                 }}
//                 className="text-center max-w-3xl mx-auto mb-6"
//             >
//                 <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold-1)]/30 bg-[var(--brand-gold-1)]/10 px-5 py-2 text-sm text-primary mb-5">
//                     <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)]" />
//                     Gold Savings Collections
//                 </div>

//                 <h2 className="text-5xl font-bold text-primary">
//                     Every Dream Begins with
//                     <span className="text-[var(--brand-gold-1)]">
//                         {" "}One Monthly Saving....
//                     </span>
//                 </h2>

//                 <p className="mt-6 text-muted-foreground text-lg leading-8 font-light">
//                     Choose a savings plan crafted around your aspirations, from your first gold purchase to your dream bridal collection.
//                 </p>
//             </motion.div>

//             {/* Main two-column grid layout */}
//             <div className="grid grid-cols-1 grid-cols-[400px_1fr] gap-8 m-2 mx-auto px-6 bg-white max-w-7xl">
//                 {/* Left side selector */}
//                 <motion.div
//                     initial={{
//                         opacity: 0,
//                         y: 40
//                     }}
//                     whileInView={{
//                         opacity: 1,
//                         y: 0
//                     }}
//                     transition={{
//                         duration: .8
//                     }}
//                     viewport={{
//                         once: true
//                     }}
//                     className="text-center mb-6 space-y-4"
//                 >
//                     {collections.map((item: any, index) => {
//                         const Icon = item.icon;
//                         const isSelected = selectedCollection.id === item.id;
//                         return (
//                             <motion.div
//                                 whileHover={{ scale: 1.01 }}
//                                 whileTap={{ scale: 0.99 }}
//                                 className={`p-6 border rounded-2xl cursor-pointer transition-all duration-300 relative text-left ${isSelected
//                                     ? "border-[var(--brand-gold-1)] bg-[var(--brand-gold-1)]/40 ring-1 ring-[var(--brand-gold-1)]"
//                                     : "border-[var(--brand-gold-1)]/20 bg-[var(--brand-ivory)]/70 hover:border-[var(--brand-gold-1)]/50"
//                                     }`}
//                                 key={index}
//                                 onClick={() => setSelectedCollection(item)}
//                             >
//                                 <div className="flex justify-between items-start">
//                                     <div>
//                                         <h4 className="text-2xl font-semibold text-[var(--brand-maroon)]">{item.title}</h4>
//                                         <p className="text-gray-600 font-medium text-sm mt-1">{item.subtitle}</p>
//                                     </div>
//                                     <div className="p-2 bg-[var(--brand-maroon)]/5 rounded-xl text-[var(--brand-maroon)]">
//                                         <Icon className="w-5 h-5" />
//                                     </div>
//                                 </div>
//                                 <div className="mt-4 pt-4 border-t border-dashed border-[var(--brand-maroon)]/10 flex justify-between items-center">
//                                     <span className="text-xs text-gray-500">Savings Range</span>
//                                     <span className="text-lg font-bold text-[var(--brand-maroon)]">{item.amount}</span>
//                                 </div>
//                             </motion.div>
//                         );
//                     })}
//                 </motion.div>

//                 {/* Right side details panel */}
//                 <motion.div
//                     initial={{
//                         opacity: 0,
//                         scale: .95,
//                     }}
//                     whileInView={{
//                         opacity: 1,
//                         scale: 1,
//                     }}
//                     transition={{
//                         duration: .6
//                     }}
//                     viewport={{
//                         once: true
//                     }}
//                     className="col-span-1 border border-[var(--brand-gold-1)]/30 rounded-2xl p-6 bg-[var(--brand-ivory)]/5 h-[520px] overflow-y-auto"
//                 >
//                     <div className="flex flex-col h-full justify-between">
//                         <div className="p-2">
//                             <div className="border-b border-[var(--brand-maroon)]/10 pb-4">
//                                 <h2 className="text-3xl font-bold text-[var(--brand-maroon)]">
//                                     {selectedCollection.title}
//                                 </h2>
//                                 <p className="mt-1 text-gray-600 text-sm font-light">
//                                     {selectedCollection.subtitle} &bull; {selectedCollection.amount}
//                                 </p>
//                             </div>

//                             <div className="mt-6 space-y-4">
//                                 {selectedCollection.schemes.map((scheme: any) => (
//                                     <div
//                                         key={scheme.name}
//                                         className="border border-[var(--brand-maroon)]/10 rounded-xl p-4 bg-white hover:border-[var(--brand-gold-1)]/50 transition-colors"
//                                     >
//                                         <div className="flex justify-between items-center">
//                                             <h4
//                                                 className="font-semibold flex items-center gap-2 cursor-pointer text-gray-800"
//                                                 onClick={() => setSelectedScheme(
//                                                     selectedScheme?.name === scheme.name ? null : scheme
//                                                 )}
//                                             >
//                                                 <Plus
//                                                     className={`h-4 w-4 text-[var(--brand-gold-1)] transition-transform duration-300 ${selectedScheme?.name === scheme.name ? "rotate-45" : ""
//                                                         }`}
//                                                 />
//                                                 {scheme.name}
//                                             </h4>

//                                             <button
//                                                 onClick={() => handleOpenEnroll(scheme)}
//                                                 className="cursor-pointer text-[var(--brand-maroon)] font-bold bg-[var(--brand-gold-1)]/30 hover:bg-[var(--brand-gold-1)]/50 px-3 py-1 rounded-md text-xs transition-colors"
//                                             >
//                                                 {scheme.amount}
//                                             </button>
//                                         </div>

//                                         <AnimatePresence>
//                                             {selectedScheme?.name === scheme.name && (
//                                                 <motion.div
//                                                     initial={{ height: 0, opacity: 0 }}
//                                                     animate={{ height: "auto", opacity: 1 }}
//                                                     exit={{ height: 0, opacity: 0 }}
//                                                     transition={{ duration: 0.2 }}
//                                                     className="overflow-hidden"
//                                                 >
//                                                     <div className="mt-3 pt-3 border-t border-dashed border-gray-200 space-y-2">
//                                                         {selectedScheme.features?.map((i: any, index: any) => (
//                                                             <h6 key={index} className="text-xs text-gray-600 flex items-center gap-1.5 font-light">
//                                                                 <span className="text-[var(--brand-gold-1)]">&bull;</span> {i}
//                                                             </h6>
//                                                         ))}

//                                                         <div className="pt-3">
//                                                             <Button
//                                                                 onClick={() => handleOpenEnroll(scheme)}
//                                                                 className="w-full bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 rounded-full cursor-pointer py-2 text-xs"
//                                                             >
//                                                                 Enroll in {scheme.name}
//                                                             </Button>
//                                                         </div>
//                                                     </div>
//                                                 </motion.div>
//                                             )}
//                                         </AnimatePresence>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </motion.div>
//             </div>

//             {/* ─── Enrollment + Payment Modal Dialog ─────────────────────────────── */}
//             <Dialog open={isEnrollOpen} onOpenChange={handleModalClose}>
//                 <DialogContent className="rounded-2xl border border-[var(--brand-gold-1)]/30 max-w-md w-full bg-white p-0 max-h-[100vh] shadow-xl">

//                     {/* Header */}
//                     <div className="bg-[var(--brand-maroon)] text-white p-5 relative">
//                         <DialogHeader>
//                             <DialogTitle className="text-xl font-medium text-white flex items-center gap-2">
//                                 <Sparkles className="w-5 h-5 text-[var(--brand-gold-1)]" />
//                                 Enroll in Savings Scheme
//                             </DialogTitle>
//                             <DialogDescription className="text-white/75 text-xs font-light mt-1">
//                                 Complete the form and pay your first installment to start saving.
//                             </DialogDescription>
//                         </DialogHeader>
//                     </div>

//                     {/* ── SUCCESS ──────────────────────────────────────────────────── */}
//                     {paymentState === "success" ? (
//                         <div className="p-6 text-center space-y-5">
//                             <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-600 border border-green-200">
//                                 <Check className="w-8 h-8 stroke-[3px]" />
//                             </div>

//                             <div>
//                                 <h3 className="text-xl font-semibold text-[var(--brand-maroon)]">
//                                     Payment Successful!
//                                 </h3>
//                                 <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto font-light">
//                                     Welcome, <span className="font-semibold text-gray-700">{user?.name || "Customer"}</span>! Your enrollment in <span className="font-semibold text-gray-700">{enrollForm.schemeName}</span> ({enrollForm.amount}/mo) is confirmed.
//                                 </p>
//                             </div>

//                             <div className="bg-[var(--brand-maroon)]/5 rounded-xl p-4 text-left text-xs space-y-2 max-w-sm mx-auto">
//                                 <div className="flex justify-between">
//                                     <span className="text-gray-500">Plan Status</span>
//                                     <span className="font-medium text-green-600">Active</span>
//                                 </div>
//                                 <div className="flex justify-between">
//                                     <span className="text-gray-500">Nominee</span>
//                                     <span className="font-medium text-gray-800">{enrollForm.nomineeName} ({enrollForm.nomineeRelationship})</span>
//                                 </div>
//                                 <div className="flex justify-between">
//                                     <span className="text-gray-500">First Installment</span>
//                                     <span className="font-semibold text-[var(--brand-maroon)]">{enrollForm.amount}</span>
//                                 </div>
//                                 {enrollmentId && (
//                                     <div className="flex justify-between">
//                                         <span className="text-gray-500">Enrollment ID</span>
//                                         <span className="font-medium text-gray-700 font-mono text-[10px]">{enrollmentId}</span>
//                                     </div>
//                                 )}
//                                 <div className="flex justify-between">
//                                     <span className="text-gray-500">Start Date</span>
//                                     <span className="font-medium text-gray-800">
//                                         {new Date(enrollForm.startDate).toLocaleDateString("en-IN", {
//                                             day: "numeric",
//                                             month: "short",
//                                             year: "numeric"
//                                         })}
//                                     </span>
//                                 </div>
//                             </div>

//                             <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-normal">
//                                 Enrollment details registered for nominee {enrollForm.nomineeName}. Our team will contact you to set up your recurring payment mandate.
//                             </p>

//                             <Button
//                                 onClick={() => setIsEnrollOpen(false)}
//                                 className="w-full rounded-full bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white cursor-pointer"
//                             >
//                                 Done
//                             </Button>
//                         </div>

//                     ) : paymentState === "failed" ? (
//                         /* ── FAILED ──────────────────────────────────────────────────── */
//                         <div className="p-6 text-center space-y-5">
//                             <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto border border-red-200">
//                                 <XCircle className="w-8 h-8 text-red-500" />
//                             </div>

//                             <div>
//                                 <h3 className="text-xl font-semibold text-red-600">
//                                     Payment Failed
//                                 </h3>
//                                 <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto font-light">
//                                     {paymentError || "Something went wrong. Please try again or contact support."}
//                                 </p>
//                             </div>

//                             <div className="flex gap-3">
//                                 <Button
//                                     variant="outline"
//                                     onClick={() => setIsEnrollOpen(false)}
//                                     className="flex-1 rounded-full border-gray-200 text-gray-500 cursor-pointer"
//                                 >
//                                     Close
//                                 </Button>
//                                 <Button
//                                     onClick={() => setPaymentState("idle")}
//                                     className="flex-1 rounded-full bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 cursor-pointer"
//                                 >
//                                     Try Again
//                                 </Button>
//                             </div>
//                         </div>

//                     ) : paymentState === "verifying" ? (
//                         /* ── VERIFYING ────────────────────────────────────────────────── */
//                         <div className="p-10 text-center space-y-4">
//                             <div className="w-16 h-16 bg-[var(--brand-maroon)]/10 rounded-full flex items-center justify-center mx-auto text-[var(--brand-maroon)]">
//                                 <Loader2 className="w-8 h-8 animate-spin" />
//                             </div>
//                             <div>
//                                 <h3 className="text-lg font-semibold text-[var(--brand-maroon)]">
//                                     Verifying Payment...
//                                 </h3>
//                                 <p className="text-xs text-gray-500 mt-1 font-light">
//                                     Please hold on while we confirm your transaction signature with Razorpay.
//                                 </p>
//                             </div>
//                         </div>

//                     ) : (
//                         /* ── FORM (idle / creating_order / awaiting_payment) ── */
//                         <form onSubmit={handlePayNow} className="p-5 space-y-4">

//                             {/* Scheme summary banner */}
//                             <div className="bg-[var(--brand-maroon)]/5 border border-[var(--brand-maroon)]/10 rounded-xl p-3 text-xs flex justify-between items-center">
//                                 <div>
//                                     <span className="text-[10px] text-gray-500 block">Selected Scheme</span>
//                                     <span className="font-semibold text-[var(--brand-maroon)]">{enrollForm.schemeName}</span>
//                                 </div>
//                                 <div className="text-right">
//                                     <span className="text-[10px] text-gray-500 block">Monthly Savings</span>
//                                     <span className="font-bold text-[var(--brand-maroon)]">{enrollForm.amount}</span>
//                                 </div>
//                             </div>

//                             {/* Date of Birth */}


//                             {/* Nominee Name */}
//                             <div className="space-y-1">
//                                 <Label htmlFor="enroll-nominee-name" className="text-xs font-medium text-gray-700">
//                                     Nominee Full Name
//                                 </Label>
//                                 <Input
//                                     id="enroll-nominee-name"
//                                     type="text"
//                                     required
//                                     placeholder="Enter nominee's full name"
//                                     value={enrollForm.nomineeName}
//                                     onChange={(e) => setEnrollForm({ ...enrollForm, nomineeName: e.target.value })}
//                                     className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
//                                     disabled={isSubmitDisabled}
//                                 />
//                             </div>

//                             {/* Nominee Relationship */}
//                             <div className="space-y-1">
//                                 <Label htmlFor="enroll-nominee-rel" className="text-xs font-medium text-gray-700">
//                                     Relationship with Nominee
//                                 </Label>
//                                 <Input
//                                     id="enroll-nominee-rel"
//                                     type="text"
//                                     required
//                                     placeholder="e.g. Spouse, Father, Mother, Child"
//                                     value={enrollForm.nomineeRelationship}
//                                     onChange={(e) => setEnrollForm({ ...enrollForm, nomineeRelationship: e.target.value })}
//                                     className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
//                                     disabled={isSubmitDisabled}
//                                 />
//                             </div>

//                             {/* Nominee Date of Birth */}
//                             <div className="space-y-1">
//                                 <Label htmlFor="enroll-nominee-dob" className="text-xs font-medium text-gray-700">
//                                     Nominee Date of Birth
//                                 </Label>
//                                 <Input
//                                     id="enroll-nominee-dob"
//                                     type="date"
//                                     required
//                                     value={enrollForm.nomineeDob}
//                                     onChange={(e) => setEnrollForm({ ...enrollForm, nomineeDob: e.target.value })}
//                                     className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
//                                     disabled={isSubmitDisabled}
//                                 />
//                             </div>

//                             {/* Start Date */}
//                             <div className="space-y-1">
//                                 <Label htmlFor="enroll-start-date" className="text-xs font-medium text-gray-700">
//                                     Preferred Start Date
//                                 </Label>
//                                 <Input
//                                     id="enroll-start-date"
//                                     type="date"
//                                     required
//                                     value={enrollForm.startDate}
//                                     onChange={(e) => setEnrollForm({ ...enrollForm, startDate: e.target.value })}
//                                     className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
//                                     disabled={isSubmitDisabled}
//                                 />
//                             </div>

//                             {/* Terms & Conditions Checkbox */}
//                             <div className="flex items-center gap-2 pt-1 pb-1">
//                                 <Checkbox
//                                     id="enroll-terms"
//                                     checked={agreeToTerms}
//                                     onCheckedChange={(checked) => setAgreeToTerms(!!checked)}
//                                     className="data-[state=checked]:bg-[var(--brand-maroon)] data-[state=checked]:border-[var(--brand-maroon)] focus-visible:ring-[var(--brand-maroon)] cursor-pointer"
//                                 />
//                                 <Label
//                                     htmlFor="enroll-terms"
//                                     className="text-xs text-gray-600 font-normal cursor-pointer select-none"
//                                 >
//                                     I agree to the{" "}
//                                     <Link
//                                         href="/terms"
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="text-[var(--brand-maroon)] font-semibold underline hover:text-[var(--brand-maroon)]/80 transition-colors"
//                                         onClick={(e) => e.stopPropagation()}
//                                     >
//                                         Terms & Conditions
//                                     </Link>
//                                 </Label>
//                             </div>

//                             {/* Secure payment notice */}
//                             <div className="flex items-center gap-2 text-[10px] text-gray-400 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
//                                 <CreditCard className="w-3.5 h-3.5 shrink-0 text-gray-400" />
//                                 Payments are secured by Razorpay with 256-bit TLS encryption. Your card details are never stored on our servers.
//                             </div>

//                             {/* Status states */}
//                             <AnimatePresence>
//                                 {paymentState === "creating_order" && (
//                                     <motion.div
//                                         initial={{ opacity: 0, y: 4 }}
//                                         animate={{ opacity: 1, y: 0 }}
//                                         exit={{ opacity: 0 }}
//                                         className="flex items-center gap-2 text-xs text-[var(--brand-maroon)] bg-[var(--brand-maroon)]/5 rounded-lg px-3 py-2.5"
//                                     >
//                                         <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
//                                         Creating your order securely…
//                                     </motion.div>
//                                 )}

//                                 <motion.div
//                                     initial={{ opacity: 0, y: 4 }}
//                                     animate={{ opacity: 1, y: 0 }}
//                                     exit={{ opacity: 0 }}
//                                     className="flex items-center gap-2 text-xs text-green-700 bg-green-50 rounded-lg px-3 py-2.5"
//                                 >
//                                     <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
//                                     Verifying your payment with our server…
//                                 </motion.div>

//                             </AnimatePresence>

//                             {/* Action buttons */}
//                             <div className="flex gap-3 pt-1">
//                                 <Button
//                                     type="button"
//                                     variant="outline"
//                                     onClick={handleModalClose}
//                                     disabled={isSubmitDisabled}
//                                     className="flex-1 rounded-full border-gray-200 text-gray-500 cursor-pointer"
//                                 >
//                                     Cancel
//                                 </Button>
//                                 <Button
//                                     type="submit"
//                                     disabled={isSubmitDisabled}
//                                     className="flex-1 rounded-full bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
//                                 >
//                                     {isSubmitDisabled ? (
//                                         <>
//                                             <Loader2 className="w-3.5 h-3.5 animate-spin" />
//                                             Processing…
//                                         </>
//                                     ) : (
//                                         <>
//                                             <CreditCard className="w-3.5 h-3.5" />
//                                             Pay {enrollForm.amount}
//                                         </>
//                                     )}
//                                 </Button>
//                             </div>


//                         </form>
//                     )}
//                 </DialogContent>
//             </Dialog>
//         </div>
//     );
// }

"use client"
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    Crown,
    Gem,
    Sparkles,
    ShieldCheck,
    Plus,
    Check,
    Loader2,
    CreditCard,
    AlertCircle,
    XCircle,
    TrendingUp,
    Wallet,
    Coins,
    Phone,
    Mail,
    MapPin,
    Clock,
} from "lucide-react";
import WhatsAppIcon from "./Whatsapp";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/providers/AuthProvider";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// @ts-ignore
import confetti from "canvas-confetti";
import { useRazorpay, type RazorpayPaymentResponse } from "@/services/useRazorpay";
import {
    createSchemeOrder,
    verifySchemePayment,
    type RazorpayOrderRequest,
} from "@/services/razorpayService";

const collections = [
    {
        id: "simple",
        title: "Simple Savings",
        subtitle: "Start Small, Save Smart",
        icon: Sparkles,
        color:
            "from-emerald-50 to-teal-100",

        amount:
            "₹1,000 - ₹3,000",

        description:
            "Perfect for budget-friendly gold savings with easy monthly plans.",

        schemes: [
            {
                amount: "₹1,000",
                amountNum: 1000,
                name: "Swarna Bachat Scheme",
                features: [
                    "Save ₹1,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },
            {
                amount: "₹2,000",
                amountNum: 2000,
                name: "Swarna Nidhi Scheme",
                features: [
                    "Save ₹2,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },
            {
                amount: "₹3,000",
                amountNum: 3000,
                name: "Swarna Sparsh Scheme",
                features: [
                    "Save ₹3,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },
        ],
    },
    {
        id: "classic",
        title: "Classic Collection",
        subtitle: "Start Your Golden Journey",
        icon: ShieldCheck,
        color:
            "from-amber-50 to-yellow-100",

        amount:
            "₹5,000 - ₹20,000",

        description:
            "Perfect for first-time jewellery savings with flexible monthly plans.",

        schemes: [
            {
                amount: "₹5,000",
                amountNum: 5000,
                name: "Easy Gold Scheme",
                features: [
                    "Save ₹5,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },
            {
                amount: "₹10,000",
                amountNum: 10000,
                name: "Swarna Wings Scheme",
                features: [
                    "Save ₹10,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"

                ]
            },
            {
                amount: "₹15,000",
                amountNum: 15000,
                name: "Swarna Sanchay Scheme",
                features: [
                    "Save ₹15,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },
            {
                amount: "₹20,000",
                amountNum: 20000,
                name: "Swarna Labh Scheme",
                features: [
                    "Save ₹20,000 for 15 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },
        ],
    },

    {
        id: "royal",
        featured: true,

        title: "Premium Collection",

        subtitle:
            "Our Most Popular Plans",

        icon: Crown,

        color:
            "from-[var(--brand-maroon)] to-[#7d3f4c]",

        amount:
            "₹25,000 - ₹50,000",

        description:
            "Designed for families, weddings and premium jewellery purchases.",

        schemes: [

            {
                amount: "₹25,000",
                amountNum: 25000,
                name: "Swarna Saheli Scheme",
                features: [
                    "Save ₹25,000 for 12 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },

            {
                amount: "₹30,000",
                amountNum: 30000,
                name: "Swarna Bhavishya Scheme",
                features: [
                    "Save ₹30,000 for 12 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },

            {
                amount: "₹35,000",
                amountNum: 35000,
                name: "Swarna Laxmi Scheme",
                features: [
                    "Save ₹35,000 for 12 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },

            {
                amount: "₹40,000",
                amountNum: 40000,
                name: "Swarna Kalash Scheme",
                features: [
                    "Save ₹40,000 for 12 months",
                    "Monthly installments",
                    "No Wastage",
                    "No Making charges"
                ]
            },

            {
                amount: "₹45,000",
                amountNum: 45000,
                name: "Dhanalaxmi Scheme",
                features: [
                    "Save ₹45,000 for 12 months",
                    "Monthly installments",
                    "No Making charges",
                    "10% Discount On Diamond Cost",
                    "5% Discount on Wastage Charges",
                    "1% Discount on GST"
                ]
            },

            {
                amount: "₹50,000",
                amountNum: 50000,
                name: "Maha Swarna Samriddhi",
                features: [
                    "Save ₹50,000 for 12 months",
                    "Monthly installments",
                    "No Making charges",
                    "10% Discount On Diamond Cost",
                    "5% Discount on Wastage Charges",
                    "1% Discount on GST"
                ]
            },

        ],
    },

    {
        id: "signature",

        title: "Elite Collection",

        subtitle:
            "Exclusive Investment",

        icon: Gem,

        color:
            "from-gray-900 to-black",

        amount:
            "₹1,00,000",

        description:
            "An exclusive collection crafted for premium jewellery investments.",

        schemes: [
            {
                amount: "₹1,00,000",
                amountNum: 100000,
                name: "Kanak Swarna Samriddhi",
                features: [
                    "Save ₹1,00,000 for 12 months",
                    "Monthly installments",
                    "No Making charges",
                    "10% Discount On Diamond Cost",
                    "5% Discount on Wastage Charges",
                    "1% Discount on GST"
                ]
            }
        ]
    },
    {
        id: "sovereign-wealth",
        isCustomInvestment: true,
        featured: true,
        title: "Sovereign Gold Wealth Portfolio",
        subtitle: "Dynamic Asset Accumulation • Custom Investment",
        badge: "CUSTOM INVESTMENT",
        icon: TrendingUp,
        color: "from-[#241018] via-[#3d1324] to-[#1a0710]",
        amount: "Custom Investment",
        description: "An exclusive, high-flexibility gold investment portfolio allowing you to invest any custom monthly or lump-sum amount of your choice with 100% certified 916 physical gold security, zero wastage, and zero making charges.",
        schemes: [
            {
                amount: "Flexible / Custom Amount",
                amountNum: 0,
                name: "Sovereign Gold Wealth Portfolio",
                isCustom: true,
                features: [
                    "Invest any custom amount (tailored monthly or one-time lump-sum deposits)",
                    "Live gold booking locked at certified daily bullion rates",
                    "100% BIS Hallmarked physical 916 gold backing & safety",
                    "0% Making charges & 0% Wastage on maturity redemption",
                    "Flexible installments: top-up, adjust or expand anytime",
                    "Dedicated personal wealth advisor & concierge consultation",
                    "Priority jewellery redemption across all Purnima Jeweller showrooms"
                ]
            }
        ]
    },

];

// ─── Payment states ───────────────────────────────────────────────────────────
type PaymentState =
    | "idle"
    | "creating_order"   // calling backend to create Razorpay order
    | "awaiting_payment" // Razorpay modal is open
    | "verifying"        // calling backend to verify HMAC signature
    | "success"
    | "failed";

export default function SavingsCollections1() {
    const { requireAuth, user } = useAuth();
    const { openPaymentModal } = useRazorpay();

    const [selectedCollection, setSelectedCollection] = useState<any>(collections[0]);
    const [selectedScheme, setSelectedScheme] = useState<any>();

    // ─── Enrollment form ─────────────────────────────────────────────────────
    const [isEnrollOpen, setIsEnrollOpen] = useState(false);
    // ─── Enrollment form ─────────────────────────────────────────────────────
    const [enrollForm, setEnrollForm] = useState({
        nomineeName: "",
        nomineeRelationship: "",
        nomineeDob: "",
        schemeName: "",
        amount: "",
        amountNum: 0,
        startDate: "",
    });

    // ─── Payment state ────────────────────────────────────────────────────────
    const [paymentState, setPaymentState] = useState<PaymentState>("idle");
    const [paymentError, setPaymentError] = useState<string>("");
    const [enrollmentId, setEnrollmentId] = useState<string>("");
    const [agreeToTerms, setAgreeToTerms] = useState<boolean>(true);

    // ─── Handlers ─────────────────────────────────────────────────────────────

    const handleOpenEnroll = (scheme: any) => {
        requireAuth(() => {
            setEnrollForm({
                nomineeName: "",
                nomineeRelationship: "",
                nomineeDob: "",
                schemeName: scheme.name,
                amount: scheme.amount,
                amountNum: scheme.amountNum,
                startDate: new Date(Date.now() + 86400000 * 7).toISOString().substring(0, 10),
            });
            setPaymentState("idle");
            setPaymentError("");
            setAgreeToTerms(true);
            setIsEnrollOpen(true);
        }, `Sign in to enroll in ${scheme.name}`);
    };

    const handleModalClose = () => {
        // Prevent closing while payment is in progress
        if (paymentState === "creating_order" || paymentState === "verifying") return;
        setIsEnrollOpen(false);
        setPaymentState("idle");
    };

    /**
     * Main payment flow:
     * 1. Create order on backend
     * 2. Open Razorpay modal
     * 3. On success → verify HMAC signature with backend
     */
    const handlePayNow = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!enrollForm.nomineeName || !enrollForm.nomineeRelationship || !enrollForm.nomineeDob || !agreeToTerms) return;

        setPaymentState("creating_order");
        setPaymentError("");

        try {
            const orderPayload: RazorpayOrderRequest = {
                scheme_name: enrollForm.schemeName,
                amount_inr: enrollForm.amountNum,
                customer_name: user?.name ?? "Customer",
                customer_email: user?.email ?? "",
                customer_phone: user?.phone ?? "",
                preferred_start_date: enrollForm.startDate,
            };

            // Step 1: Create Razorpay order via backend
            const orderData = await createSchemeOrder(orderPayload);

            setPaymentState("awaiting_payment");
            setIsEnrollOpen(false); // Hide the scheme modal so Razorpay modal is front and center

            // Step 2: Open Razorpay checkout
            console.log('orderd data is', orderData)
            openPaymentModal(
                orderData,
                // ── onSuccess ──────────────────────────────────────────────
                async (response: RazorpayPaymentResponse) => {
                    setPaymentState("verifying");
                    setIsEnrollOpen(true); // Re-open modal with verifying loading state active

                    try {
                        const verification = await verifySchemePayment({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        if (verification.success) {
                            console.log('verification success', verification);
                            setPaymentState("success");
                            const resData = (verification as any).data;
                            setEnrollmentId(verification.enrollment_id || resData?.order?.id || resData?.payment?.id || response.razorpay_payment_id);

                            // Fire confetti on success
                            confetti({
                                particleCount: 150,
                                spread: 80,
                                origin: { y: 0.6 },
                                colors: ["#68182E", "#efcb4d", "#f9db72", "#ffffff"],
                            });
                        } else {
                            console.log('verification failed', verification);
                            setPaymentState("failed");
                            setPaymentError(
                                verification.message ?? "Payment verification failed. Please contact support."
                            );
                        }
                    } catch {
                        setPaymentState("failed");
                        setPaymentError("Payment verification failed. Please contact our support team.");
                    }
                },
                // ── onDismiss ──────────────────────────────────────────────
                () => {
                    // User closed Razorpay modal without paying
                    setIsEnrollOpen(true); // Re-open scheme modal so user can retry or edit form
                    setPaymentState("idle");
                }
            );
        } catch (err: any) {
            setPaymentState("failed");
            setPaymentError(
                err?.response?.data?.message ??
                "Could not initiate payment. Please try again."
            );
        }
    };

    const isSubmitDisabled =
        paymentState === "creating_order" || !agreeToTerms;

    return (
        <div className="bg-white pt-8 sm:pt-10 pb-16 sm:pb-20">
            <motion.div
                initial={{
                    opacity: 0,
                    y: 40
                }}
                whileInView={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: .8
                }}
                viewport={{
                    once: true
                }}
                className="text-center max-w-3xl mx-auto mb-6 px-4"
            >
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold-1)]/30 bg-[var(--brand-gold-1)]/10 px-4 sm:px-5 py-2 text-xs sm:text-sm text-primary mb-5">
                    <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)]" />
                    Gold Savings Collections
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary">
                    Every Dream Begins with
                    <span className="text-[var(--brand-gold-1)]">
                        {" "}One Monthly Saving....
                    </span>
                </h2>

                <p className="mt-4 sm:mt-6 text-muted-foreground text-base sm:text-lg leading-7 sm:leading-8 font-light">
                    Choose a savings plan crafted around your aspirations, from your first gold purchase to your dream bridal collection.
                </p>
            </motion.div>

            {/* Main two-column grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6 lg:gap-8 m-2 mx-auto px-4 sm:px-6 bg-white max-w-7xl">
                {/* Left side selector */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: .8
                    }}
                    viewport={{
                        once: true
                    }}
                    className="text-center mb-6 space-y-4"
                >
                    {collections.map((item: any, index) => {
                        const Icon = item.icon;
                        const isSelected = selectedCollection.id === item.id;
                        const isCustom = item.isCustomInvestment;

                        if (isCustom) {
                            return (
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.99 }}
                                    className={`p-4 sm:p-6 border-2 rounded-2xl cursor-pointer transition-all duration-300 relative text-left overflow-hidden ${isSelected
                                        ? "border-amber-400 bg-gradient-to-br from-[#270e1a] via-[#3a1223] to-[#160610] text-white shadow-xl ring-2 ring-amber-400/60"
                                        : "border-amber-500/50 bg-gradient-to-br from-[#1d0b13] via-[#2a0e1c] to-[#15070e] text-white hover:border-amber-400/90 shadow-md"
                                        }`}
                                    key={index}
                                    onClick={() => setSelectedCollection(item)}
                                >
                                    {/* Shimmering top banner badge */}
                                    <div className="flex items-center justify-between gap-2 mb-2.5">
                                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-[var(--brand-maroon)] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                                            <Sparkles className="w-3 h-3 text-[var(--brand-maroon)] fill-current" />
                                            <span>Custom Wealth Investment</span>
                                        </div>
                                        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 bg-amber-400/15 px-2 py-0.5 rounded-full border border-amber-400/30">
                                            Contact to Invest
                                        </span>
                                    </div>

                                    <div className="flex justify-between items-start gap-3">
                                        <div className="min-w-0">
                                            <h4 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                                                {item.title}
                                            </h4>
                                            <p className="text-amber-100/80 font-medium text-xs sm:text-sm mt-1">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                        <div className="p-2.5 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl text-[var(--brand-maroon)] shadow-md shrink-0">
                                            <Icon className="w-5 h-5 font-bold stroke-[2.5]" />
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-3.5 border-t border-dashed border-amber-400/25 flex flex-wrap justify-between items-center gap-2">
                                        <span className="text-xs text-amber-200/70 font-medium">Investment Plan</span>
                                        <span className="text-xs sm:text-sm font-extrabold text-amber-300 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/30">
                                            Plan Details & Contact &rarr;
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        }

                        return (
                            <motion.div
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                className={`p-4 sm:p-6 border rounded-2xl cursor-pointer transition-all duration-300 relative text-left ${isSelected
                                    ? "border-[var(--brand-gold-1)] bg-[var(--brand-gold-1)]/40 ring-1 ring-[var(--brand-gold-1)]"
                                    : "border-[var(--brand-gold-1)]/20 bg-[var(--brand-ivory)]/70 hover:border-[var(--brand-gold-1)]/50"
                                    }`}
                                key={index}
                                onClick={() => setSelectedCollection(item)}
                            >
                                <div className="flex justify-between items-start gap-3">
                                    <div className="min-w-0">
                                        <h4 className="text-xl sm:text-2xl font-semibold text-[var(--brand-maroon)]">{item.title}</h4>
                                        <p className="text-gray-600 font-medium text-sm mt-1">{item.subtitle}</p>
                                    </div>
                                    <div className="p-2 bg-[var(--brand-maroon)]/5 rounded-xl text-[var(--brand-maroon)] shrink-0">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-dashed border-[var(--brand-maroon)]/10 flex flex-wrap justify-between items-center gap-2">
                                    <span className="text-xs text-gray-500">Savings Range</span>
                                    <span className="text-base sm:text-lg font-bold text-[var(--brand-maroon)]">{item.amount}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Right side details panel */}
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: .95,
                    }}
                    whileInView={{
                        opacity: 1,
                        scale: 1,
                    }}
                    transition={{
                        duration: .6
                    }}
                    viewport={{
                        once: true
                    }}
                    className="col-span-1 border border-[var(--brand-gold-1)]/30 rounded-2xl p-4 sm:p-6 bg-[var(--brand-ivory)]/5 h-[480px] sm:h-[540px] lg:h-[580px] overflow-y-auto"
                >
                    {selectedCollection.isCustomInvestment ? (
                        <div className="flex flex-col space-y-5 p-1 sm:p-2">
                            {/* Header */}
                            <div className="border-b border-[var(--brand-maroon)]/10 pb-4">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-[var(--brand-maroon)] text-xs font-bold uppercase tracking-wider mb-2.5 shadow-xs">
                                    <Sparkles className="w-3.5 h-3.5 fill-current" />
                                    Bespoke Gold Investment
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--brand-maroon)]">
                                    {selectedCollection.title}
                                </h2>
                                <p className="mt-1.5 text-gray-600 text-sm font-light leading-relaxed">
                                    {selectedCollection.description}
                                </p>
                            </div>

                            {/* Plan Key Highlights Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                <div className="bg-white border border-[var(--brand-maroon)]/10 rounded-xl p-3 text-left shadow-xs">
                                    <span className="text-[10px] uppercase font-semibold text-gray-500 block">Investment Type</span>
                                    <span className="text-xs sm:text-sm font-bold text-[var(--brand-maroon)]">
                                        Flexible / Custom
                                    </span>
                                </div>
                                <div className="bg-white border border-[var(--brand-maroon)]/10 rounded-xl p-3 text-left shadow-xs">
                                    <span className="text-[10px] uppercase font-semibold text-gray-500 block">Making Charges</span>
                                    <span className="text-xs sm:text-sm font-bold text-green-600">
                                        0% FREE
                                    </span>
                                </div>
                                <div className="bg-white border border-[var(--brand-maroon)]/10 rounded-xl p-3 text-left shadow-xs">
                                    <span className="text-[10px] uppercase font-semibold text-gray-500 block">Wastage Charges</span>
                                    <span className="text-xs sm:text-sm font-bold text-green-600">
                                        0% FREE
                                    </span>
                                </div>
                                <div className="bg-white border border-[var(--brand-maroon)]/10 rounded-xl p-3 text-left shadow-xs">
                                    <span className="text-[10px] uppercase font-semibold text-gray-500 block">Purity Assured</span>
                                    <span className="text-xs sm:text-sm font-bold text-amber-600">
                                        100% BIS 916
                                    </span>
                                </div>
                            </div>

                            {/* Plan Privileges & Details List */}
                            <div className="bg-white border border-[var(--brand-maroon)]/10 rounded-xl p-4 sm:p-5 space-y-2.5 shadow-xs">
                                <h5 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                    <ShieldCheck className="w-4 h-4 text-[var(--brand-maroon)]" />
                                    Plan Details & Investor Privileges
                                </h5>
                                <div className="space-y-2">
                                    {selectedCollection.schemes[0].features?.map((feat: string, fIdx: number) => (
                                        <div key={fIdx} className="text-xs sm:text-sm text-gray-700 flex items-start gap-2.5">
                                            <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                            <span>{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Contact Information for Investment */}
                            <div className="bg-gradient-to-br from-amber-50/70 via-white to-amber-50/40 border-2 border-[var(--brand-gold-1)]/60 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
                                <div className="border-b border-amber-200/60 pb-3">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-100 text-[var(--brand-maroon)] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                                        <TrendingUp className="w-3.5 h-3.5 text-[var(--brand-gold-1)]" />
                                        Investment Advisory & Enrollment
                                    </div>
                                    <h4 className="text-base sm:text-lg font-bold text-[var(--brand-maroon)]">
                                        Contact Information for Investment
                                    </h4>
                                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                                        Connect directly with our investment specialists to structure your customized portfolio, lock live bullion rates, or enroll.
                                    </p>
                                </div>

                                {/* Quick Contact Action Buttons */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <a
                                        href="tel:+919849760254"
                                        className="flex items-center justify-center gap-2.5 px-4 py-3 bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.01]"
                                    >
                                        <Phone className="w-4 h-4 text-[var(--brand-gold-1)]" />
                                        <span>Call: +91 9849760254</span>
                                    </a>

                                    <a
                                        href="https://wa.me/919533942594?text=Hi%20Purnima%20Jeweller%2C%20I%20am%20interested%20in%20the%20Sovereign%20Gold%20Wealth%20Portfolio%20investment%20plan."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.01]"
                                    >
                                        <WhatsAppIcon className="w-4 h-4 fill-current" />
                                        <span>Chat on WhatsApp</span>
                                    </a>
                                </div>

                                {/* Additional Contact Details */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-gray-600">
                                    <div className="flex items-start gap-2.5 bg-white/90 p-2.5 rounded-xl border border-amber-200/50">
                                        <Mail className="w-4 h-4 text-[var(--brand-maroon)] shrink-0 mt-0.5" />
                                        <div className="min-w-0">
                                            <span className="text-[10px] text-gray-400 block font-medium">Email Desk</span>
                                            <a href="mailto:contact@purnimajeweller.com" className="font-semibold text-[var(--brand-maroon)] truncate block hover:underline">
                                                contact@purnimajeweller.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2.5 bg-white/90 p-2.5 rounded-xl border border-amber-200/50">
                                        <Clock className="w-4 h-4 text-[var(--brand-maroon)] shrink-0 mt-0.5" />
                                        <div className="min-w-0">
                                            <span className="text-[10px] text-gray-400 block font-medium">Business Hours</span>
                                            <span className="font-semibold text-[var(--brand-maroon)] block">
                                                Mon - Sun: 11 AM - 10 PM
                                            </span>
                                        </div>
                                    </div>

                                    <div className="sm:col-span-2 flex items-start gap-2.5 bg-white/90 p-2.5 rounded-xl border border-amber-200/50">
                                        <MapPin className="w-4 h-4 text-[var(--brand-maroon)] shrink-0 mt-0.5" />
                                        <div className="min-w-0">
                                            <span className="text-[10px] text-gray-400 block font-medium">Showroom Location</span>
                                            <span className="font-semibold text-[var(--brand-maroon)] block">
                                                21-6-400 Ghanshi Bazar, Jhula, Near High Court, Hyderabad, Telangana
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col h-full justify-between">
                            <div className="p-1 sm:p-2">
                                <div className="border-b border-[var(--brand-maroon)]/10 pb-4">
                                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--brand-maroon)]">
                                        {selectedCollection.title}
                                    </h2>
                                    <p className="mt-1 text-gray-600 text-sm font-light">
                                        {selectedCollection.subtitle} &bull; {selectedCollection.amount}
                                    </p>
                                </div>

                                <div className="mt-6 space-y-4">
                                    {selectedCollection.schemes.map((scheme: any) => (
                                        <div
                                            key={scheme.name}
                                            className="border border-[var(--brand-maroon)]/10 rounded-xl p-4 bg-white hover:border-[var(--brand-gold-1)]/50 transition-colors"
                                        >
                                            <div className="flex flex-wrap justify-between items-center gap-2">
                                                <h4
                                                    className="font-semibold flex items-center gap-2 cursor-pointer text-gray-800 min-w-0"
                                                    onClick={() => setSelectedScheme(
                                                        selectedScheme?.name === scheme.name ? null : scheme
                                                    )}
                                                >
                                                    <Plus
                                                        className={`h-4 w-4 text-[var(--brand-gold-1)] transition-transform duration-300 shrink-0 ${selectedScheme?.name === scheme.name ? "rotate-45" : ""
                                                            }`}
                                                    />
                                                    <span className="truncate">{scheme.name}</span>
                                                </h4>

                                                <button
                                                    onClick={() => handleOpenEnroll(scheme)}
                                                    className="cursor-pointer text-[var(--brand-maroon)] font-bold bg-[var(--brand-gold-1)]/30 hover:bg-[var(--brand-gold-1)]/50 px-3 py-1 rounded-md text-xs transition-colors shrink-0"
                                                >
                                                    {scheme.amount}
                                                </button>
                                            </div>

                                            <AnimatePresence>
                                                {selectedScheme?.name === scheme.name && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="mt-3 pt-3 border-t border-dashed border-gray-200 space-y-2">
                                                            {selectedScheme.features?.map((i: any, index: any) => (
                                                                <h6 key={index} className="text-xs text-gray-600 flex items-start gap-1.5 font-light">
                                                                    <span className="text-[var(--brand-gold-1)]">&bull;</span> <span>{i}</span>
                                                                </h6>
                                                            ))}

                                                            <div className="pt-3">
                                                                <Button
                                                                    onClick={() => handleOpenEnroll(scheme)}
                                                                    className="w-full bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 rounded-full cursor-pointer py-2 text-xs"
                                                                >
                                                                    Enroll in {scheme.name}
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* ─── Enrollment + Payment Modal Dialog ─────────────────────────────── */}
            <Dialog open={isEnrollOpen} onOpenChange={handleModalClose}>
                <DialogContent className="rounded-2xl border border-[var(--brand-gold-1)]/30 max-w-md w-[92vw] sm:w-full bg-white p-0 max-h-[90vh] overflow-y-auto shadow-xl">

                    {/* Header */}
                    <div className="bg-[var(--brand-maroon)] text-white p-4 sm:p-5 relative">
                        <DialogHeader>
                            <DialogTitle className="text-lg sm:text-xl font-medium text-white flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-[var(--brand-gold-1)]" />
                                Enroll in Savings Scheme
                            </DialogTitle>
                            <DialogDescription className="text-white/75 text-xs font-light mt-1">
                                Complete the form and pay your first installment to start saving.
                            </DialogDescription>
                        </DialogHeader>
                    </div>

                    {/* ── SUCCESS ──────────────────────────────────────────────────── */}
                    {paymentState === "success" ? (
                        <div className="p-4 sm:p-6 text-center space-y-5">
                            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-600 border border-green-200">
                                <Check className="w-8 h-8 stroke-[3px]" />
                            </div>

                            <div>
                                <h3 className="text-lg sm:text-xl font-semibold text-[var(--brand-maroon)]">
                                    Payment Successful!
                                </h3>
                                <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto font-light">
                                    Welcome, <span className="font-semibold text-gray-700">{user?.name || "Customer"}</span>! Your enrollment in <span className="font-semibold text-gray-700">{enrollForm.schemeName}</span> ({enrollForm.amount}/mo) is confirmed.
                                </p>
                            </div>

                            <div className="bg-[var(--brand-maroon)]/5 rounded-xl p-4 text-left text-xs space-y-2 max-w-sm mx-auto">
                                <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                                    <span className="text-gray-500">Plan Status</span>
                                    <span className="font-medium text-green-600">Active</span>
                                </div>
                                <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                                    <span className="text-gray-500">Nominee</span>
                                    <span className="font-medium text-gray-800 text-right">{enrollForm.nomineeName} ({enrollForm.nomineeRelationship})</span>
                                </div>
                                <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                                    <span className="text-gray-500">First Installment</span>
                                    <span className="font-semibold text-[var(--brand-maroon)]">{enrollForm.amount}</span>
                                </div>
                                {enrollmentId && (
                                    <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                                        <span className="text-gray-500">Enrollment ID</span>
                                        <span className="font-medium text-gray-700 font-mono text-[10px] break-all text-right">{enrollmentId}</span>
                                    </div>
                                )}
                                <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                                    <span className="text-gray-500">Start Date</span>
                                    <span className="font-medium text-gray-800">
                                        {new Date(enrollForm.startDate).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                    </span>
                                </div>
                            </div>

                            <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-normal">
                                Enrollment details registered for nominee {enrollForm.nomineeName}. Our team will contact you to set up your recurring payment mandate.
                            </p>

                            <Button
                                onClick={() => setIsEnrollOpen(false)}
                                className="w-full rounded-full bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white cursor-pointer"
                            >
                                Done
                            </Button>
                        </div>

                    ) : paymentState === "failed" ? (
                        /* ── FAILED ──────────────────────────────────────────────────── */
                        <div className="p-4 sm:p-6 text-center space-y-5">
                            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto border border-red-200">
                                <XCircle className="w-8 h-8 text-red-500" />
                            </div>

                            <div>
                                <h3 className="text-lg sm:text-xl font-semibold text-red-600">
                                    Payment Failed
                                </h3>
                                <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto font-light">
                                    {paymentError || "Something went wrong. Please try again or contact support."}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button
                                    variant="outline"
                                    onClick={() => setIsEnrollOpen(false)}
                                    className="flex-1 rounded-full border-gray-200 text-gray-500 cursor-pointer"
                                >
                                    Close
                                </Button>
                                <Button
                                    onClick={() => setPaymentState("idle")}
                                    className="flex-1 rounded-full bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 cursor-pointer"
                                >
                                    Try Again
                                </Button>
                            </div>
                        </div>

                    ) : paymentState === "verifying" ? (
                        /* ── VERIFYING ────────────────────────────────────────────────── */
                        <div className="p-8 sm:p-10 text-center space-y-4">
                            <div className="w-16 h-16 bg-[var(--brand-maroon)]/10 rounded-full flex items-center justify-center mx-auto text-[var(--brand-maroon)]">
                                <Loader2 className="w-8 h-8 animate-spin" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-[var(--brand-maroon)]">
                                    Verifying Payment...
                                </h3>
                                <p className="text-xs text-gray-500 mt-1 font-light">
                                    Please hold on while we confirm your transaction signature with Razorpay.
                                </p>
                            </div>
                        </div>

                    ) : (
                        /* ── FORM (idle / creating_order / awaiting_payment) ── */
                        <form onSubmit={handlePayNow} className="p-4 sm:p-5 space-y-4">

                            {/* Scheme summary banner */}
                            <div className="bg-[var(--brand-maroon)]/5 border border-[var(--brand-maroon)]/10 rounded-xl p-3 text-xs flex flex-wrap justify-between items-center gap-2">
                                <div>
                                    <span className="text-[10px] text-gray-500 block">Selected Scheme</span>
                                    <span className="font-semibold text-[var(--brand-maroon)]">{enrollForm.schemeName}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] text-gray-500 block">Monthly Savings</span>
                                    <span className="font-bold text-[var(--brand-maroon)]">{enrollForm.amount}</span>
                                </div>
                            </div>

                            {/* Date of Birth */}


                            {/* Nominee Name */}
                            <div className="space-y-1">
                                <Label htmlFor="enroll-nominee-name" className="text-xs font-medium text-gray-700">
                                    Nominee Full Name
                                </Label>
                                <Input
                                    id="enroll-nominee-name"
                                    type="text"
                                    required
                                    placeholder="Enter nominee's full name"
                                    value={enrollForm.nomineeName}
                                    onChange={(e) => setEnrollForm({ ...enrollForm, nomineeName: e.target.value })}
                                    className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
                                    disabled={isSubmitDisabled}
                                />
                            </div>

                            {/* Nominee Relationship */}
                            <div className="space-y-1">
                                <Label htmlFor="enroll-nominee-rel" className="text-xs font-medium text-gray-700">
                                    Relationship with Nominee
                                </Label>
                                <Input
                                    id="enroll-nominee-rel"
                                    type="text"
                                    required
                                    placeholder="e.g. Spouse, Father, Mother, Child"
                                    value={enrollForm.nomineeRelationship}
                                    onChange={(e) => setEnrollForm({ ...enrollForm, nomineeRelationship: e.target.value })}
                                    className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
                                    disabled={isSubmitDisabled}
                                />
                            </div>

                            {/* Nominee Date of Birth */}
                            <div className="space-y-1">
                                <Label htmlFor="enroll-nominee-dob" className="text-xs font-medium text-gray-700">
                                    Nominee Date of Birth
                                </Label>
                                <Input
                                    id="enroll-nominee-dob"
                                    type="date"
                                    required
                                    value={enrollForm.nomineeDob}
                                    onChange={(e) => setEnrollForm({ ...enrollForm, nomineeDob: e.target.value })}
                                    className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
                                    disabled={isSubmitDisabled}
                                />
                            </div>

                            {/* Start Date */}
                            <div className="space-y-1">
                                <Label htmlFor="enroll-start-date" className="text-xs font-medium text-gray-700">
                                    Preferred Start Date
                                </Label>
                                <Input
                                    id="enroll-start-date"
                                    type="date"
                                    required
                                    value={enrollForm.startDate}
                                    onChange={(e) => setEnrollForm({ ...enrollForm, startDate: e.target.value })}
                                    className="border-gray-200 focus:border-[var(--brand-gold-1)] rounded-lg text-sm"
                                    disabled={isSubmitDisabled}
                                />
                            </div>

                            {/* Terms & Conditions Checkbox */}
                            <div className="flex items-center gap-2 pt-1 pb-1">
                                <Checkbox
                                    id="enroll-terms"
                                    checked={agreeToTerms}
                                    onCheckedChange={(checked) => setAgreeToTerms(!!checked)}
                                    className="data-[state=checked]:bg-[var(--brand-maroon)] data-[state=checked]:border-[var(--brand-maroon)] focus-visible:ring-[var(--brand-maroon)] cursor-pointer shrink-0"
                                />
                                <Label
                                    htmlFor="enroll-terms"
                                    className="text-xs text-gray-600 font-normal cursor-pointer select-none"
                                >
                                    I agree to the{" "}
                                    <Link
                                        href="/terms"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[var(--brand-maroon)] font-semibold underline hover:text-[var(--brand-maroon)]/80 transition-colors"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Terms & Conditions
                                    </Link>
                                </Label>
                            </div>

                            {/* Secure payment notice */}
                            <div className="flex items-center gap-2 text-[10px] text-gray-400 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                                <CreditCard className="w-3.5 h-3.5 shrink-0 text-gray-400" />
                                Payments are secured by Razorpay with 256-bit TLS encryption. Your card details are never stored on our servers.
                            </div>

                            {/* Status states */}
                            <AnimatePresence>
                                {paymentState === "creating_order" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2 text-xs text-[var(--brand-maroon)] bg-[var(--brand-maroon)]/5 rounded-lg px-3 py-2.5"
                                    >
                                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                                        Creating your order securely…
                                    </motion.div>
                                )}

                                <motion.div
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2 text-xs text-green-700 bg-green-50 rounded-lg px-3 py-2.5"
                                >
                                    <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                                    Verifying your payment with our server…
                                </motion.div>

                            </AnimatePresence>

                            {/* Action buttons */}
                            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleModalClose}
                                    disabled={isSubmitDisabled}
                                    className="flex-1 rounded-full border-gray-200 text-gray-500 cursor-pointer"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isSubmitDisabled}
                                    className="flex-1 rounded-full bg-[var(--brand-maroon)] text-white hover:bg-[var(--brand-maroon)]/90 cursor-pointer shadow-sm flex items-center justify-center gap-1.5"
                                >
                                    {isSubmitDisabled ? (
                                        <>
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                            Processing…
                                        </>
                                    ) : (
                                        <>
                                            <CreditCard className="w-3.5 h-3.5" />
                                            Pay {enrollForm.amount}
                                        </>
                                    )}
                                </Button>
                            </div>


                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}