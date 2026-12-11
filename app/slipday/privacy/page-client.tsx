/* eslint-disable react/no-unescaped-entities */
"use client";

import { PageShell } from "@/components/PageShell";
import { useLang } from "@/components/LangProvider";
import type { Lang } from "@/components/Nav";
import type { ReactNode } from "react";

const EFFECTIVE_DATE = "11 tháng 12, 2026";
const EFFECTIVE_DATE_EN = "December 11, 2026";

const COPY: Record<
  Lang,
  {
    title: string;
    updated: string;
    sections: Array<{ h: string; body: ReactNode }>;
  }
> = {
  vi: {
    title: "Quyền riêng tư của Slipday",
    updated: `Hiệu lực từ ${EFFECTIVE_DATE}`,
    sections: [
      {
        h: "1. Tóm tắt",
        body: (
          <>
            <p>
              Ứng dụng: Slipday (Android, gói xyz.vochi.slipday). Slipday in một tờ biên lai thời gian bạn dùng điện thoại trong giờ làm bạn đặt. Lịch sử sử dụng nằm trên điện thoại của bạn. Chúng tôi không có tài khoản và không có máy chủ, nên không bao giờ nhận được dữ liệu đó. Ứng dụng không có quảng cáo, không có công cụ phân tích hay theo dõi nào, nên không dữ liệu nào rời khỏi điện thoại trừ khi bạn tự chia sẻ biên lai.
            </p>
          </>
        ),
      },
      {
        h: "2. Ứng dụng đọc và lưu gì trên điện thoại của bạn",
        body: (
          <>
            <ul className="list-disc space-y-1 pl-5">
              <li><strong>Thống kê sử dụng ứng dụng.</strong> Bạn dùng ứng dụng nào, vào lúc nào. Android tự lưu các thống kê này. Slipday chỉ đọc sau khi bạn bật quyền truy cập dữ liệu sử dụng trong Cài đặt, và chỉ để làm biên lai.</li>
              <li><strong>Mức pin.</strong> Ghi lại mỗi 15 phút, ngay trên điện thoại, để in lên biên lai.</li>
              <li><strong>Thông tin bạn tự nhập.</strong> Tên, tên công ty, mức lương, giờ làm và các hoạt động bạn khai thêm. Tất cả đều không bắt buộc.</li>
              <li><strong>Các biên lai đã lưu và dấu bạn vẽ lên đó.</strong></li>
            </ul>
            <p>Tất cả chỉ lưu trên điện thoại của bạn, không gửi cho chúng tôi hay cho ai khác.</p>
          </>
        ),
      },
      {
        h: "3. Chia sẻ biên lai",
        body: (
          <p>Khi bạn bấm Chia sẻ hoặc Lưu, ứng dụng tạo một ảnh biên lai. Ảnh chia sẻ chỉ đi tới ứng dụng bạn chọn, ví dụ ứng dụng nhắn tin. Không có gì được chia sẻ tự động.</p>
        ),
      },
      {
        h: "4. Thông báo",
        body: (
          <p>Nếu bạn bật "Nhắc hằng ngày", điện thoại sẽ hiện thông báo vào giờ bạn chọn. Lịch nhắc đặt ngay trên điện thoại, không qua máy chủ.</p>
        ),
      },
      {
        h: "5. Xóa dữ liệu",
        body: (
          <p>Ứng dụng không có tài khoản nào để xóa. Gỡ Slipday sẽ xóa toàn bộ dữ liệu ứng dụng đã lưu. Bạn cũng có thể xóa từng biên lai đã lưu ngay trong ứng dụng.</p>
        ),
      },
      {
        h: "6. Bảo mật",
        body: (
          <p>Dữ liệu của bạn không bao giờ rời khỏi điện thoại, nên chúng tôi không lưu và không thể làm lộ dữ liệu đó.</p>
        ),
      },
      {
        h: "7. Trẻ em",
        body: (
          <p>Slipday không hướng tới trẻ em.</p>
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
    title: "Slipday privacy policy",
    updated: `Effective ${EFFECTIVE_DATE_EN}`,
    sections: [
      {
        h: "1. Short version",
        body: (
          <p>App: Slipday (Android, package xyz.vochi.slipday). Slipday prints a receipt of your phone time during the work hours you set. Your usage history stays on your phone. We have no account system and no server, so we never receive it. The app has no ads, no analytics and no tracking SDK, so no data leaves your phone unless you share a receipt yourself.</p>
        ),
      },
      {
        h: "2. What the app reads and keeps on your phone",
        body: (
          <>
            <ul className="list-disc space-y-1 pl-5">
              <li><strong>App usage statistics.</strong> Which apps you used and when. Android keeps these statistics. Slipday reads them only after you turn on usage access for it in Settings, and only to build your receipt.</li>
              <li><strong>Battery level.</strong> Recorded every 15 minutes, on your phone, to show on the receipt.</li>
              <li><strong>What you type in.</strong> Your name, company name, salary band, work hours and activities you add by hand. These are all optional.</li>
              <li><strong>Saved receipts and their marks.</strong></li>
            </ul>
            <p>All of this is stored only on your phone. None of it is sent to us or to anyone else.</p>
          </>
        ),
      },
      {
        h: "3. Sharing a receipt",
        body: (
          <p>When you tap Share or Save, the app makes an image of the receipt. A shared image goes only to the app you pick, such as a messenger. Nothing is shared automatically.</p>
        ),
      },
      {
        h: "4. Notifications",
        body: (
          <p>If you turn on the daily reminder, the phone shows a notification at the time you choose. The reminder is scheduled on the phone, not by a server.</p>
        ),
      },
      {
        h: "5. Deleting your data",
        body: (
          <p>There is no account to delete. Uninstalling Slipday removes everything it stored. You can also remove a single saved receipt inside the app.</p>
        ),
      },
      {
        h: "6. Security",
        body: (
          <p>Your data never leaves the phone, so there is nothing for us to store or lose.</p>
        ),
      },
      {
        h: "7. Children",
        body: (
          <p>Slipday is not directed at children.</p>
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

export default function SlipdayPrivacyPage() {
  return <PageShell>{() => <SlipdayPrivacyContent />}</PageShell>;
}

function SlipdayPrivacyContent() {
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
