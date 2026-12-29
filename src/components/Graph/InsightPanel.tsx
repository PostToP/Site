export default function InsightPanel({
    title,
    aside,
    fact,
    factCaption,
    children,
}: {
    title: string;
    aside: string;
    fact: string;
    factCaption: string;
    children: React.ReactNode;
}) {
    return (
        <section className="glass px-[22px] py-5">
            <h3 className="mb-4 flex items-baseline justify-between text-[15px] leading-tight font-semibold">
                {title}
                <span className="text-[13px] font-normal text-text-secondary">{aside}</span>
            </h3>
            <div className="mb-4 flex flex-col gap-0.5">
                <b className="text-[32px] leading-none font-semibold tracking-[-0.03em]">{fact}</b>
                <span className="text-[13px] text-text-secondary">{factCaption}</span>
            </div>
            {children}
        </section>
    );
}
