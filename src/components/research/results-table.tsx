import { useId } from "react";

import type { ResultsTable as ResultsTableData } from "@/lib/research-data";
import { cn } from "@/lib/utils";

// A paper's results table, restyled for the site. The wrapper scrolls
// sideways on narrow screens, so it is focusable (and named after the
// caption) to keep that scroll reachable by keyboard.
export function ResultsTable({ table }: { table: ResultsTableData }) {
    const captionId = useId();

    return (
        <div
            role="region"
            aria-labelledby={captionId}
            tabIndex={0}
            className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5"
        >
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <caption
                    id={captionId}
                    className="border-b border-white/10 px-4 py-3 text-left font-mono text-xs text-slate-400"
                >
                    {table.caption}
                </caption>
                <thead>
                    <tr className="border-b border-white/10">
                        {table.columns.map((column, index) => (
                            <th
                                key={column}
                                scope="col"
                                className={cn(
                                    "px-4 py-2.5 font-mono text-xs font-normal text-slate-400",
                                    index > 0 && "text-right"
                                )}
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {table.rows.map(([header, ...cells], rowIndex) => {
                        const highlighted = rowIndex === table.highlightRow;
                        return (
                            <tr
                                key={header}
                                className={cn(
                                    "border-b border-white/5 last:border-b-0",
                                    highlighted && "bg-emerald-400/10"
                                )}
                            >
                                <th
                                    scope="row"
                                    className={cn(
                                        "px-4 py-2.5 font-normal",
                                        highlighted ? "text-white" : "text-slate-300"
                                    )}
                                >
                                    {header}
                                    {highlighted && table.highlightLabel && (
                                        <span className="ml-2 rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                                            {table.highlightLabel}
                                        </span>
                                    )}
                                </th>
                                {cells.map((cell, cellIndex) => (
                                    <td
                                        key={cellIndex}
                                        className={cn(
                                            "px-4 py-2.5 text-right font-mono text-xs tabular-nums",
                                            highlighted ? "text-white" : "text-slate-300"
                                        )}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            {table.note && (
                <p className="border-t border-white/10 px-4 py-2.5 font-mono text-xs text-slate-400">
                    {table.note}
                </p>
            )}
        </div>
    );
}
