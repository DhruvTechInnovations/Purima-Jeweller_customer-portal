// // "use client";

// // import { useState, useRef } from "react";

// // export default function Register() {
// //     const initialForm = {
// //         name: "",
// //         mobile: "",
// //         email: "",
// //         dob: "",

// //         houseNo: "",
// //         street: "",
// //         landmark: "",
// //         city: "",
// //         district: "",
// //         state: "",
// //         country: "India",
// //         pincode: "",

// //         govIdType: "",
// //         govIdNumber: "",

// //         nomineeName: "",
// //         nomineeRelation: "",
// //         nomineeMobile: "",
// //     };

// //     const [form, setForm] = useState(initialForm);

// //     const [selectedFile, setSelectedFile] = useState<File | string>('')
// //     const fileref = useRef<HTMLInputElement>(null)

// //     const handleChange = (
// //         e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
// //     ) => {
// //         const { name, value } = e.target;
// //         setForm((prev) => ({ ...prev, [name]: value }));
// //     };

// //     const handleSubmit = async (
// //         e: React.FormEvent<HTMLFormElement>
// //     ) => {
// //         e.preventDefault();

// //         try {
// //             const formData = new FormData();

// //             Object.entries(form).forEach(([key, value]) => {
// //                 formData.append(key, value);
// //             });

// //             if (selectedFile) {
// //                 formData.append("document", selectedFile);
// //             }

// //             const response = await fetch(
// //                 "http://localhost:3005/api/v1/register",
// //                 {
// //                     method: "POST",
// //                     body: formData,
// //                 }
// //             );

// //             const data = await response.json();

// //             if (!response.ok) {
// //                 throw new Error(data.message);
// //             }

// //             setForm(initialForm);
// //             setSelectedFile('');

// //             if (fileref.current) {
// //                 fileref.current.value = "";
// //             }

// //         } catch (err) {
// //             console.error(err);
// //         }
// //     };

// //     const removeFile = () => {
// //         setSelectedFile('');
// //         if (fileref.current) {
// //             fileref.current.value = "";
// //         }
// //     };

// //     const previewFile = () => {
// //         if (!selectedFile) return;
// //         const url = URL.createObjectURL(selectedFile as File);
// //         window.open(url, "_blank");
// //     };

// //     return (
// //         <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
// //             <div className="w-full max-w-6xl rounded-3xl bg-white shadow-2xl overflow-hidden">

// //                 {/* Header */}
// //                 <div className="bg-[var(--brand-maroon)] px-8 py-10 text-white">
// //                     <h1 className="text-3xl font-bold">Start Your Savings Journey</h1>
// //                     <p className="mt-2 text-orange-100">
// //                         Complete your registration to start investing securely.
// //                     </p>
// //                 </div>

// //                 {/* Form */}
// //                 <div className="p-8">
// //                     <form onSubmit={handleSubmit} className="space-y-8">

// //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// //                             {/* ================= Personal Information ================= */}
// //                             <section className="rounded-2xl border border-gray-200 p-6">
// //                                 <h2 className="text-xl font-semibold text-gray-800 mb-6">
// //                                     Personal Information
// //                                 </h2>

// //                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Full Name *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="name"
// //                                             placeholder="Enter full name"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.name}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Mobile Number *</label>
// //                                         <input
// //                                             type="tel"
// //                                             name="mobile"
// //                                             placeholder="9876543210"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.mobile}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Email</label>
// //                                         <input
// //                                             type="email"
// //                                             name="email"
// //                                             placeholder="example@gmail.com"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.email}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Date of Birth</label>
// //                                         <input
// //                                             type="date"
// //                                             name="dob"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.dob}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                 </div>
// //                             </section>

// //                             {/* ================= Address ================= */}
// //                             <section className="rounded-2xl border border-gray-200 p-6">
// //                                 <h2 className="text-xl font-semibold mb-6">Address</h2>

// //                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">House / Plot No *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="houseNo"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.houseNo}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Street *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="street"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.street}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Landmark</label>
// //                                         <input
// //                                             type="text"
// //                                             name="landmark"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.landmark}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">City *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="city"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.city}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">District *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="district"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.district}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">State *</label>
// //                                         <select
// //                                             name="state"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.state}
// //                                             onChange={handleChange}
// //                                         >
// //                                             <option value="">Select State</option>
// //                                             {/* add your state options here, e.g. */}
// //                                             {/* <option value="Telangana">Telangana</option> */}
// //                                         </select>
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Country *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="country"
// //                                             value={form.country}
// //                                             readOnly
// //                                             className="w-full rounded-xl border bg-gray-100 px-4 py-3"
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Pincode *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="pincode"
// //                                             maxLength={6}
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.pincode}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                 </div>
// //                             </section>

// //                             {/* ================= Government ID ================= */}
// //                             <section className="rounded-2xl border border-gray-200 p-6">
// //                                 <h2 className="text-xl font-semibold mb-6">Government Proof</h2>

// //                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">ID Type *</label>
// //                                         <select
// //                                             name="govIdType"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.govIdType}
// //                                             onChange={handleChange}
// //                                         >
// //                                             <option value="">Select ID</option>
// //                                             <option value="Aadhaar Card">Aadhaar Card</option>
// //                                             <option value="PAN Card">PAN Card</option>
// //                                             <option value="Driving License">Driving License</option>
// //                                             <option value="Passport">Passport</option>
// //                                             <option value="Voter ID">Voter ID</option>
// //                                         </select>
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">ID Number *</label>
// //                                         <input
// //                                             type="text"
// //                                             name="govIdNumber"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.govIdNumber}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                 </div>

// //                                 <div className="mt-6">
// //                                     <label className="block mb-2 text-sm font-medium">Upload Document *</label>

// //                                     <input
// //                                         ref={fileref}
// //                                         type="file"
// //                                         className="w-full cursor-pointer hidden"
// //                                         onChange={(e) => {
// //                                             if (e.target.files && e.target.files.length > 0) {
// //                                                 setSelectedFile(e.target.files[0]);
// //                                             }
// //                                         }}
// //                                     />
// //                                     <button
// //                                         type="button"
// //                                         onClick={() => fileref.current?.click()}
// //                                         className="rounded-lg bg-orange-500 px-4 py-2 text-white"
// //                                     >
// //                                         Choose Document
// //                                     </button>

