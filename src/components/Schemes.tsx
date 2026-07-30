// "use client"
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   Crown,
//   Gem,
//   Sparkles,
//   ShieldCheck
// } from "lucide-react";

// import {
//   Card,
//   CardContent,
// } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";
// import { useState } from "react";
// import {

//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,

// } from "@/components/ui/dialog";

// import { Badge } from "@/components/ui/badge";

// import { CheckCircle2 } from "lucide-react";

// const collections = [
//   {
//     id: "classic",
//     title: "Classic Collection",
//     subtitle: "Start Your Golden Journey",
//     icon: ShieldCheck,
//     color:
//       "from-amber-50 to-yellow-100",

//     amount:
//       "₹5,000 - ₹20,000",

//     description:
//       "Perfect for first-time jewellery savings with flexible monthly plans.",

//     schemes: [
//       {
//         amount: "₹5,000",
//         name: "Easy Gold Scheme",
//       },
//       {
//         amount: "₹10,000",
//         name: "Swarna Wings Scheme",
//       },
//       {
//         amount: "₹15,000",
//         name: "Swarna Sanchay Scheme",
//       },
//       {
//         amount: "₹20,000",
//         name: "Swarna Labh Scheme",
//       },
//     ],
//   },

//   {
//     id: "royal",
//     featured: true,

//     title: "Premium Collection",

//     subtitle:
//       "Our Most Popular Plans",

//     icon: Crown,

//     color:
//       "from-[var(--brand-maroon)] to-[#7d3f4c]",

//     amount:
//       "₹25,000 - ₹50,000",

//     description:
//       "Designed for families, weddings and premium jewellery purchases.",

//     schemes: [

//       {
//         amount: "₹25,000",
//         name: "Swarna Saheli Scheme",
//       },

//       {
//         amount: "₹30,000",
//         name: "Swarna Bhavishya Scheme",
//       },

//       {
//         amount: "₹35,000",
//         name: "Swarna Laxmi Scheme",
//       },

//       {
//         amount: "₹40,000",
//         name: "Swarna Kalash Scheme",
//       },

//       {
//         amount: "₹45,000",
//         name: "Dhanalaxmi Scheme",
//       },

//       {
//         amount: "₹50,000",
//         name: "Maha Swarna Samriddhi",
//       },

//     ],
//   },

//   {
//     id: "signature",

//     title: "Elite Collection",

//     subtitle:
//       "Exclusive Investment",

//     icon: Gem,

//     color:
//       "from-gray-900 to-black",

//     amount:
//       "₹1,00,000",

//     description:
//       "An exclusive collection crafted for premium jewellery investments.",

//     schemes: [
//       {
//         amount: "₹1,00,000",
//         name: "Kanak Swarna Samriddhi",
//       }
//     ]
//   }

// ];

// export default function SavingsCollections() {
//   const [selectedCollection, setSelectedCollection] = useState<any>(null);

//   return (
//     <div>

//       <section className="py-10 bg-background">

//         <div className="container mx-auto px-6">

//           <motion.div

//             initial={{
//               opacity: 0,
//               y: 40
//             }}

//             whileInView={{
//               opacity: 1,
//               y: 0
//             }}

//             transition={{
//               duration: .8
//             }}

//             viewport={{
//               once: true
//             }}

//             className="text-center max-w-3xl mx-auto mb-6"

//           >

//             <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold-1)]/30 bg-[var(--brand-gold-1)]/10 px-5 py-2 text-sm text-primary mb-5">

//               <Sparkles
//                 className="w-4 h-4" />

//               Gold Savings Collections

//             </div>

//             <h2 className="text-5xl font-bold text-primary">

//               Every Dream Begins with
//               <span className="text-[var(--brand-gold-1)]">
//                 {" "}One Monthly Saving....
//               </span>

//             </h2>

//             <p className="mt-6 text-muted-foreground text-lg leading-8">

//               Choose a savings plan crafted around your aspirations, from your first gold purchase to your dream bridal collection.

//             </p>

//           </motion.div>

//           <div className="grid gap-8 lg:grid-cols-3 overflow-auto">

//             {

//               collections.map((collection, index) => {

//                 const Icon = collection.icon;

//                 return (

//                   <motion.div

//                     key={collection.id}

//                     initial={{
//                       opacity: 0,
//                       y: 50
//                     }}

//                     whileInView={{
//                       opacity: 1,
//                       y: 0
//                     }}

//                     transition={{
//                       delay: index * .15,
//                       duration: .6
//                     }}

//                     viewport={{
//                       once: true
//                     }}

//                   >

//                     <Card

//                       className="relative h-full overflow-hidden rounded-3xl border border-[var(--brand-gold-1)]/20 hover:border-[var(--brand-gold-1)] transition-all duration-500 flex flex-col"

//                     >

//                       {
//                         collection.featured && (

//                           <div className="absolute top-5 right-5 rounded-full bg-[var(--brand-gold-1)] text-[var(--brand-maroon)] px-4 py-1 text-xs font-semibold">

