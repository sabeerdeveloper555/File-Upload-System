import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowLeft,
  faFileCircleQuestion,
} from "@fortawesome/free-solid-svg-icons";

const NotFoundPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F5F2] px-4">

      <div className="w-full max-w-lg text-center">

        {/* Icon */}

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-zinc-900 shadow-sm">

          <FontAwesomeIcon
            icon={faFileCircleQuestion}
            className="text-3xl text-white"
          />

        </div>

        {/* 404 */}

        <p className="mt-7 text-7xl font-bold tracking-tight text-zinc-900">
          404
        </p>

        {/* Heading */}

        <h1 className="mt-4 text-2xl font-bold text-zinc-900">
          Page Not Found
        </h1>

        {/* Description */}

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-500">
          Sorry, the page you're looking for doesn't exist
          or may have been moved.
        </p>

        {/* Back Button */}

        <Link
          to="/file-upload"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 font-medium text-white transition hover:bg-zinc-800"
        >
          <FontAwesomeIcon
            icon={faArrowLeft}
          />

          Back to File Upload
        </Link>

      </div>

    </main>
  );
};

export default NotFoundPage;