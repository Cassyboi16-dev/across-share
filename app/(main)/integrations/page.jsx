import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaPinterestP,
    FaSnapchat,
    FaThreads,
    FaTiktok,
    FaWhatsapp,
    FaXTwitter,
    FaYoutube,
} from "react-icons/fa6";

export default function Integrations() {
    const integrations = [
        { label: "Instagram", url: "https://www.instagram.com", Icon: FaInstagram, color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" },
        { label: "Facebook", url: "https://www.facebook.com", Icon: FaFacebookF, color: "bg-[#1877F2]" },
        { label: "X", url: "https://x.com", Icon: FaXTwitter, color: "bg-black" },
        { label: "LinkedIn", url: "https://www.linkedin.com", Icon: FaLinkedinIn, color: "bg-[#0A66C2]" },
        { label: "YouTube", url: "https://www.youtube.com", Icon: FaYoutube, color: "bg-[#FF0000]" },
        { label: "TikTok", url: "https://www.tiktok.com", Icon: FaTiktok, color: "bg-black" },
        { label: "Pinterest", url: "https://www.pinterest.com", Icon: FaPinterestP, color: "bg-[#E60023]" },
        { label: "Threads", url: "https://www.threads.net", Icon: FaThreads, color: "bg-black" },
        { label: "Snapchat", url: "https://www.snapchat.com", Icon: FaSnapchat, color: "bg-[#FFFC00]", iconText: "text-black" },
        { label: "WhatsApp", url: "https://www.whatsapp.com", Icon: FaWhatsapp, color: "bg-[#25D366]" },
    ];

    return (
        <main className="min-h-dvh px-4 py-8 sm:px-6 lg:px-8 bg-green-600">
            <div className="mx-auto grid w-full max-w-8xl grid-cols-2 gap-4 xl:grid-cols-4">
                {integrations.map(({ label, url, Icon, color, iconText = "text-white" }) => (
                    <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-64 flex-col items-center justify-center gap-5 rounded-2xl border border-black/10 bg-[#ffffff] p-5 text-center transition-shadow hover:border-3 hover:border-lime-400"
                    >
                        <span className={`flex size-16 items-center justify-center rounded-full text-3xl ${iconText} ${color}`}>
                            <Icon aria-hidden="true" />
                        </span>
                        <h2 className="text-xl font-semibold text-black">{label}</h2>
                        <span className="text-sm text-black">Visit {label}</span>
                    </a>
                ))}
            </div>
        </main>
    );
}