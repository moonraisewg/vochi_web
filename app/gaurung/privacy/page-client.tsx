/* eslint-disable react/no-unescaped-entities */
"use client";

import { PageShell } from "@/components/PageShell";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/components/Nav";
import type { ReactNode } from "react";

const EFFECTIVE_DATE = "28 tháng 12, 2026";
const EFFECTIVE_DATE_EN = "December 28, 2026";

const COPY: Record<
  Lang,
  {
    title: string;
    updated: string;
    sections: Array<{ h: string; body: ReactNode }>;
  }
> = {
  vi: {
    title: "Quyền riêng tư của Gấu Rừng",
    updated: `Hiệu lực từ ${EFFECTIVE_DATE}`,
    sections: [
      {
        h: "1. Tóm tắt",
        body: (
          <p>
            Ứng dụng: Gấu Rừng (Android, gói com.indiegame.gaurung), trò chơi giải đố nhẹ nhàng. Game không có quảng cáo, không có mua trong ứng dụng và không có công cụ phân tích hay theo dõi. Chỉ bảng xếp hạng dùng mạng.
          </p>
        ),
      },
      {
        h: "2. Dữ liệu gửi đi (chỉ cho bảng xếp hạng)",
        body: (
          <>
            <p>Để hiện bảng xếp hạng, game đăng nhập ẩn danh vào Unity Gaming Services và gửi:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li><strong>ID người chơi ẩn danh</strong> do Unity tạo ra, không gắn với tên thật hay email của bạn.</li>
              <li><strong>Tên hiển thị</strong> do game tự sinh, bạn có thể đổi trong game.</li>
              <li><strong>Điểm</strong> (số màn đã qua).</li>
            </ul>
            <p>Unity Technologies xử lý dữ liệu này với vai trò nhà cung cấp dịch vụ cho chúng tôi. Nếu không có mạng, game vẫn chơi được và bảng xếp hạng hiện "Offline".</p>
          </>
        ),
      },
      {
        h: "3. Dữ liệu chỉ lưu trên điện thoại",
        body: (
          <p>Màn đang chơi, xu, mạng, điểm danh, nhiệm vụ và cài đặt chỉ lưu trên điện thoại của bạn, không gửi cho chúng tôi.</p>
        ),
      },
      {
        h: "4. Những gì game không làm",
        body: (
          <p>Không quảng cáo và không dùng mã định danh quảng cáo. Không thanh toán. Không đọc vị trí, danh bạ, ảnh, camera, micro hay tệp của bạn.</p>
        ),
      },
      {
        h: "5. Quyền trên Android",
        body: (
          <p>Internet (chỉ cho bảng xếp hạng) và rung (tùy chọn trong cài đặt).</p>
        ),
      },
      {
        h: "6. Xóa dữ liệu",
        body: (
          <p>Gỡ game sẽ xóa dữ liệu lưu trên điện thoại. Để xóa mục của bạn khỏi bảng xếp hạng, gửi email cho chúng tôi kèm tên hiển thị trên bảng.</p>
        ),
      },
      {
        h: "7. Trẻ em",
        body: (
          <p>Gấu Rừng không hỏi hay thu thập thông tin cá nhân của bất kỳ ai, kể cả trẻ em.</p>
        ),
      },
      {
        h: "8. Thay đổi",
        body: (
          <p>Nếu chính sách này thay đổi, chúng tôi sẽ cập nhật trang này và ngày hiệu lực.</p>
        ),
      },
      {
        h: "9. Liên hệ",
        body: (
          <p>Câu hỏi về quyền riêng tư: <a className="underline" href="mailto:hi@vochi.xyz">hi@vochi.xyz</a></p>
        ),
      },
    ],
  },
  en: {
    title: "Gau Rung privacy policy",
    updated: `Effective ${EFFECTIVE_DATE_EN}`,
    sections: [
      {
        h: "1. Short version",
        body: (
          <p>
            App: Gau Rung (Android, package com.indiegame.gaurung), a cozy puzzle game. The game has no ads, no in-app purchases and no analytics or tracking. Only the leaderboard uses the network.
          </p>
        ),
      },
      {
        h: "2. Data sent (leaderboard only)",
        body: (
          <>
            <p>To show the leaderboard, the game signs you in anonymously to Unity Gaming Services and sends:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li><strong>An anonymous player ID</strong> created by Unity. It is not linked to your real name or email.</li>
              <li><strong>A display name</strong> the game generates for you; you can change it in the game.</li>
              <li><strong>Your score</strong> (levels cleared).</li>
            </ul>
            <p>Unity Technologies processes this data as our service provider. Without a connection the game still plays and the leaderboard shows "Offline".</p>
          </>
        ),
      },
      {
        h: "3. Data kept only on your phone",
        body: (
          <p>Your current level, coins, lives, check-in, quests and settings are stored only on your phone. They are not sent to us.</p>
        ),
      },
      {
        h: "4. What the game does not do",
        body: (
          <p>No ads and no advertising ID. No payments. It does not read your location, contacts, photos, camera, microphone or files.</p>
        ),
      },
      {
        h: "5. Android permissions",
        body: (
          <p>Internet (leaderboard only) and vibration (optional, in settings).</p>
        ),
      },
      {
        h: "6. Deleting your data",
        body: (
          <p>Uninstalling the game removes what it stored on the phone. To remove your leaderboard entry, email us with the display name shown on the board.</p>
        ),
      },
      {
        h: "7. Children",
        body: (
          <p>Gau Rung does not ask for or collect personal information from anyone, children included.</p>
        ),
      },
      {
        h: "8. Changes",
        body: (
          <p>If this policy changes, we will update this page and its effective date.</p>
        ),
      },
      {
        h: "9. Contact",
        body: (
          <p>Questions about privacy: <a className="underline" href="mailto:hi@vochi.xyz">hi@vochi.xyz</a></p>
        ),
      },
    ],
  },
};

export default function GauRungPrivacyPage() {
  return <PageShell>{() => <GauRungPrivacyContent />}</PageShell>;
}

function GauRungPrivacyContent() {
  const { lang } = useLang();
  const t = COPY[lang];
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <h1 className="font-display text-[34px] leading-[1.05] tracking-tight md:text-[64px] md:leading-[1.02]">
          {t.title}
        </h1>
        <p className="mt-3 text-[13px] text-[var(--color-ink-muted)] font-mono uppercase tracking-[0.14em]">
          {t.updated}
        </p>
        <div className="mt-10 max-w-[760px] space-y-10 text-[15px] leading-[1.7] text-[var(--color-ink-soft)]">
          {t.sections.map((s, i) => (
            <section key={i} className="space-y-3">
              <h2 className="font-display text-[22px] tracking-tight text-[var(--color-ink)]">
                {s.h}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
