"use client";

import { useState, useRef } from "react";

export default function Register() {
    const [name, setName] = useState('')
    const [mobile, setMobile] = useState('')
    const [address, setAddress] = useState('')
    const [govIdType, setGovIdType] = useState('')
    const [selectedFile, setSelectedFile] = useState<File | string>('')
    const fileref = useRef(null)

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        try {
            // Create form data for file upload
            const formData = new FormData();

            formData.append("name", name);
            console.log('name', name)
            formData.append("mobile", mobile);
            formData.append("address", address);
            formData.append("govIdType", govIdType);
            formData.append("document", selectedFile);
            console.log('check 1')
            const response = await fetch(
                "http://localhost:3005/api/v1/register",
                {
                    method: "POST",
                    body: formData,
                }
            );
            console.log('check 2')
            const data = await response.json();
            console.log(data)
            console.log('check 3')

            if (data.success) {
                console.log('form data is ', formData)
                // alert("Registration successful");
                formData.forEach((value, key) => {
                    console.log(key, value);
                });

                // console.log(data);

                // Optional reset
                setName("");
                setMobile("");
                setAddress("");
                setGovIdType("");
                setSelectedFile('');
            } else {
                alert("Something went wrong");
            }
        } catch (error) {
            console.error(error);

            alert("Server error");
        }
    };
    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
            <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden">

                {/* Header */}
                <div className="bg-[var(--brand-maroon)] px-8 py-10 text-white">
                    <h1 className="text-3xl font-bold">
                        Investment Scheme Registration
                    </h1>

                    <p className="mt-2 text-orange-100">
                        Complete your registration to start investing securely.
                    </p>
                </div>

                {/* Form */}
                <div className="p-8">
                    <form className="space-y-6" onSubmit={handleSubmit}>

                        {/* Full Name */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        {/* Mobile Number */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Mobile Number
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter mobile number"
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Address
                            </label>

                            <textarea
                                rows={4}
                                placeholder="Enter your address"
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>

                        {/* Government Proof Selection */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Government ID Proof
                            </label>

                            <select
                                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                value={govIdType}
                                onChange={(e) => setGovIdType(e.target.value)}
                            >
                                <option>Select ID Proof</option>
                                <option>Aadhaar Card</option>
                                <option>PAN Card</option>
                                <option>Passport</option>
                                <option>Driving License</option>
                                <option>Voter ID</option>
                            </select>
                        </div>

                        {/* Upload File */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Upload Document
                            </label>

                            <div className="rounded-2xl border-2 border-dashed border-orange-200 p-6 text-center hover:bg-orange-50 transition">
                                <input
                                    ref={fileref}
                                    type="file"
                                    className="w-full cursor-pointer"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files.length > 0) {
                                            setSelectedFile(e.target.files[0]);
                                        }
                                    }}

                                />
                                <p className="mt-3 text-sm text-gray-500">
                                    Upload your selected government proof document
                                </p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full rounded-2xl bg-brand py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-brand hover:shadow-orange-200"
                        >
                            Register Now
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}