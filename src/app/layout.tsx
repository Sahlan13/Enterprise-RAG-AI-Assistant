import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes";
import { Navigation } from "@/components/navigation";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexus Query AI",
  description:
    "AI-powered company knowledge assistant — ask questions about policies, procedures, and internal documentation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorBackground:              "#0a0a0a",
          colorInputBackground:         "#141414",
          colorInputText:               "#ffffff",
          colorText:                    "#ffffff",
          colorTextSecondary:           "#d4d4d8",
          colorTextOnPrimaryBackground: "#000000",
          colorPrimary:                 "#C6FF3B",
          colorDanger:                  "#f87171",
          colorNeutral:                 "#ffffff",
          borderRadius:                 "0.75rem",
          fontFamily:                   "Roboto, sans-serif",
          fontSize:                     "15px",
        },
        elements: {
          card:
            "!bg-[#0a0a0a] border border-white/[0.12] shadow-2xl shadow-black/80 backdrop-blur-xl",
          headerTitle:            "!text-white font-bold text-xl",
          headerSubtitle:         "!text-zinc-300 text-sm",
          socialButtonsBlockButton:
            "!bg-white/[0.06] !border !border-white/[0.12] !text-white hover:!bg-white/[0.12] transition-colors",
          socialButtonsBlockButtonText: "!text-white font-medium",
          socialButtonsBlockButtonArrow: "!text-white",
          dividerLine:            "!bg-white/[0.12]",
          dividerText:            "!text-zinc-400",
          formFieldLabel:         "!text-zinc-200 font-medium text-sm",
          formFieldInput:
            "!bg-[#141414] !border !border-white/[0.15] !text-white placeholder:!text-zinc-500 focus:!border-[#C6FF3B] focus:!ring-1 focus:!ring-[#C6FF3B]/30 !rounded-xl",
          formButtonPrimary:
            "!bg-[#C6FF3B] !text-black font-semibold hover:!brightness-110 shadow-[0_0_20px_#C6FF3B30] transition-all !rounded-xl",
          footerActionText:       "!text-zinc-300",
          footerActionLink:       "!text-[#C6FF3B] hover:!text-[#d4ff6b] font-semibold",
          identityPreviewText:    "!text-white",
          identityPreviewEditButton: "!text-[#C6FF3B]",
          formFieldInputShowPasswordButton: "!text-zinc-400 hover:!text-white",
          otpCodeFieldInput:
            "!bg-[#141414] !border !border-white/[0.15] !text-white !rounded-xl",
          alertText:              "!text-zinc-200",
          formResendCodeLink:     "!text-[#C6FF3B]",
          logoBox:                "hidden",
          closeButton:            "!text-zinc-400 hover:!text-white",
        },
      }}
    >
      <html
        lang="en"
        className={`${roboto.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-full flex flex-col">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange={false}
          >
            <Navigation />
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