// //                                     {selectedFile && (
// //                                         <div className="mt-4 flex items-center justify-between rounded-lg border p-3">
// //                                             <span>{(selectedFile as File).name}</span>
// //                                             <div className="flex gap-3">
// //                                                 <button type="button" onClick={previewFile}>👁 Preview</button>
// //                                                 <button type="button" onClick={removeFile}>❌ Remove</button>
// //                                             </div>
// //                                         </div>
// //                                     )}
// //                                 </div>
// //                             </section>

// //                             {/* ================= Nominee ================= */}
// //                             <section className="rounded-2xl border border-gray-200 p-6">
// //                                 <h2 className="text-xl font-semibold mb-6">Nominee Details</h2>

// //                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Nominee Name</label>
// //                                         <input
// //                                             type="text"
// //                                             name="nomineeName"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.nomineeName}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Relationship</label>
// //                                         <input
// //                                             type="text"
// //                                             name="nomineeRelation"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.nomineeRelation}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label className="block mb-2 text-sm font-medium">Nominee Mobile</label>
// //                                         <input
// //                                             type="tel"
// //                                             name="nomineeMobile"
// //                                             className="w-full rounded-xl border px-4 py-3"
// //                                             value={form.nomineeMobile}
// //                                             onChange={handleChange}
// //                                         />
// //                                     </div>

// //                                 </div>
// //                             </section>
// //                         </div>

// //                         {/* ================= Submit ================= */}
// //                         <div className="flex justify-end">
// //                             <button
// //                                 type="submit"
// //                                 className="rounded-xl bg-brand px-8 py-3 text-white font-semibold"
// //                             >
// //                                 Register
// //                             </button>
// //                         </div>

// //                     </form>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // }


// "use client";

// import { useState, useRef } from "react";
// import { Eye, EyeOff, Upload, CheckCircle2, X } from "lucide-react";
// import { toast } from "sonner";


// /* =========================================================
//    ZOD SCHEMA
//    ========================================================= */

// // export const registerSchema = z
// //     .object({
// //         name: z.string().trim().min(2, "Full name must be at least 2 characters"),
// //         mobile: z
// //             .string()
// //             .trim()
// //             .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
// //         email: z
// //             .string()
// //             .trim()
// //             .email("Enter a valid email address")
// //             .optional()
// //             .or(z.literal("")),
// //         dob: z.string().optional().or(z.literal("")),

// //         houseNo: z.string().trim().min(1, "House / Plot No is required"),
// //         street: z.string().trim().min(1, "Street is required"),
// //         landmark: z.string().optional().or(z.literal("")),
// //         city: z.string().trim().min(1, "City is required"),
// //         district: z.string().trim().min(1, "District is required"),
// //         state: z.string().trim().min(1, "Please select a state"),
// //         country: z.string().trim().min(1, "Country is required"),
// //         pincode: z.string().trim().regex(/^\d{6}$/, "Pincode must be 6 digits"),

// //         govIdType: z.string().trim().min(1, "Please select an ID type"),
// //         govIdNumber: z.string().trim().min(4, "Enter a valid ID number"),

// //         nomineeName: z.string().optional().or(z.literal("")),
// //         nomineeRelation: z.string().optional().or(z.literal("")),
// //         nomineeMobile: z
// //             .string()
// //             .optional()
// //             .or(z.literal(""))
// //             .refine((val: string) => !val || /^[6-9]\d{9}$/.test(val), {
// //                 message: "Enter a valid 10-digit mobile number",
// //             }),

// //         password: z
// //             .string()
// //             .min(8, "Password must be at least 8 characters")
// //             .regex(/[A-Z]/, "Include at least one uppercase letter")
// //             .regex(/[a-z]/, "Include at least one lowercase letter")
// //             .regex(/[0-9]/, "Include at least one number")
// //             .regex(/[^A-Za-z0-9]/, "Include at least one special character"),
// //         confirmPassword: z.string().min(1, "Please confirm your password"),
// //     })
// //     .refine((data: { password: any; confirmPassword: any; }) => data.password === data.confirmPassword, {
// //         message: "Passwords do not match",
// //         path: ["confirmPassword"],
// //     });

// // export type RegisterFormValues = z.infer<typeof registerSchema>;

// /* =========================================================
//    COMPONENT
//    ========================================================= */

// const initialForm = {
//     name: "",
//     mobile: "",
//     email: "",
//     dob: "",

//     houseNo: "",
//     street: "",
//     landmark: "",
//     city: "",
//     district: "",
//     state: "",
//     country: "India",
//     pincode: "",

//     govIdType: "",
//     govIdNumber: "",

//     nomineeName: "",
//     nomineeRelation: "",
//     nomineeMobile: "",

//     password: "",
//     confirmPassword: "",
// };

// type FormErrors = Partial<Record<keyof typeof initialForm, string>>;

// export default function Register() {
//     const [form, setForm] = useState(initialForm);
//     const [errors, setErrors] = useState<FormErrors>({});
//     const [submitting, setSubmitting] = useState(false);
//     const [submitError, setSubmitError] = useState("");
//     const [isSuccess, setIsSuccess] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const errorMessageMap: Record<string, string> = {
//         mobile: "Phone number is invalid.",
//         dob: "Date of birth is invalid.",
//         nomineeRelation: "Please select a valid nominee relationship.",
//         nomineeMobile: "Nominee phone number is invalid.",
//         email: "Email address is invalid.",
//         name: "Please enter a valid full name.",
//         govIdNumber: "Government ID number is invalid.",
//         pincode: "Pincode is invalid.",
//     };

//     const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

//     const [selectedFile, setSelectedFile] = useState<File | string>("");
//     const [agreeTerms, setAgreeTerms] = useState(false)

//     const fileref = useRef<HTMLInputElement>(null);

//     const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         setSubmitError("");
//         if (e.target.files && e.target.files.length > 0) {
//             const file = e.target.files[0];
//             if (file.size > MAX_FILE_SIZE) {
//                 setSubmitError("File size exceeds 5MB limit. Please upload a smaller document.");
//                 if (fileref.current) fileref.current.value = "";
//                 return;
//             }
//             setSelectedFile(file);
//         }
//     };

