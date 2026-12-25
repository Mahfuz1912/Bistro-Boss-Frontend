import React from "react";
import { FiX, FiCopy, FiDownload, FiExternalLink } from "react-icons/fi";
import { toast } from "react-toastify";

const BranchQrModal = ({ branch, isOpen, onClose }) => {
  if (!isOpen || !branch) return null;

  const subdomainUrl = branch.subdomainUrl || "";
  const qrCodeUrl =
    branch.qrCodeUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(
      subdomainUrl,
    )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(subdomainUrl);
      toast.success("Branch link copied!");
    } catch {
      toast.info(subdomainUrl);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${branch.slug || "branch"}-qr.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("QR code downloaded!");
    } catch {
      window.open(qrCodeUrl, "_blank", "noreferrer");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center relative font-inter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="btn btn-circle btn-sm btn-ghost absolute top-3 right-3"
          aria-label="Close QR modal"
        >
          <FiX size={18} />
        </button>

        <h3 className="font-main font-bold text-xl text-gray-900">
          {branch.name}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5 mb-4">{branch.location}</p>

        {/* QR Image */}
        <div className="bg-white border-2 border-[#D1A054]/40 rounded-xl p-4 inline-block shadow-inner">
          <img
            src={qrCodeUrl}
            alt={`QR code for ${branch.name}`}
            className="w-56 h-56 mx-auto object-contain"
          />
        </div>

        {/* Subdomain URL */}
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-mono text-gray-800 truncate">
            {subdomainUrl}
          </span>
          <a
            href={subdomainUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#BB8506] shrink-0"
            title="Open subdomain"
          >
            <FiExternalLink size={14} />
          </a>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button
            type="button"
            onClick={handleCopy}
            className="btn btn-sm btn-outline border-[#D1A054] text-[#BB8506] hover:bg-[#D1A054] hover:text-white inline-flex items-center gap-1.5"
          >
            <FiCopy size={14} /> Copy Link
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="btn btn-sm bg-[#D1A054] hover:bg-[#BB8506] text-white border-none inline-flex items-center gap-1.5"
          >
            <FiDownload size={14} /> Download QR
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchQrModal;
