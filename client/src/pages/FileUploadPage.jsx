import FileUploader from "../components/FileUploader";
import ThemeToggle from "../components/ThemeToggle";

const FileUploadPage = () => {
  return (
    <main className="min-h-screen bg-[#F5F5F2] px-4 py-8 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-5xl">

        {/* Header Top */}

        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        {/* Page Header */}

        <div className="mb-10 text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600 dark:text-green-400">
            Week 4 • Full Stack Web Development
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            File Upload System
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:text-base">
            Upload images and documents securely with a
            simple, fast and elegant upload experience.
          </p>

        </div>

        {/* Upload Component */}

        <FileUploader />

        {/* Footer */}

        <div className="mt-8 text-center">

          <p className="text-xs text-zinc-400 dark:text-zinc-600">
            Secure local file storage • Maximum file size 5 MB
          </p>

        </div>

      </div>

    </main>
  );
};

export default FileUploadPage;