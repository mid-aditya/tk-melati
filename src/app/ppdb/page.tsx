import { prisma } from "@/lib/prisma";
import type { ReactNode } from "react";
import PageHeader from "@/components/PageHeader";

export const dynamic = "force-dynamic";

const FALLBACK =
  "TK Melati membuka pendaftaran siswa baru untuk tahun ajaran 2025/2026. Kami menerima anak-anak usia 4–6 tahun untuk bergabung bersama kami.\n\nPersyaratan:\n- Fotokopi Akta Kelahiran\n- Fotokopi Kartu Keluarga\n- Pas foto 3×4 (2 lembar)\n- Mengisi formulir pendaftaran\n\nAlur pendaftaran:\n1. Mengambil dan mengisi formulir pendaftaran\n2. Melengkapi berkas persyaratan\n3. Verifikasi berkas oleh panitia\n4. Pengumuman hasil seleksi\n\nUntuk informasi lebih lanjut, silakan hubungi kami melalui telepon atau WhatsApp.";

function renderBody(body: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  body.split("\n\n").forEach((block, bi) => {
    const lines = block
      .split("\n")
      .map((l) => l.trimEnd())
      .filter((l) => l.trim() !== "");

    let list: { type: "ul" | "ol"; lines: string[] } | null = null;

    const flush = () => {
      if (!list) return;
      const items = list.lines.map((l, i) => (
        <li key={i}>{list!.type === "ul" ? l.slice(2) : l.replace(/^\d+\.\s/, "")}</li>
      ));
      nodes.push(
        list.type === "ul" ? (
          <ul key={`${bi}-ul`} className="mb-4 list-inside list-disc space-y-1.5">
            {items}
          </ul>
        ) : (
          <ol key={`${bi}-ol`} className="mb-4 list-inside list-decimal space-y-1.5">
            {items}
          </ol>
        )
      );
      list = null;
    };

    for (const line of lines) {
      if (line.startsWith("- ")) {
        if (list?.type !== "ul") {
          flush();
          list = { type: "ul", lines: [] };
        }
        list.lines.push(line);
      } else if (/^\d+\.\s/.test(line)) {
        if (list?.type !== "ol") {
          flush();
          list = { type: "ol", lines: [] };
        }
        list.lines.push(line);
      } else {
        flush();
        nodes.push(<p key={`${bi}-${nodes.length}`} className="mb-4">{line}</p>);
      }
    }
    flush();
  });
  return nodes;
}

export default async function PPDBPage() {
  const [block, config] = await Promise.all([
    prisma.contentBlock.findUnique({ where: { key: "ppdb" } }),
    prisma.siteConfig.findFirst(),
  ]);
  const body = block?.body || FALLBACK;
  const whatsapp = config?.whatsapp || "6289673348218";

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
      <PageHeader
        eyebrow="PSB"
        title="Penerimaan Siswa Baru"
        description="Tahun ajaran 2025/2026"
      />
      <div className="max-w-3xl mx-auto">
        <div className="paper-card p-6 md:p-8">
          <div className="article-body">{renderBody(body)}</div>
        </div>
        <div className="mt-8 text-center">
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker-btn rounded-xl bg-berry px-8 py-3 text-white"
          >
            Daftar via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
