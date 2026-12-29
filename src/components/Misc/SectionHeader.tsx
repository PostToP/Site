export default function SectionHeader({title, children}: {title: string; children?: React.ReactNode}) {
    return (
        <div className="mt-[72px] mb-4 flex items-center justify-between gap-4">
            <h2 className="text-2xl leading-tight font-semibold tracking-[-0.03em]">{title}</h2>
            {children && (
                <div className="flex items-center gap-4 text-[13px] whitespace-nowrap text-text-secondary">
                    {children}
                </div>
            )}
        </div>
    );
}
