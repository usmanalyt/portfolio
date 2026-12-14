"use client";

import React, { useState } from "react";
import { Check, Download, Printer } from "lucide-react";
import { buildResumeTextExport } from "@/lib/js/portfolio-helpers";

/**
 * Interactive React.js (.jsx) CV Export & Print Control.
 * Exports Usman's verified CV data as a clean plain-text file or invokes
 * the executive @media print stylesheet.
 */
export function ResumeDownloadButton({
  profile,
  experience,
  projects,
  education,
  credentials,
  skillGroups,
  showPrint = true,
}) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const content = buildResumeTextExport({
      profile,
      experience,
      projects,
      education,
      credentials,
      skillGroups,
    });

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Usman_Usman_Abubakar_CV.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      data-print-hidden="true"
      className="inline-flex flex-wrap items-center gap-2.5"
    >
      <button
        type="button"
        onClick={handleDownload}
        className="kai-button px-4 py-2.5 text-xs sm:text-sm"
      >
        {downloaded ? (
          <>
            <Check className="h-4 w-4" />
            CV Exported
          </>
        ) : (
          <>
            <Download className="h-4 w-4" />
            Export CV (.txt)
          </>
        )}
      </button>

      {showPrint && (
        <button
          type="button"
          onClick={handlePrint}
          className="kai-button-ghost px-4 py-2.5 text-xs sm:text-sm"
        >
          <Printer className="h-4 w-4" />
          Print Resume
        </button>
      )}
    </div>
  );
}