//     const handleChange = (
//         e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//     ) => {
//         const { name, value } = e.target;
//         setForm((prev) => ({ ...prev, [name]: value }));
//         if (errors[name as keyof typeof initialForm]) {
//             setErrors((prev) => ({ ...prev, [name]: undefined }));
//         }
//     };

//     const passwordStrength = (pwd: string) => {
//         let score = 0;
//         if (pwd.length >= 8) score++;
//         if (/[A-Z]/.test(pwd)) score++;
//         if (/[0-9]/.test(pwd)) score++;
//         if (/[^A-Za-z0-9]/.test(pwd)) score++;
//         return score; // 0-4
//     };

//     const strength = passwordStrength(form.password);
//     const strengthLabel = ["Weak", "Fair", "Good", "Strong", "Excellent"][strength];
//     const strengthColor = [
//         "bg-red-400",
//         "bg-orange-400",
//         "bg-yellow-400",
//         "bg-lime-500",
//         "bg-emerald-500",
//     ][strength];

//     const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setSubmitError("");

//         if (!selectedFile) {
//             const msg = "Please upload your government ID document.";
//             setSubmitError(msg);
//             toast.error(msg);
//             return;
//         }

//         if (typeof selectedFile !== "string" && selectedFile.size > MAX_FILE_SIZE) {
//             const msg = "File size exceeds 5MB limit. Please upload a smaller document.";
//             setSubmitError(msg);
//             toast.error(msg);
//             return;
//         }

//         setSubmitting(true);
//         const toastId = toast.loading("Submitting registration...");

//         try {
//             const formData = new FormData();

//             Object.entries(form).forEach(([key, value]) => {
//                 let finalValue = String(value).trim();

//                 if (key === "nomineeRelation") {
//                     finalValue = finalValue.toLowerCase();
//                 }

//                 formData.append(key, finalValue);
//             });

//             if (selectedFile) {
//                 formData.append("document", selectedFile);
//             }
//             for (const [key, value] of formData.entries()) {
//                 console.log(key, value);
//             }

//             const response = await fetch("https://backend.purnimajeweller.com/api/v1/register", {
//                 method: "POST",
//                 body: formData,
//             });

//             const data = await response.json();
//             console.log('response in register', data)

//             if (!response.ok) {
//                 setSubmitting(false);
//                 if (data.errors) {
//                     data.errors.forEach((error: { field: string; message: string }) => {
//                         toast.error(
//                             errorMessageMap[error.field] ?? error.message,
//                             { id: toastId }
//                         );
//                     });

//                     throw new Error("Validation failed");
//                 }

//                 const errorMessage =
//                     data.message || "Registration failed. Please check your details.";

//                 toast.error(errorMessage, { id: toastId });
//                 throw new Error(errorMessage);
//             }

//             toast.success(data.message || "Registration submitted successfully!", { id: toastId });

//             setForm(initialForm);
//             setSelectedFile("");
//             setErrors({});
//             setIsSuccess(true);

