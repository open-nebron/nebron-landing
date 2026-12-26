import DownloadsClient from "@/components/DownloadsClient";

export const metadata = {
  title: "Download Nebron — Web, Android, Windows, Linux & macOS",
  description:
    "Download Nebron for Windows (.exe, .msi), Linux (.deb, .AppImage, .rpm), macOS (.dmg), Android (.apk), or launch the Web App instantly.",
};

export default function DownloadsPage() {
  return <DownloadsClient />;
}
