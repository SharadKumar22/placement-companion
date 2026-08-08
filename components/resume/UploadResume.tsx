import { FileUp } from "lucide-react";
import { uploadResumeInfo } from "@/lib/mock/resume";
import PageCard from "@/components/ui/PageCard";

export default function UploadResume() {
  return (
    <PageCard>
      <h2 className="text-lg font-semibold">
        Upload Resume
      </h2>

      <div className="mt-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center">

        <FileUp className="h-10 w-10 text-muted-foreground" />

        <p className="mt-4 font-medium">
          Drag & Drop your resume
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          or
        </p>

        <button className="mt-4 rounded-lg border px-4 py-2 text-sm font-medium transition hover:bg-muted">
          Browse Files
        </button>

        <p className="mt-4 text-xs text-muted-foreground">
          {uploadResumeInfo.supportedFormats} • Max {uploadResumeInfo.maxSize}
        </p>

      </div>
    </PageCard>
  );
}