//             if (fileref.current) {
//                 fileref.current.value = "";
//             }
//         } catch (err) {
//             console.error(err);
//             setSubmitError(
//                 err instanceof Error ? err.message : "Something went wrong. Please try again."
//             );
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const removeFile = () => {
//         setSelectedFile("");
//         if (fileref.current) {
//             fileref.current.value = "";
//         }
//     };

//     const previewFile = () => {
//         if (!selectedFile) return;
//         const url = URL.createObjectURL(selectedFile as File);
//         window.open(url, "_blank");
//     };

//     const inputClass = (field: keyof typeof initialForm) =>
//         `w-full rounded-xl border px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200
//      placeholder:text-gray-400
//      focus:ring-2 focus:ring-[var(--brand-gold-1)]/40 focus:border-[var(--brand-gold-1)]
//      ${errors[field] ? "border-red-400 bg-red-50/40" : "border-gray-200 bg-white hover:border-gray-300"}`;

//     if (isSuccess) {
//         return (
//             <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-4 sm:p-6">
//                 <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden text-center p-8 sm:p-10 space-y-6">
//                     <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-[var(--brand-maroon)] border border-amber-200">
//                         <CheckCircle2 className="w-10 h-10 text-[var(--brand-maroon)]" />
//                     </div>

//                     <div className="space-y-2">
//                         <h2 className="text-2xl font-bold text-[var(--brand-maroon)]">
//                             Registered Successfully!
//                         </h2>
//                         <div className="inline-block px-3 py-1 bg-amber-100/80 text-amber-900 rounded-full text-xs font-semibold tracking-wide">
//                             Pending for KYC verification
//                         </div>
//                         <p className="text-sm text-gray-600 font-light mt-3 max-w-md mx-auto leading-relaxed">
//                             Thank you for completing your registration with Purnima Jeweller. Your document is currently under review by our compliance team for KYC verification.
//                         </p>
//                     </div>

//                     <div className="pt-4 flex flex-col sm:flex-row gap-3">
//                         <a
//                             href="/"
//                             className="flex-1 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-5 py-3 text-sm transition-colors cursor-pointer flex items-center justify-center"
//                         >
//                             Home
//                         </a>
//                         <a
//                             href="/catalogue"
//                             className="flex-1 rounded-xl bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white font-medium px-5 py-3 text-sm transition-colors cursor-pointer flex items-center justify-center shadow-md shadow-[var(--brand-maroon)]/20"
//                         >
//                             Collections
//                         </a>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-4 sm:p-6">
//             <div className="w-full max-w-6xl rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden">

//                 {/* Header */}
//                 <div className="relative bg-[var(--brand-maroon)] px-8 py-10 text-white overflow-hidden">
//                     <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--brand-gold-1)]/20 blur-2xl" />
//                     <div className="pointer-events-none absolute -left-10 -bottom-16 h-40 w-40 rounded-full bg-[var(--brand-gold-1)]/10 blur-2xl" />
//                     <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-[var(--brand-gold-1)]">
//                         Secure Registration
//                     </p>
//                     <h1 className="relative mt-2 text-3xl sm:text-4xl font-bold">
//                         Start Your Savings Journey
//                     </h1>
//                     <p className="relative mt-2 text-orange-100">
//                         Complete your registration to start investing securely.
//                     </p>
//                 </div>

//                 {/* Form */}
//                 <div className="p-6 sm:p-8">
//                     <form onSubmit={handleSubmit} className="space-y-8" noValidate>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//                             {/* ================= Personal Information ================= */}
//                             <section className="rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-sm">
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
//                                     <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
//                                     Personal Information
//                                 </h2>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                     <Field label="Full Name" required error={errors.name}>
//                                         <input
//                                             type="text"
//                                             name="name"
//                                             placeholder="Enter full name"
//                                             className={inputClass("name")}
//                                             value={form.name}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Mobile Number" required error={errors.mobile}>
//                                         <input
//                                             type="tel"
//                                             name="mobile"
//                                             placeholder="9876543210"
//                                             className={inputClass("mobile")}
//                                             value={form.mobile}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Email" error={errors.email}>
//                                         <input
//                                             type="email"
//                                             name="email"
//                                             placeholder="example@gmail.com"
//                                             className={inputClass("email")}
//                                             value={form.email}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Date of Birth" error={errors.dob}>
//                                         <input
//                                             type="date"
//                                             name="dob"
//                                             className={inputClass("dob")}
//                                             value={form.dob}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>
//                                 </div>
//                             </section>

//                             {/* ================= Address ================= */}
//                             <section className="rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-sm">
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
//                                     <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
//                                     Address
//                                 </h2>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                     <Field label="House / Plot No" required error={errors.houseNo}>
//                                         <input
//                                             type="text"
//                                             name="houseNo"
//                                             className={inputClass("houseNo")}
//                                             value={form.houseNo}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Street" required error={errors.street}>
//                                         <input
//                                             type="text"
//                                             name="street"
//                                             className={inputClass("street")}
//                                             value={form.street}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Landmark" error={errors.landmark}>
//                                         <input
//                                             type="text"
//                                             name="landmark"
//                                             className={inputClass("landmark")}
//                                             value={form.landmark}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="City" required error={errors.city}>
//                                         <input
//                                             type="text"
//                                             name="city"
//                                             className={inputClass("city")}
//                                             value={form.city}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="District" required error={errors.district}>
//                                         <input
//                                             type="text"
//                                             name="district"
//                                             className={inputClass("district")}
//                                             value={form.district}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="State" required error={errors.state}>
//                                         <select
//                                             name="state"
//                                             className={inputClass("state")}
//                                             value={form.state}
//                                             onChange={handleChange}
//                                         >
//                                             <option value="">Select State</option>
//                                             <option value="Andhra Pradesh">Andhra Pradesh</option>
//                                             <option value="Arunachal Pradesh">Arunachal Pradesh</option>
//                                             <option value="Assam">Assam</option>
//                                             <option value="Bihar">Bihar</option>
//                                             <option value="Chhattisgarh">Chhattisgarh</option>
//                                             <option value="Goa">Goa</option>
//                                             <option value="Gujarat">Gujarat</option>
//                                             <option value="Haryana">Haryana</option>
//                                             <option value="Himachal Pradesh">Himachal Pradesh</option>
//                                             <option value="Jharkhand">Jharkhand</option>
//                                             <option value="Karnataka">Karnataka</option>
//                                             <option value="Kerala">Kerala</option>
//                                             <option value="Madhya Pradesh">Madhya Pradesh</option>
//                                             <option value="Maharashtra">Maharashtra</option>
//                                             <option value="Manipur">Manipur</option>
//                                             <option value="Meghalaya">Meghalaya</option>
//                                             <option value="Mizoram">Mizoram</option>
//                                             <option value="Nagaland">Nagaland</option>
//                                             <option value="Odisha">Odisha</option>
//                                             <option value="Punjab">Punjab</option>
//                                             <option value="Rajasthan">Rajasthan</option>
//                                             <option value="Sikkim">Sikkim</option>
//                                             <option value="Tamil Nadu">Tamil Nadu</option>
//                                             <option value="Telangana">Telangana</option>
//                                             <option value="Tripura">Tripura</option>
//                                             <option value="Uttar Pradesh">Uttar Pradesh</option>
//                                             <option value="Uttarakhand">Uttarakhand</option>
//                                             <option value="West Bengal">West Bengal</option>
//                                             <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
//                                             <option value="Chandigarh">Chandigarh</option>
//                                             <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
//                                             <option value="Delhi">Delhi</option>
//                                             <option value="Jammu and Kashmir">Jammu and Kashmir</option>
//                                             <option value="Ladakh">Ladakh</option>
//                                             <option value="Lakshadweep">Lakshadweep</option>
//                                             <option value="Puducherry">Puducherry</option>
//                                         </select>
//                                     </Field>

//                                     <Field label="Country" required error={errors.country}>
//                                         <input
//                                             type="text"
//                                             name="country"
//                                             value={form.country}
//                                             readOnly
//                                             className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-600"
//                                         />
//                                     </Field>

//                                     <Field label="Pincode" required error={errors.pincode}>
//                                         <input
//                                             type="text"
//                                             name="pincode"
//                                             maxLength={6}
//                                             className={inputClass("pincode")}
//                                             value={form.pincode}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>
//                                 </div>
//                             </section>

//                             {/* ================= Government ID ================= */}
//                             <section className="rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-sm">
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
//                                     <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
//                                     Government Proof
//                                 </h2>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                     <Field label="ID Type" required error={errors.govIdType}>
//                                         <select
//                                             name="govIdType"
//                                             className={inputClass("govIdType")}
//                                             value={form.govIdType}
//                                             onChange={handleChange}
//                                         >
//                                             <option value="">Select ID</option>
//                                             <option value="Aadhaar Card">Aadhaar Card</option>
//                                             <option value="PAN Card">PAN Card</option>
//                                             <option value="Driving License">Driving License</option>
//                                             <option value="Passport">Passport</option>
//                                             <option value="Voter ID">Voter ID</option>
//                                         </select>
//                                     </Field>

//                                     {/* <Field label="ID Number" required error={errors.govIdNumber}>
//                                         <input
//                                             type="text"
//                                             name="govIdNumber"
//                                             className={inputClass("govIdNumber")}
//                                             value={form.govIdNumber}
//                                             onChange={handleChange}
//                                         />
//                                     </Field> */}
//                                 </div>

//                                 <div className="mt-6">
//                                     <label className="block mb-2 text-sm font-medium text-gray-700">
//                                         Upload Document <span className="text-red-500">*</span>
//                                     </label>

//                                     <input
//                                         ref={fileref}
//                                         type="file"
//                                         className="hidden"
//                                         onChange={handleFileChange}
//                                     />

//                                     {!selectedFile ? (
//                                         <div>
//                                             <button
//                                                 type="button"
//                                                 onClick={() => fileref.current?.click()}
//                                                 className="flex items-center gap-2 rounded-xl bg-[var(--brand-maroon)] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
//                                             >
//                                                 <Upload size={16} />
//                                                 Choose Document
//                                             </button>
//                                             <span className="mt-1.5 block text-xs text-gray-500">Maximum upload size: 5 MB</span>
//                                         </div>
//                                     ) : (
//                                         <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
//                                             <div className="flex items-center gap-2 text-sm text-gray-700 truncate">
//                                                 <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
//                                                 <span className="truncate">{(selectedFile as File).name}</span>
//                                             </div>
//                                             <div className="flex items-center gap-3 text-sm">
//                                                 <button
//                                                     type="button"
//                                                     onClick={previewFile}
//                                                     className="text-[var(--brand-maroon)] hover:underline"
//                                                 >
//                                                     Preview
//                                                 </button>
//                                                 <button
//                                                     type="button"
//                                                     onClick={removeFile}
//                                                     className="text-gray-400 hover:text-red-500"
//                                                 >
//                                                     <X size={16} />
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     )}
//                                 </div>
//                             </section>

