import { useRef, useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCloudArrowUp,
  faXmark,
  faFile,
  faImage,
  faFilePdf,
  faCheck,
  faArrowUpFromBracket,
  faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";

import toast from "react-hot-toast";

import { uploadFile } from "../services/uploadService";

const API_URL = import.meta.env.VITE_API_URL;

const FileUploader = () => {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [dragActive, setDragActive] = useState(false);

  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);

  const [uploadedFile, setUploadedFile] = useState(null);
  const [error, setError] = useState("");

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "application/pdf",
  ];

  // ==========================================
  // Validate File
  // ==========================================

  const validateFile = (file) => {
    if (!allowedTypes.includes(file.type)) {
      const message =
        "Invalid file type. JPG, PNG, WEBP, GIF and PDF are allowed.";

      setError(message);
      toast.error(message);

      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      const message = "File size must be less than 5 MB.";

      setError(message);
      toast.error(message);

      return false;
    }

    setError("");

    return true;
  };

  // ==========================================
  // Handle File Selection
  // ==========================================

  const handleFileSelect = (file) => {
    if (!file) {
      return;
    }

    if (!validateFile(file)) {
      return;
    }

    // Release previous preview URL
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setSelectedFile(file);
    setUploadedFile(null);
    setProgress(0);
    setUploadComplete(false);
    setError("");

    // Create image preview
    if (file.type.startsWith("image/")) {
      const previewUrl = URL.createObjectURL(file);

      setPreview(previewUrl);
    } else {
      setPreview(null);
    }
  };

  // ==========================================
  // File Input
  // ==========================================

  const handleInputChange = (event) => {
    const file = event.target.files[0];

    handleFileSelect(file);
  };

  // ==========================================
  // Drag Over
  // ==========================================

  const handleDragOver = (event) => {
    event.preventDefault();

    setDragActive(true);
  };

  // ==========================================
  // Drag Leave
  // ==========================================

  const handleDragLeave = (event) => {
    event.preventDefault();

    setDragActive(false);
  };

  // ==========================================
  // Drop
  // ==========================================

  const handleDrop = (event) => {
    event.preventDefault();

    setDragActive(false);

    const file = event.dataTransfer.files[0];

    handleFileSelect(file);
  };

  // ==========================================
  // Upload File
  // ==========================================

  const handleUpload = async () => {
    if (!selectedFile) {
      const message = "Please select a file first.";

      setError(message);
      toast.error(message);

      return;
    }

    try {
      setLoading(true);
      setError("");
      setProgress(0);
      setUploadComplete(false);

      const response = await uploadFile(
        selectedFile,
        (progressEvent) => {
          if (progressEvent.total) {
            const percentage = Math.round(
              (progressEvent.loaded * 100) /
                progressEvent.total
            );

            setProgress(percentage);
          }
        }
      );

      // Make sure progress reaches 100%
      setProgress(100);

      // Store backend response
      setUploadedFile(response.file);

      // Show completed progress state
      setUploadComplete(true);

      toast.success("File uploaded successfully!");
    } catch (error) {
      console.error("Upload Error:", error);

      const message =
        error.response?.data?.message ||
        "File upload failed. Please try again.";

      setError(message);
      setUploadComplete(false);

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Remove / Reset File
  // ==========================================

  const removeFile = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setSelectedFile(null);
    setPreview(null);
    setUploadedFile(null);
    setProgress(0);
    setUploadComplete(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ==========================================
  // Format File Size
  // ==========================================

  const formatFileSize = (bytes) => {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  // ==========================================
  // Get File Icon
  // ==========================================

  const getFileIcon = () => {
    if (!selectedFile) {
      return faFile;
    }

    if (selectedFile.type.startsWith("image/")) {
      return faImage;
    }

    if (selectedFile.type === "application/pdf") {
      return faFilePdf;
    }

    return faFile;
  };

  return (
    <div className="mx-auto w-full max-w-2xl">

      {/* ======================================
          Upload Area
      ======================================= */}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`group cursor-pointer rounded-3xl border border-dashed p-10 text-center transition-all duration-300 sm:p-12 ${
          dragActive
            ? "border-green-500 bg-green-50 dark:border-green-400 dark:bg-green-950/30"
            : "border-zinc-300 bg-white hover:border-zinc-500 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-500"
        }`}
      >
        {/* Upload Icon */}

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 shadow-sm transition-transform duration-300 group-hover:-translate-y-1 dark:bg-white">
          <FontAwesomeIcon
            icon={faCloudArrowUp}
            className="text-2xl text-white dark:text-zinc-900"
          />
        </div>

        {/* Heading */}

        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Upload your file
        </h2>

        {/* Description */}

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          Drag and drop your file here, or click anywhere to
          browse from your computer.
        </p>

        {/* Supported File Types */}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
          <span>JPG</span>
          <span>•</span>
          <span>PNG</span>
          <span>•</span>
          <span>WEBP</span>
          <span>•</span>
          <span>GIF</span>
          <span>•</span>
          <span>PDF</span>
          <span>•</span>
          <span>Max 5 MB</span>
        </div>

        {/* Hidden File Input */}

        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.gif,.pdf"
          onChange={handleInputChange}
          className="hidden"
        />
      </div>

      {/* ======================================
          Error Message
      ======================================= */}

      {error && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
          <FontAwesomeIcon
            icon={faCircleExclamation}
            className="mt-0.5 shrink-0"
          />

          <p>{error}</p>
        </div>
      )}

      {/* ======================================
          Selected File Card
      ======================================= */}

      {selectedFile && (
        <div className="mt-6 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">

          {/* File Information */}

          <div className="flex items-center justify-between gap-4">

            <div className="flex min-w-0 items-center gap-4">

              {/* File Icon */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800">
                <FontAwesomeIcon
                  icon={getFileIcon()}
                  className="text-lg text-zinc-700 dark:text-zinc-300"
                />
              </div>

              {/* File Details */}

              <div className="min-w-0">

                <p className="truncate font-semibold text-zinc-900 dark:text-white">
                  {selectedFile.name}
                </p>

                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {formatFileSize(selectedFile.size)}
                </p>

              </div>

            </div>

            {/* Remove Button */}

            <button
              type="button"
              disabled={loading}
              onClick={(event) => {
                event.stopPropagation();

                removeFile();
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-zinc-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 dark:hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Remove file"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>

          </div>

          {/* ==================================
              Image Preview
          =================================== */}

          {preview && (
            <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950">

              <img
                src={preview}
                alt="Selected file preview"
                className="max-h-96 w-full rounded-xl object-contain"
              />

            </div>
          )}

          {/* ==================================
              PDF Preview
          =================================== */}

          {!preview &&
            selectedFile.type === "application/pdf" && (
              <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">

                <div className="flex items-center gap-4">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 dark:bg-red-950/30">

                    <FontAwesomeIcon
                      icon={faFilePdf}
                      className="text-2xl text-red-500"
                    />

                  </div>

                  <div>

                    <p className="font-semibold text-zinc-900 dark:text-white">
                      PDF Document
                    </p>

                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      Ready to upload
                    </p>

                  </div>

                </div>

              </div>
            )}

          {/* ==================================
              Upload Progress
          =================================== */}

          {(loading || uploadComplete) && (
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950">

              <div className="mb-3 flex items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                  {/* Status Icon */}

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      uploadComplete
                        ? "bg-green-100 dark:bg-green-950/50"
                        : "bg-zinc-200 dark:bg-zinc-800"
                    }`}
                  >

                    <FontAwesomeIcon
                      icon={
                        uploadComplete
                          ? faCheck
                          : faArrowUpFromBracket
                      }
                      className={
                        uploadComplete
                          ? "text-green-600 dark:text-green-400"
                          : "text-zinc-700 dark:text-zinc-300"
                      }
                    />

                  </div>

                  {/* Status Text */}

                  <div>

                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {uploadComplete
                        ? "Upload complete"
                        : "Uploading file..."}
                    </p>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {uploadComplete
                        ? "Your file has been uploaded successfully."
                        : "Please don't close this page."}
                    </p>

                  </div>

                </div>

                {/* Percentage */}

                <span
                  className={`text-sm font-bold ${
                    uploadComplete
                      ? "text-green-600 dark:text-green-400"
                      : "text-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {progress}%
                </span>

              </div>

              {/* Progress Bar */}

              <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">

                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    uploadComplete
                      ? "bg-green-500"
                      : "bg-zinc-900 dark:bg-white"
                  }`}
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

            </div>
          )}

          {/* ==================================
              Upload Button
          =================================== */}

          {!uploadedFile && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();

                handleUpload();
              }}
              disabled={loading}
              className="mt-5 flex w-full items-center justify-center rounded-2xl bg-zinc-900 px-5 py-3.5 font-medium text-white shadow-sm transition-all duration-200 hover:bg-zinc-800 hover:shadow-md dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">

                  {/* Spinner */}

                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent dark:border-zinc-900 dark:border-t-transparent" />

                  Uploading...

                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">

                  <FontAwesomeIcon
                    icon={faCloudArrowUp}
                  />

                  Upload File

                </span>
              )}
            </button>
          )}

        </div>
      )}

      {/* ======================================
          Upload Success Card
      ======================================= */}

      {uploadedFile && (
        <div className="mt-6 rounded-3xl border border-green-200 bg-green-50 p-5 dark:border-green-900 dark:bg-green-950/30 sm:p-6">

          {/* Success Header */}

          <div className="flex items-start justify-between gap-4">

            <div className="flex items-start gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-950/50">

                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-green-600 dark:text-green-400"
                />

              </div>

              <div>

                <h3 className="font-semibold text-green-900 dark:text-green-300">
                  File uploaded successfully
                </h3>

                <p className="mt-1 text-sm text-green-700 dark:text-green-400">
                  Your file has been stored successfully.
                </p>

              </div>

            </div>

            {/* Uploaded Badge */}

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-950/60 dark:text-green-400">
              Uploaded
            </span>

          </div>

          {/* ==================================
              Uploaded Image
          =================================== */}

          {uploadedFile.fileType?.startsWith("image/") && (
            <div className="mt-5 overflow-hidden rounded-2xl border border-green-200 bg-white p-2 dark:border-green-900 dark:bg-zinc-900">

              <img
                src={`${API_URL}${uploadedFile.fileUrl}`}
                alt={uploadedFile.originalName}
                className="max-h-96 w-full rounded-xl object-contain"
              />

            </div>
          )}

          {/* ==================================
              Uploaded PDF
          =================================== */}

          {uploadedFile.fileType === "application/pdf" && (
            <div className="mt-5 rounded-2xl border border-green-200 bg-white p-5 dark:border-green-900 dark:bg-zinc-900">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/30">

                  <FontAwesomeIcon
                    icon={faFilePdf}
                    className="text-xl text-red-500"
                  />

                </div>

                <div>

                  <p className="font-semibold text-zinc-900 dark:text-white">
                    {uploadedFile.originalName}
                  </p>

                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    PDF Document
                  </p>

                </div>

              </div>

            </div>
          )}

          {/* ==================================
              Action Buttons
          =================================== */}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">

            {/* Open File */}

            <a
              href={`${API_URL}${uploadedFile.fileUrl}`}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <FontAwesomeIcon icon={faFile} />

              Open Uploaded File
            </a>

            {/* Upload Another */}

            <button
              type="button"
              onClick={removeFile}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-zinc-300 bg-white px-4 py-3 font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <FontAwesomeIcon
                icon={faCloudArrowUp}
              />

              Upload Another File
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default FileUploader;