//                             MOST POPULAR

//                           </div>

//                         )

//                       }

//                       <div

//                         className={`h-2 bg-gradient-to-r ${collection.color}`}

//                       />

//                       <CardContent className="p-8 flex flex-col flex-1">

//                         {/* <div className="w-16 h-16 rounded-2xl bg-[var(--brand-gold-1)]/10 flex items-center justify-center mb-6">

//                         <Icon

//                           className="w-8 h-8 text-[var(--brand-gold-1)]"

//                         />

//                       </div> */}

//                         <h3 className="text-3xl text-primary mb-2">

//                           {collection.title}

//                         </h3>

//                         <p className="text-[var(--brand-gold-1)] font-medium mb-4">

//                           {collection.subtitle}

//                         </p>

//                         <div className="text-4xl font-bold text-primary mb-6">

//                           {collection.amount}

//                         </div>

//                         <p className="text-muted-foreground leading-7 mb-8">

//                           {collection.description}

//                         </p>

//                         <div className="space-y-3 mb-8 flex-1">

//                           {

//                             collection.schemes.map((scheme) => (

//                               <div

//                                 key={scheme.name}

//                                 className="flex justify-between text-sm"

//                               >

//                                 <span>

//                                   {scheme.name}

//                                 </span>

//                                 <span className="font-semibold">

//                                   {scheme.amount}

//                                 </span>

//                               </div>

//                             ))

//                           }

//                         </div>

//                         <Button

//                           className="w-full rounded-full bg-primary hover:bg-primary/90 cursor-pointer"
//                           onClick={() =>

//                             setSelectedCollection(collection)}

//                         >

//                           Explore Plans

//                           <ArrowRight className="ml-2 w-4 h-4" />

//                         </Button>

//                       </CardContent>

//                     </Card>

//                   </motion.div>

//                 )

//               })

//             }

//           </div>

//         </div>

//       </section>
//       <Dialog

//         open={!!selectedCollection}

//         onOpenChange={(open) => {

//           if (!open) {

//             setSelectedCollection(null)

//           }

//         }}

//       >

//         <DialogContent className="rounded-3xl border border-[var(--brand-gold-1)]/30 w-full md:max-w-6xl h-[80vh] overflow-y-auto">

//           {

//             selectedCollection && (

//               <>

//                 <DialogHeader>

//                   <div className="flex justify-center mb-5">

//                     <div className="h-20 w-20 rounded-full bg-[var(--brand-gold-1)]/10 flex items-center justify-center">

//                       <selectedCollection.icon

//                         className="w-10 h-10 text-[var(--brand-gold-1)]"

//                       />

//                     </div>

//                   </div>

//                   <DialogTitle className="text-center text-4xl text-primary">

//                     {selectedCollection.title}

//                   </DialogTitle>

//                   <DialogDescription className="text-center text-lg">

//                     {selectedCollection.description}

//                   </DialogDescription>

//                 </DialogHeader>

//                 <div className="my-8">

//                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

//                     {

//                       selectedCollection.schemes.map((scheme: any) => (

//                         <div

//                           key={scheme.name}

//                           className="rounded-xl border border-border p-5 flex flex-col justify-between items-center gap-4 hover:border-[var(--brand-gold-1)] transition"

//                         >

//                           <div>

//                             <h4 className="font-semibold">

//                               {scheme.name}

//                             </h4>

//                             {/* <p className="text-muted-foreground">

//                               Monthly Savings Plan

//                             </p> */}

//                           </div>

//                           <Badge

//                             className="text-lg px-5 py-2 bg-[var(--brand-gold-1)] text-primary cursor-pointer"

//                           >

//                             {scheme.amount}

//                           </Badge>

//                         </div>

//                       ))

//                     }

//                   </div>

//                 </div>

//                 <div className="rounded-2xl bg-muted p-8">

//                   <h3 className="text-2xl text-primary mb-5">

//                     Benefits Included

//                   </h3>

//                   <div className="grid md:grid-cols-2 gap-4">

//                     {

//                       [

//                         "11 Monthly Installments",

//                         "12th Installment Benefit*",

//                         "Hallmarked Jewellery",

//                         "Flexible Redemption",

//                         "Trusted Family Jewellery",

//                         "Premium Customer Assistance"

//                       ].map((item) => (

//                         <div

//                           key={item}

//                           className="flex items-center gap-3"

//                         >

//                           <CheckCircle2

//                             className="h-5 w-5 text-[var(--brand-gold-1)]"

//                           />

//                           <span>

//                             {item}

//                           </span>

//                         </div>

//                       ))

//                     }

//                   </div>

//                 </div>

//                 <div className="mt-8 flex justify-center">

//                   <Button

//                     size="lg"

//                     className="rounded-full px-10"

//                   >

//                     Enroll Now

//                   </Button>

//                 </div>

//               </>

//             )

//           }

//         </DialogContent>

//       </Dialog>
//     </div>



//   )

// }