//                             {/* ================= Nominee ================= */}
//                             <section className="rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-sm">
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
//                                     <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
//                                     Nominee Details
//                                 </h2>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                     <Field label="Nominee Name" error={errors.nomineeName}>
//                                         <input
//                                             type="text"
//                                             name="nomineeName"
//                                             className={inputClass("nomineeName")}
//                                             value={form.nomineeName}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Relationship" error={errors.nomineeRelation}>
//                                         <input
//                                             type="text"
//                                             name="nomineeRelation"
//                                             className={inputClass("nomineeRelation")}
//                                             value={form.nomineeRelation}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>

//                                     <Field label="Nominee Mobile" error={errors.nomineeMobile}>
//                                         <input
//                                             type="tel"
//                                             name="nomineeMobile"
//                                             className={inputClass("nomineeMobile")}
//                                             value={form.nomineeMobile}
//                                             onChange={handleChange}
//                                         />
//                                     </Field>
//                                 </div>
//                             </section>

//                             {/* ================= Security ================= */}
//                             {/* <section className="rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-sm md:col-span-2">
//                                 <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
//                                     <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
//                                     Account Security
//                                 </h2>

//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                                     <Field label="Set Password" required error={errors.password}>
//                                         <div className="relative">
//                                             <input
//                                                 type={showPassword ? "text" : "password"}
//                                                 name="password"
//                                                 placeholder="Create a strong password"
//                                                 className={`${inputClass("password")} pr-11`}
//                                                 value={form.password}
//                                                 onChange={handleChange}
//                                             />
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setShowPassword((s) => !s)}
//                                                 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                                                 tabIndex={-1}
//                                             >
//                                                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                                             </button>
//                                         </div>

//                                         {form.password && (
//                                             <div className="mt-2">
//                                                 <div className="flex gap-1">
//                                                     {[0, 1, 2, 3].map((i) => (
//                                                         <span
//                                                             key={i}
//                                                             className={`h-1.5 flex-1 rounded-full transition-colors ${i < strength ? strengthColor : "bg-gray-200"
//                                                                 }`}
//                                                         />
//                                                     ))}
//                                                 </div>
//                                                 <p className="mt-1 text-xs text-gray-500">
//                                                     Strength: <span className="font-medium">{strengthLabel}</span>
//                                                 </p>
//                                             </div>
//                                         )}
//                                     </Field>

//                                     <Field label="Confirm Password" required error={errors.confirmPassword}>
//                                         <div className="relative">
//                                             <input
//                                                 type={showConfirmPassword ? "text" : "password"}
//                                                 name="confirmPassword"
//                                                 placeholder="Re-enter your password"
//                                                 className={`${inputClass("confirmPassword")} pr-11`}
//                                                 value={form.confirmPassword}
//                                                 onChange={handleChange}
//                                             />
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setShowConfirmPassword((s) => !s)}
//                                                 className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                                                 tabIndex={-1}
//                                             >
//                                                 {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                                             </button>
//                                         </div>
//                                     </Field>
//                                 </div>

//                                 <p className="mt-4 text-xs text-gray-500">
//                                     Use 8+ characters with a mix of uppercase, lowercase, numbers, and symbols.
//                                 </p>
//                             </section> */}
//                         </div>

//                         {submitError && (
//                             <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
//                                 {submitError}
//                             </div>
//                         )}

//                         {/* ================= Submit ================= */}
//                         <div className="flex justify-end">

//                             {/* <input type="checkbox" />
//                             <button
//                                 type="submit"
//                                 disabled={submitting}
//                                 className="rounded-xl bg-[var(--brand-maroon)] px-8 py-3 text-white font-semibold shadow-lg shadow-[var(--brand-maroon)]/20 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60 disabled:hover:translate-y-0"
//                             >
//                                 {submitting ? "Registering..." : "Register"}
//                             </button> */}

//                             <div className="flex justify-end items-center gap-3">

//                                 <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
//                                     <input
//                                         type="checkbox"
//                                         checked={agreeTerms}
//                                         onChange={(e) => setAgreeTerms(e.target.checked)}
//                                         className="h-4 w-4 accent-[var(--brand-maroon)] cursor-pointer"
//                                     />

//                                     I agree to the <a></a>Terms & Conditions
//                                 </label>

//                                 <button
//                                     type="submit"
//                                     disabled={submitting || !agreeTerms}
//                                     className="
//             rounded-xl 
//             bg-[var(--brand-maroon)] 
//             px-8 
//             py-3 
//             text-white 
//             font-semibold 
//             shadow-lg 
//             shadow-[var(--brand-maroon)]/20 
//             transition-all 
//             hover:-translate-y-0.5 
//             hover:shadow-xl 
//             disabled:opacity-60 
//             disabled:hover:translate-y-0
//         "
//                                 >
//                                     {submitting ? "Registering..." : "Register"}
//                                 </button>

