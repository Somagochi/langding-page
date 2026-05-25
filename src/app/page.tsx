export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7fbef] text-[#20351f]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-5 py-6">
        <header className="flex items-center justify-between">
          <div className="text-xl font-black">포착팜</div>
          <a
            className="rounded-[8px] bg-[#2f7d45] px-4 py-2 text-sm font-black text-white"
            href="mailto:hello@pochakfarm.com?subject=포착팜 출시 알림 신청"
          >
            출시 알림 받기
          </a>
        </header>

        <section className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-black text-[#4f8d45]">
              사진 기반 픽셀 농장
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.08] sm:text-6xl">
              찍은 동물이
              <br />
              픽셀 친구가 되어
              <br />내 농장에 들어와요
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#52624d] sm:text-lg">
              동물 사진을 올리면 특징을 살린 픽셀 스프라이트로 바뀌고,
              내 농장에 입주합니다. 모은 친구들을 배치하고 농장을 꾸미는
              작은 힐링 서비스입니다.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="rounded-[8px] bg-[#2f7d45] px-5 py-3 text-sm font-black text-white"
                href="mailto:hello@pochakfarm.com?subject=포착팜 출시 알림 신청"
              >
                출시 알림 받기
              </a>
              <span className="rounded-[8px] border border-[#c7d9b8] bg-white px-5 py-3 text-sm font-black text-[#2f4a2d]">
                MVP 준비 중
              </span>
            </div>
          </div>

          <div className="rounded-[8px] border border-[#d9e8c8] bg-white p-4 shadow-xl shadow-[#3c5f2b]/10">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
              <PreviewCard label="사진">
                <div className="relative h-32 overflow-hidden rounded-[6px] bg-[#b78952]">
                  <div className="absolute bottom-6 left-7 h-16 w-24 rounded-[45%] bg-[#f2ead0] shadow-[24px_-16px_0_#f6f0dc]" />
                  <div className="absolute right-9 top-8 h-12 w-12 rounded-full bg-[#f8f1dd]" />
                  <div className="absolute right-12 top-12 h-2 w-2 rounded-full bg-[#181818]" />
                  <div className="absolute right-6 top-5 h-14 w-8 rounded-full bg-[#f5edd9]" />
                </div>
              </PreviewCard>
              <Arrow />
              <PreviewCard label="스프라이트">
                <div className="flex h-32 items-center justify-center rounded-[6px] bg-[#dcefd0]">
                  <PixelDog />
                </div>
              </PreviewCard>
              <Arrow />
              <PreviewCard label="농장 입주">
                <div className="relative h-32 overflow-hidden rounded-[6px] bg-[#8bc34a] bg-[linear-gradient(#72a93a_1px,transparent_1px),linear-gradient(90deg,#72a93a_1px,transparent_1px)] bg-[size:28px_28px]">
                  <PixelDog className="absolute bottom-6 left-8 h-16 w-16" />
                  <div className="absolute bottom-5 right-7 h-5 w-5 rounded-full bg-[#ffcf62]" />
                  <div className="absolute right-12 top-8 h-8 w-7 bg-[#7f5a38]" />
                </div>
              </PreviewCard>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function PreviewCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[8px] bg-[#f9fbf5] p-2">
      {children}
      <p className="mt-2 text-[11px] font-black text-[#5b6b4c]">{label}</p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="hidden text-2xl font-black text-[#4f8d45] sm:block">→</div>
  );
}

function PixelDog({ className = "h-20 w-20" }: { className?: string }) {
  const cells = [
    "",
    "",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "",
    "bg-[#fff4d7]",
    "bg-[#e6d5aa]",
    "bg-[#fff4d7]",
    "bg-[#111]",
    "bg-[#fff4d7]",
    "bg-[#111]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "bg-[#2d2520]",
    "bg-[#2d2520]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "bg-[#e6d5aa]",
    "bg-[#e6d5aa]",
    "bg-[#fff4d7]",
    "bg-[#fff4d7]",
    "",
    "",
    "bg-[#6f5136]",
    "",
    "",
    "",
    "bg-[#6f5136]",
    "",
    "",
  ];

  return (
    <div className={`grid grid-cols-8 grid-rows-5 gap-[2px] ${className}`}>
      {cells.map((cell, index) => (
        <span key={index} className={cell || "bg-transparent"} />
      ))}
    </div>
  );
}
