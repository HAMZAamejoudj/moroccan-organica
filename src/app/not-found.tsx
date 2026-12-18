import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export default function RootNotFound() {
    return (
        <html lang="en">
            <body className="min-h-screen bg-[#f8f7f3] text-[#14332a] antialiased flex flex-col">
                <header className="bg-[#14332a] text-white py-4 px-6 border-b border-white/10">
                    <div className="max-w-6xl mx-auto flex items-center justify-between">
                        <Link prefetch={false} href="/" className="flex items-center">
                            <Image
                                src="/images/logo.webp"
                                alt="Moroccan Organica"
                                width={160}
                                height={48}
                                className="h-10 w-auto object-contain"
                                priority
                            />
                        </Link>
                        <nav className="flex items-center gap-5 text-sm font-medium">
                            <Link prefetch={false} href="/" className="hover:text-[#F9E28B] transition-colors">Home</Link>
                            <Link prefetch={false} href="/shop" className="hover:text-[#F9E28B] transition-colors">Shop</Link>
                            <Link prefetch={false} href="/wholesale-of-moroccan-skincare" className="hover:text-[#F9E28B] transition-colors">Wholesale</Link>
                            <Link prefetch={false} href="/blog" className="hover:text-[#F9E28B] transition-colors">Blog</Link>
                            <Link prefetch={false} href="/contact" className="hover:text-[#F9E28B] transition-colors">Contact</Link>
                        </nav>
                    </div>
                </header>

                <main className="flex-1 flex items-center justify-center px-6 py-20">
                    <div className="max-w-xl text-center space-y-6">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#b87717]/10 text-[#b87717] text-xs font-bold tracking-widest uppercase">
                            Error 404
                        </span>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#14332a]">
                            Page Not Found
                        </h1>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                            The page you are looking for may have been moved, renamed, or no longer exists. Explore our certified organic Moroccan beauty products below.
                        </p>
                        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                            <Link prefetch={false}
                                href="/"
                                className="px-8 py-3.5 rounded-full bg-[#14332a] text-white font-semibold hover:bg-[#1d4a3d] transition-colors"
                            >
                                Return Home
                            </Link>
                            <Link prefetch={false}
                                href="/shop"
                                className="px-8 py-3.5 rounded-full border border-[#14332a]/20 bg-white text-[#14332a] font-semibold hover:border-[#14332a] transition-colors"
                            >
                                Visit Shop
                            </Link>
                            <Link prefetch={false}
                                href="/blog"
                                className="px-8 py-3.5 rounded-full border border-[#14332a]/20 bg-white text-[#14332a] font-semibold hover:border-[#14332a] transition-colors"
                            >
                                Read Blog
                            </Link>
                            <Link prefetch={false}
                                href="/contact"
                                className="px-8 py-3.5 rounded-full border border-[#14332a]/20 bg-white text-[#14332a] font-semibold hover:border-[#14332a] transition-colors"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </main>
            </body>
        </html>
    );
}