//                             </div>
//                         </div>

//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// }

// /* =========================================================
//    Reusable Field wrapper (label + error message)
//    ========================================================= */

// function Field({
//     label,
//     required,
//     error,
//     children,
// }: {
//     label: string;
//     required?: boolean;
//     error?: string;
//     children: React.ReactNode;
// }) {
//     return (
//         <div>
//             <label className="block mb-2 text-sm font-medium text-gray-700">
//                 {label} {required && <span className="text-red-500">*</span>}
//             </label>
//             {children}
//             {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
//         </div>
//     );
// }

"use client";

import { useState, useRef } from "react";
import { Eye, EyeOff, Upload, CheckCircle2, X } from "lucide-react";
import { toast } from "sonner";
import { API_BASE_URL } from "@/services/apiConfig";

/* =========================================================
   COMPONENT
   ========================================================= */

const initialForm = {
    name: "",
    mobile: "",
    email: "",
    dob: "",

    houseNo: "",
    street: "",
    landmark: "",
    city: "",
    district: "",
    state: "",
    country: "India",
    pincode: "",

    govIdType: "",
    govIdNumber: "",

    nomineeName: "",
    nomineeRelation: "",
    nomineeMobile: "",

    password: "",
    confirmPassword: "",
};

type FormErrors = Partial<Record<keyof typeof initialForm, string>>;

export default function Register() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const errorMessageMap: Record<string, string> = {
        mobile: "Phone number is invalid.",
        dob: "Date of birth is invalid.",
        nomineeRelation: "Please select a valid nominee relationship.",
        nomineeMobile: "Nominee phone number is invalid.",
        email: "Email address is invalid.",
        name: "Please enter a valid full name.",
        govIdNumber: "Government ID number is invalid.",
        pincode: "Pincode is invalid.",
    };

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

    const [selectedFile, setSelectedFile] = useState<File | string>("");
    const [agreeTerms, setAgreeTerms] = useState(false)

    const fileref = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSubmitError("");
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            if (file.size > MAX_FILE_SIZE) {
                setSubmitError("File size exceeds 5MB limit. Please upload a smaller document.");
                if (fileref.current) fileref.current.value = "";
                return;
            }
            setSelectedFile(file);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof typeof initialForm]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const passwordStrength = (pwd: string) => {
        let score = 0;
        if (pwd.length >= 8) score++;
        if (/[A-Z]/.test(pwd)) score++;
        if (/[0-9]/.test(pwd)) score++;
        if (/[^A-Za-z0-9]/.test(pwd)) score++;
        return score; // 0-4
    };

    const strength = passwordStrength(form.password);
    const strengthLabel = ["Weak", "Fair", "Good", "Strong", "Excellent"][strength];
    const strengthColor = [
        "bg-red-400",
        "bg-orange-400",
        "bg-yellow-400",
        "bg-lime-500",
        "bg-emerald-500",
    ][strength];

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!form.name.trim()) newErrors.name = "Full name is required";
        if (!form.mobile.trim()) {
            newErrors.mobile = "Mobile number is required";
        } else if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
            newErrors.mobile = "Enter a valid 10-digit mobile number";
        }

        if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            newErrors.email = "Enter a valid email address";
        }

        if (!form.houseNo.trim()) newErrors.houseNo = "House / Plot No is required";
        if (!form.street.trim()) newErrors.street = "Street is required";
        if (!form.city.trim()) newErrors.city = "City is required";
        if (!form.district.trim()) newErrors.district = "District is required";
        if (!form.state.trim()) newErrors.state = "Please select a state";
        if (!form.pincode.trim()) {
            newErrors.pincode = "Pincode is required";
        } else if (!/^\d{6}$/.test(form.pincode.trim())) {
            newErrors.pincode = "Pincode must be 6 digits";
        }

        if (!form.govIdType.trim()) newErrors.govIdType = "Please select an ID type";

        if (form.nomineeMobile.trim() && !/^[6-9]\d{9}$/.test(form.nomineeMobile.trim())) {
            newErrors.nomineeMobile = "Enter a valid 10-digit mobile number";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitError("");

        // 1. Validate required form fields before starting submission
        if (!validateForm()) {
            const msg = "Please fill in all required fields correctly.";
            setSubmitError(msg);
            toast.error(msg);
            return;
        }

        // 2. Validate Document Upload
        if (!selectedFile) {
            const msg = "Please upload your government ID document.";
            setSubmitError(msg);
            toast.error(msg);
            return;
        }

        if (typeof selectedFile !== "string" && selectedFile.size > MAX_FILE_SIZE) {
            const msg = "File size exceeds 5MB limit. Please upload a smaller document.";
            setSubmitError(msg);
            toast.error(msg);
            return;
        }

        setSubmitting(true);
        const toastId = toast.loading("Submitting registration...");

        try {
            const formData = new FormData();

            Object.entries(form).forEach(([key, value]) => {
                let finalValue = String(value).trim();

                if (key === "nomineeRelation") {
                    finalValue = finalValue.toLowerCase();
                }

                formData.append(key, finalValue);
            });

            if (selectedFile) {
                formData.append("document", selectedFile);
            }

            const response = await fetch(`${API_BASE_URL}/v1/register`, {
                method: "POST",
                body: formData,
            });

            const data = await response.json();
            console.log('response in register', data);

            if (!response.ok) {
                toast.dismiss(toastId);

                if (data.errors && Array.isArray(data.errors)) {
                    const fieldErrs: FormErrors = {};
                    data.errors.forEach((error: { field: string; message: string }) => {
                        const userMsg = errorMessageMap[error.field] ?? error.message;
                        toast.error(userMsg);
                        if (error.field && error.field in initialForm) {
                            fieldErrs[error.field as keyof FormErrors] = userMsg;
                        }
                    });
                    if (Object.keys(fieldErrs).length > 0) {
                        setErrors((prev) => ({ ...prev, ...fieldErrs }));
                    }
                } else {
                    const errorMessage =
                        data.message || "Registration failed. Please check your details.";
                    toast.error(errorMessage);
                    setSubmitError(errorMessage);
                }
                return;
            }

            toast.success(data.message || "Registration submitted successfully!", { id: toastId });

            setForm(initialForm);
            setSelectedFile("");
            setErrors({});
            setIsSuccess(true);

            if (fileref.current) {
                fileref.current.value = "";
            }
        } catch (err) {
            console.error(err);
            toast.dismiss(toastId);

            const userFriendlyMsg =
                err instanceof Error && err.message !== "Failed to fetch"
                    ? err.message
                    : "Unable to connect to the server. Please check your network or try again later.";

            setSubmitError(userFriendlyMsg);
            toast.error(userFriendlyMsg);
        } finally {
            setSubmitting(false);
        }
    };

    const removeFile = () => {
        setSelectedFile("");
        if (fileref.current) {
            fileref.current.value = "";
        }
    };

    const previewFile = () => {
        if (!selectedFile) return;
        const url = URL.createObjectURL(selectedFile as File);
        window.open(url, "_blank");
    };

    const inputClass = (field: keyof typeof initialForm) =>
        `w-full rounded-xl border px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200
     placeholder:text-gray-400
     focus:ring-2 focus:ring-[var(--brand-gold-1)]/40 focus:border-[var(--brand-gold-1)]
     ${errors[field] ? "border-red-400 bg-red-50/40" : "border-gray-200 bg-white hover:border-gray-300"}`;

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-4 sm:p-6">
                <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden text-center p-6 sm:p-10 space-y-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-[var(--brand-maroon)] border border-amber-200">
                        <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--brand-maroon)]" />
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-xl sm:text-2xl font-bold text-[var(--brand-maroon)]">
                            Registered Successfully!
                        </h2>
                        <div className="inline-block px-3 py-1 bg-amber-100/80 text-amber-900 rounded-full text-xs font-semibold tracking-wide">
                            Pending for KYC verification
                        </div>
                        <p className="text-sm text-gray-600 font-light mt-3 max-w-md mx-auto leading-relaxed">
                            Thank you for completing your registration with Purnima Jeweller. Your document is currently under review by our compliance team for KYC verification.
                        </p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row gap-3">
                        <a
                            href="/"
                            className="flex-1 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-5 py-3 text-sm transition-colors cursor-pointer flex items-center justify-center"
                        >
                            Home
                        </a>
                        <a
                            href="/catalogue"
                            className="flex-1 rounded-xl bg-[var(--brand-maroon)] hover:bg-[var(--brand-maroon)]/90 text-white font-medium px-5 py-3 text-sm transition-colors cursor-pointer flex items-center justify-center shadow-md shadow-[var(--brand-maroon)]/20"
                        >
                            Collections
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-3 sm:p-6">
            <div className="w-full max-w-6xl rounded-2xl sm:rounded-3xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden">

                {/* Header */}
                <div className="relative bg-[var(--brand-maroon)] px-5 sm:px-8 py-8 sm:py-10 text-white overflow-hidden">
                    <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--brand-gold-1)]/20 blur-2xl" />
                    <div className="pointer-events-none absolute -left-10 -bottom-16 h-40 w-40 rounded-full bg-[var(--brand-gold-1)]/10 blur-2xl" />
                    <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-[var(--brand-gold-1)]">
                        Secure Registration
                    </p>
                    <h1 className="relative mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
                        Start Your Savings Journey
                    </h1>
                    <p className="relative mt-2 text-sm sm:text-base text-orange-100">
                        Complete your registration to start investing securely.
                    </p>
                </div>

                {/* Form */}
                <div className="p-4 sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8" noValidate>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

                            {/* ================= Personal Information ================= */}
                            <section className="rounded-2xl border border-gray-200 p-4 sm:p-6 transition-shadow hover:shadow-sm">
                                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2">
                                    <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
                                    Personal Information
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    <Field label="Full Name" required error={errors.name}>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Enter full name"
                                            className={inputClass("name")}
                                            value={form.name}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="Mobile Number" required error={errors.mobile}>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            placeholder="9876543210"
                                            className={inputClass("mobile")}
                                            value={form.mobile}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="Email" error={errors.email}>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="example@gmail.com"
                                            className={inputClass("email")}
                                            value={form.email}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="Date of Birth" error={errors.dob}>
                                        <input
                                            type="date"
                                            name="dob"
                                            className={inputClass("dob")}
                                            value={form.dob}
                                            onChange={handleChange}
                                        />
                                    </Field>
                                </div>
                            </section>

                            {/* ================= Address ================= */}
                            <section className="rounded-2xl border border-gray-200 p-4 sm:p-6 transition-shadow hover:shadow-sm">
                                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2">
                                    <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
                                    Address
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    <Field label="House / Plot No" required error={errors.houseNo}>
                                        <input
                                            type="text"
                                            name="houseNo"
                                            className={inputClass("houseNo")}
                                            value={form.houseNo}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="Street" required error={errors.street}>
                                        <input
                                            type="text"
                                            name="street"
                                            className={inputClass("street")}
                                            value={form.street}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="Landmark" error={errors.landmark}>
                                        <input
                                            type="text"
                                            name="landmark"
                                            className={inputClass("landmark")}
                                            value={form.landmark}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="City" required error={errors.city}>
                                        <input
                                            type="text"
                                            name="city"
                                            className={inputClass("city")}
                                            value={form.city}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="District" required error={errors.district}>
                                        <input
                                            type="text"
                                            name="district"
                                            className={inputClass("district")}
                                            value={form.district}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="State" required error={errors.state}>
                                        <select
                                            name="state"
                                            className={inputClass("state")}
                                            value={form.state}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select State</option>
                                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                                            <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                            <option value="Assam">Assam</option>
                                            <option value="Bihar">Bihar</option>
                                            <option value="Chhattisgarh">Chhattisgarh</option>
                                            <option value="Goa">Goa</option>
                                            <option value="Gujarat">Gujarat</option>
                                            <option value="Haryana">Haryana</option>
                                            <option value="Himachal Pradesh">Himachal Pradesh</option>
                                            <option value="Jharkhand">Jharkhand</option>
                                            <option value="Karnataka">Karnataka</option>
                                            <option value="Kerala">Kerala</option>
                                            <option value="Madhya Pradesh">Madhya Pradesh</option>
                                            <option value="Maharashtra">Maharashtra</option>
                                            <option value="Manipur">Manipur</option>
                                            <option value="Meghalaya">Meghalaya</option>
                                            <option value="Mizoram">Mizoram</option>
                                            <option value="Nagaland">Nagaland</option>
                                            <option value="Odisha">Odisha</option>
                                            <option value="Punjab">Punjab</option>
                                            <option value="Rajasthan">Rajasthan</option>
                                            <option value="Sikkim">Sikkim</option>
                                            <option value="Tamil Nadu">Tamil Nadu</option>
                                            <option value="Telangana">Telangana</option>
                                            <option value="Tripura">Tripura</option>
                                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                                            <option value="Uttarakhand">Uttarakhand</option>
                                            <option value="West Bengal">West Bengal</option>
                                            <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                                            <option value="Chandigarh">Chandigarh</option>
                                            <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                                            <option value="Delhi">Delhi</option>
                                            <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                                            <option value="Ladakh">Ladakh</option>
                                            <option value="Lakshadweep">Lakshadweep</option>
                                            <option value="Puducherry">Puducherry</option>
                                        </select>
                                    </Field>

                                    <Field label="Country" required error={errors.country}>
                                        <input
                                            type="text"
                                            name="country"
                                            value={form.country}
                                            readOnly
                                            className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-600"
                                        />
                                    </Field>

                                    <Field label="Pincode" required error={errors.pincode}>
                                        <input
                                            type="text"
                                            name="pincode"
                                            maxLength={6}
                                            className={inputClass("pincode")}
                                            value={form.pincode}
                                            onChange={handleChange}
                                        />
                                    </Field>
                                </div>
                            </section>

                            {/* ================= Government ID ================= */}
                            <section className="rounded-2xl border border-gray-200 p-4 sm:p-6 transition-shadow hover:shadow-sm">
                                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2">
                                    <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
                                    Government Proof
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    <Field label="ID Type" required error={errors.govIdType}>
                                        <select
                                            name="govIdType"
                                            className={inputClass("govIdType")}
                                            value={form.govIdType}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select ID</option>
                                            <option value="Aadhaar Card">Aadhaar Card</option>
                                            <option value="Pan Card">PAN Card</option>
                                            <option value="Driving License">Driving License</option>
                                            <option value="Passport">Passport</option>
                                            <option value="Voter ID">Voter ID</option>
                                        </select>
                                    </Field>
                                </div>

                                <div className="mt-6">
                                    <label className="block mb-2 text-sm font-medium text-gray-700">
                                        Upload Document <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        ref={fileref}
                                        type="file"
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />

                                    {!selectedFile ? (
                                        <div>
                                            <button
                                                type="button"
                                                onClick={() => fileref.current?.click()}
                                                className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-maroon)] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                                            >
                                                <Upload size={16} />
                                                Choose Document
                                            </button>
                                            <span className="mt-1.5 block text-xs text-gray-500">Maximum upload size: 5 MB</span>
                                        </div>
                                    ) : (
                                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gray-200 bg-gray-50 p-3">
                                            <div className="flex items-center gap-2 text-sm text-gray-700 min-w-0">
                                                <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                                                <span className="truncate">{(selectedFile as File).name}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-sm shrink-0">
                                                <button
                                                    type="button"
                                                    onClick={previewFile}
                                                    className="text-[var(--brand-maroon)] hover:underline"
                                                >
                                                    Preview
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={removeFile}
                                                    className="text-gray-400 hover:text-red-500"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* ================= Nominee ================= */}
                            <section className="rounded-2xl border border-gray-200 p-4 sm:p-6 transition-shadow hover:shadow-sm">
                                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2">
                                    <span className="h-5 w-1 rounded-full bg-[var(--brand-gold-1)]" />
                                    Nominee Details
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    <Field label="Nominee Name" error={errors.nomineeName}>
                                        <input
                                            type="text"
                                            name="nomineeName"
                                            className={inputClass("nomineeName")}
                                            value={form.nomineeName}
                                            onChange={handleChange}
                                        />
                                    </Field>

                                    <Field label="Relationship" error={errors.nomineeRelation}>
                                        <select
                                            name="nomineeRelation"
                                            className={inputClass("nomineeRelation")}
                                            value={form.nomineeRelation}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Relationship</option>
                                            <option value="father">Father</option>
                                            <option value="mother">Mother</option>
                                            <option value="brother">Brother</option>
                                            <option value="sister">Sister</option>
                                            <option value="spouse">Spouse</option>
                                            <option value="son">Son</option>
                                            <option value="daughter">Daughter</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </Field>

                                    <Field label="Nominee Mobile" error={errors.nomineeMobile}>
                                        <input
                                            type="tel"
                                            name="nomineeMobile"
                                            className={inputClass("nomineeMobile")}
                                            value={form.nomineeMobile}
                                            onChange={handleChange}
                                        />
                                    </Field>
                                </div>
                            </section>
                        </div>

                        {submitError && (
                            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {submitError}
                            </div>
                        )}

                        {/* ================= Submit ================= */}
                        <div className="flex flex-col sm:flex-row sm:justify-end sm:items-center gap-3">

                            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={agreeTerms}
                                    onChange={(e) => setAgreeTerms(e.target.checked)}
                                    className="h-4 w-4 accent-[var(--brand-maroon)] cursor-pointer shrink-0"
                                />

                                <span>I agree to the <a></a>Terms &amp; Conditions</span>
                            </label>

                            <button
                                type="submit"
                                disabled={submitting || !agreeTerms}
                                className="
            w-full
            sm:w-auto
            rounded-xl 
            bg-[var(--brand-maroon)] 
            px-8 
            py-3 
            text-white 
            font-semibold 
            shadow-lg 
            shadow-[var(--brand-maroon)]/20 
            transition-all 
            hover:-translate-y-0.5 
            hover:shadow-xl 
            disabled:opacity-60 
            disabled:hover:translate-y-0
        "
                            >
                                {submitting ? "Registering..." : "Register"}
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

/* =========================================================
   Reusable Field wrapper (label + error message)
   ========================================================= */

function Field({
    label,
    required,
    error,
    children,
}: {
    label: string;
    required?: boolean;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {children}
            {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
        </div>
    );
}