"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Plus, Pencil, Trash2, Save, X, Camera, UserRound, Users,
  UserCheck, CheckCircle2, AlertCircle, ShieldCheck, Layers3,
  Image as ImageIcon, GripVertical, ChevronDown, Check,
} from "lucide-react";
import { useAdmin } from "../../context/AdminContext";

const inputClass =
  "w-full min-w-0 rounded-xl border border-[#DCE6EF] bg-white px-3.5 py-2.5 text-sm text-[#10243A] placeholder-slate-400 outline-none transition focus:border-[#29A9E0] focus:ring-2 focus:ring-[#29A9E0]/15";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#00629B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#004F7D] disabled:cursor-not-allowed disabled:opacity-50";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE6EF] bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50";

const iconButton =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE6EF] bg-white text-[#00629B] transition hover:border-[#A8D8EF] hover:bg-[#F1FAFE]";

const dangerIconButton =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-white text-rose-600 transition hover:bg-rose-50";

const emptyMember = {
  name: "",
  role: "Student Chair",
  email: "",
  linkedin: "",
  image: "",
};

function CommitteeDropdown({
  committees,
  value,
  onChange,
  label = "Choose committee",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const selected = committees.find((item) => String(item.id) === String(value));

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((current) => !current)}
        className={`${inputClass} flex items-center justify-between gap-3 text-left hover:border-[#A8D8EF] focus:border-[#29A9E0] focus:ring-2 focus:ring-[#29A9E0]/15`}
      >
        <span className={`min-w-0 truncate ${selected ? "text-[#10243A]" : "text-slate-400"}`}>
          {selected?.name || label}
        </span>
        <ChevronDown size={16} className={`shrink-0 text-[#087BB8] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 max-h-64 overflow-y-auto rounded-xl border border-[#CDE7F4] bg-white p-1.5 shadow-[0_14px_35px_rgba(16,36,58,0.16)] ring-1 ring-[#DCEEF7]"
        >
          {committees.map((committee) => {
            const active = String(committee.id) === String(value);
            return (
              <button
                key={committee.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(String(committee.id));
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                  active
                    ? "bg-[#EAF6FC] font-semibold text-[#00629B]"
                    : "text-[#243B53] hover:bg-[#F1FAFE] hover:text-[#00629B]"
                }`}
              >
                <span className="min-w-0 truncate">{committee.name}</span>
                {active && <Check size={15} className="shrink-0 text-[#087BB8]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!file?.type?.startsWith("image/")) {
      reject(new Error("Please select a valid image."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Could not process the selected image."));
      image.onload = () => {
        const max = 500;
        const ratio = Math.min(1, max / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * ratio));
        canvas.height = Math.max(1, Math.round(image.height * ratio));
        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Image processing is not supported in this browser."));
          return;
        }

        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function ImageCropModal({ source, aspectRatio, onCancel, onCrop }) {
  const [imageBox, setImageBox] = useState(null);
  const [imageSize, setImageSize] = useState(null);
  const [cropRect, setCropRect] = useState(null);
  const cropFrameRef = useRef(null);
  const cropImageRef = useRef(null);
  const dragRef = useRef(null);

  const handleImageLoad = (event) => {
    const frame = cropFrameRef.current;
    if (!frame) return;

    const image = event.currentTarget;
    const frameSize = frame.getBoundingClientRect().width;
    const scale = Math.min(
      frameSize / image.naturalWidth,
      frameSize / image.naturalHeight
    );
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    const nextImageBox = {
      x: (frameSize - width) / 2,
      y: (frameSize - height) / 2,
      width,
      height,
    };
    const selectionWidth = Math.min(width, height * aspectRatio) * 0.72;
    const selectionHeight = selectionWidth / aspectRatio;

    setImageSize({ width: image.naturalWidth, height: image.naturalHeight });
    setImageBox(nextImageBox);
    setCropRect({
      x: nextImageBox.x + (width - selectionWidth) / 2,
      y: nextImageBox.y + (height - selectionHeight) / 2,
      width: selectionWidth,
      height: selectionHeight,
    });
  };

  const handlePointerDown = (event) => {
    if (!imageBox || !cropRect) return;
    const frameBounds = cropFrameRef.current.getBoundingClientRect();
    const x = event.clientX - frameBounds.left;
    const y = event.clientY - frameBounds.top;
    if (
      x < imageBox.x ||
      x > imageBox.x + imageBox.width ||
      y < imageBox.y ||
      y > imageBox.y + imageBox.height
    ) return;
    const isResize = event.target.closest("[data-crop-resize]");
    const isInsideCrop =
      x >= cropRect.x &&
      x <= cropRect.x + cropRect.width &&
      y >= cropRect.y &&
      y <= cropRect.y + cropRect.height;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      initialRect: cropRect,
      mode: isResize ? "resize" : isInsideCrop ? "move" : "create",
    };
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    const { initialRect, mode, startX, startY } = dragRef.current;
    const frameBounds = cropFrameRef.current.getBoundingClientRect();
    const pointerX = event.clientX - frameBounds.left;
    const pointerY = event.clientY - frameBounds.top;
    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;
    const maxWidth = Math.min(imageBox.width, imageBox.height * aspectRatio);
    const minWidth = Math.min(48, maxWidth);

    if (mode === "move") {
      setCropRect({
        ...initialRect,
        x: Math.max(
          imageBox.x,
          Math.min(imageBox.x + imageBox.width - initialRect.width, initialRect.x + deltaX)
        ),
        y: Math.max(
          imageBox.y,
          Math.min(imageBox.y + imageBox.height - initialRect.height, initialRect.y + deltaY)
        ),
      });
      return;
    }

    if (mode === "resize") {
      const availableWidth = Math.min(
        imageBox.x + imageBox.width - initialRect.x,
        (imageBox.y + imageBox.height - initialRect.y) * aspectRatio
      );
      const resizeMinWidth = Math.min(minWidth, availableWidth);
      const width = Math.max(
        resizeMinWidth,
        Math.min(availableWidth, initialRect.width + Math.max(deltaX, deltaY * aspectRatio))
      );
      setCropRect({
        ...initialRect,
        width,
        height: width / aspectRatio,
      });
      return;
    }

    const startXInFrame = startX - frameBounds.left;
    const startYInFrame = startY - frameBounds.top;
    const maxWidthFromStart = Math.min(
      pointerX < startXInFrame ? startXInFrame - imageBox.x : imageBox.x + imageBox.width - startXInFrame,
      (pointerY < startYInFrame ? startYInFrame - imageBox.y : imageBox.y + imageBox.height - startYInFrame) * aspectRatio
    );
    const rawWidth = Math.max(
      Math.abs(pointerX - startXInFrame),
      Math.abs(pointerY - startYInFrame) * aspectRatio
    );
    const width = Math.max(minWidth, Math.min(maxWidthFromStart, rawWidth));
    const height = width / aspectRatio;
    const x = pointerX < startXInFrame ? startXInFrame - width : startXInFrame;
    const y = pointerY < startYInFrame ? startYInFrame - height : startYInFrame;
    setCropRect({
      x: Math.max(imageBox.x, Math.min(imageBox.x + imageBox.width - width, x)),
      y: Math.max(imageBox.y, Math.min(imageBox.y + imageBox.height - height, y)),
      width,
      height,
    });
  };

  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
  };

  const cropImage = () => {
    if (!imageBox || !imageSize || !cropRect) return;

    const scaleX = imageSize.width / imageBox.width;
    const scaleY = imageSize.height / imageBox.height;
    const sourceX = (cropRect.x - imageBox.x) * scaleX;
    const sourceY = (cropRect.y - imageBox.y) * scaleY;
    const sourceWidth = cropRect.width * scaleX;
    const sourceHeight = cropRect.height * scaleY;
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = Math.round(canvas.width / aspectRatio);
    const context = canvas.getContext("2d");
    if (!context) return;

    context.drawImage(
      cropImageRef.current,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      canvas.width,
      canvas.height
    );
    onCrop(canvas.toDataURL("image/jpeg", 0.88));
  };

  return createPortal(
    <div className="fixed inset-0 z-[1100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-[2px]" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section role="dialog" aria-modal="true" aria-label="Crop profile picture" className="my-auto w-full max-w-md rounded-2xl border border-[#DCE6EF] bg-white p-5 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#10243A]">Select the part to crop</h3>
            <p className="mt-1 text-xs text-slate-500">Drag over the image to select an area. Move the selection or resize it from the corner.</p>
          </div>
          <button type="button" onClick={onCancel} className={iconButton} aria-label="Cancel crop">
            <X size={16} />
          </button>
        </div>

        <div
          ref={cropFrameRef}
          className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl bg-[#EAF1F5] touch-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <img
            ref={cropImageRef}
            data-crop-image
            crossOrigin="anonymous"
            src={source}
            alt="Image to crop"
            onLoad={handleImageLoad}
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
          />
          {cropRect && (
            <div
              className="absolute cursor-move border-2 border-white shadow-[0_0_0_999px_rgba(2,6,23,0.52)]"
              style={{
                left: cropRect.x,
                top: cropRect.y,
                width: cropRect.width,
                height: cropRect.height,
              }}
            >
              {/* Rule-of-thirds guide grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, transparent calc(33.333% - 0.5px), rgba(255,255,255,0.9) 33.333%, transparent calc(33.333% + 0.5px), transparent calc(66.666% - 0.5px), rgba(255,255,255,0.9) 66.666%, transparent calc(66.666% + 0.5px)), linear-gradient(to bottom, transparent calc(33.333% - 0.5px), rgba(255,255,255,0.9) 33.333%, transparent calc(33.333% + 0.5px), transparent calc(66.666% - 0.5px), rgba(255,255,255,0.9) 66.666%, transparent calc(66.666% + 0.5px))",
                }}
              />
              <span
                data-crop-resize
                className="absolute -bottom-2 -right-2 h-5 w-5 cursor-nwse-resize rounded-full border-2 border-white bg-[#00629B] shadow"
                aria-label="Resize crop selection"
              />
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-end gap-2 border-t border-[#EDF2F6] pt-4">
          <button type="button" className={secondaryButton} onClick={onCancel}>Cancel</button>
          <button type="button" className={primaryButton} onClick={cropImage} disabled={!cropRect || !imageSize}>
            <CheckCircle2 size={15} /> Apply crop
          </button>
        </div>
      </section>
    </div>,
    document.body
  );
}

function PhotoPicker({ value, onChange, inputRef, cropEnabled = false, cropAspect = 1 }) {
  const [cropSource, setCropSource] = useState("");
  // Keep the uncropped source separate from the preview value. Applying a crop
  // updates `value`, but must never replace the source used by "Edit photo".
  const [originalSource, setOriginalSource] = useState(value || "");

  return (
    <div>
      <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
        Profile picture <span className="font-normal normal-case text-slate-400">(optional)</span>
      </label>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          try {
            if (cropEnabled) {
              const reader = new FileReader();
              reader.onerror = () => window.alert("Could not read the selected image.");
              reader.onload = () => {
                const sourceImage = String(reader.result);
                setOriginalSource(sourceImage);
                setCropSource(sourceImage);
              };
              reader.readAsDataURL(file);
            } else {
              onChange(await compressImage(file));
            }
          } catch (error) {
            window.alert(error.message);
          }
          event.target.value = "";
        }}
      />

      {cropSource && (
        <ImageCropModal
          source={cropSource}
          aspectRatio={cropAspect}
          onCancel={() => setCropSource("")}
          onCrop={(croppedImage) => {
            onChange(croppedImage);
            setCropSource("");
          }}
        />
      )}

      {value ? (
        <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#DCE6EF] bg-[#F8FAFC] p-3">
          <img
            src={value}
            alt="Selected profile"
            className="h-12 w-12 shrink-0 rounded-lg border border-[#DCE6EF] bg-white object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#10243A]">Photo selected</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              {cropEnabled && (
                <button
                  type="button"
                  onClick={() => setCropSource(originalSource || value)}
                  className="text-xs font-semibold text-[#00629B] hover:underline"
                >
                  Edit photo
                </button>
              )}
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="text-xs font-medium text-[#00629B] hover:underline"
              >
                Change photo
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOriginalSource("");
              setCropSource("");
              onChange("");
            }}
            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
            aria-label="Remove photo"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-h-[68px] w-full items-center gap-3 rounded-xl border border-dashed border-[#C9D9E7] bg-[#F8FAFC] p-3 text-left transition hover:border-[#29A9E0] hover:bg-[#F1FAFE]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE6EF] bg-white text-[#00629B]">
            <Camera size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-[#10243A]">Upload profile photo</span>
            <span className="mt-1 block text-[10px] text-slate-500">JPG, PNG or WEBP · auto-compressed</span>
          </span>
        </button>
      )}
    </div>
  );
}

function FormCard({ title, description, icon: Icon, accent = "blue", children }) {
  const accentClass =
    accent === "cyan"
      ? "bg-cyan-50 text-cyan-700"
      : accent === "orange"
        ? "bg-orange-50 text-orange-700"
        : "bg-[#EAF6FC] text-[#00629B]";

  return (
    <section className="flex min-w-0 flex-col rounded-2xl border border-[#DCE6EF] bg-white p-4 shadow-[0_8px_24px_rgba(16,36,58,0.045)] sm:p-5">
      <div className="mb-4 flex items-start gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accentClass}`}>
          <Icon size={17} />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#10243A]">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
        </div>
      </div>
      <div className="flex-1">{children}</div>
    </section>
  );
}

function ProfileAvatar({ image, name, size = "md" }) {
  const dimensions = size === "lg" ? "h-16 w-16" : size === "sm" ? "h-10 w-10" : "h-12 w-12";

  return (
    <div className={`${dimensions} shrink-0 overflow-hidden rounded-full border border-[#DCE6EF] bg-[#F1F6FA]`}>
      {image ? (
        <img src={image} alt={name || "Profile"} className="h-full w-full object-contain" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#7A91A5]">
          <UserRound size={size === "lg" ? 26 : 19} />
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tone = "blue" }) {
  const toneClass =
    tone === "cyan"
      ? "bg-cyan-50 text-cyan-700"
      : tone === "orange"
        ? "bg-orange-50 text-orange-700"
        : "bg-[#EAF6FC] text-[#00629B]";

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E3ECF3] bg-[#F8FAFC] p-3 sm:p-4">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClass}`}>
        <Icon size={19} />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">{label}</p>
        <p className="mt-0.5 text-xl font-bold leading-none text-[#10243A]">{value}</p>
      </div>
    </div>
  );
}

function EditModal({ title, description, onClose, children }) {
  useEffect(() => {
    // Keep the page from scrolling behind the dialog.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Render at document level so parent containers/transforms cannot shift
  // the fixed overlay toward the top of the Manage Team section.
  return createPortal(
    <div
      className="fixed inset-0 z-[1000] grid place-items-center overflow-y-auto bg-slate-950/45 p-3 backdrop-blur-[2px] sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-edit-modal-title"
        className="my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-[#DCE6EF] bg-white shadow-2xl sm:max-h-[min(90dvh,760px)]"
      >
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E7EEF4] bg-white px-5 py-4">
          <div className="min-w-0">
            <h3 id="team-edit-modal-title" className="text-base font-bold text-[#10243A]">{title}</h3>
            <p className="mt-1 text-xs text-slate-500">{description}</p>
          </div>
          <button type="button" onClick={onClose} className={iconButton} aria-label="Close dialog">
            <X size={16} />
          </button>
        </header>
        <div className="p-5">{children}</div>
      </section>
    </div>,
    document.body
  );
}

export default function TeamManagement() {
  const {
    adminProfile,
    executiveCommittee = [],
    addExecomMember,
    updateExecomMember,
    removeExecomMember,
    reorderExecomMembers,
    branchCounsellor,
    updateBranchCounsellor,
    studentCommittees = [],
    addStudentCommittee,
    updateStudentCommittee,
    removeStudentCommittee,
    addStudentCommitteeMember,
    updateStudentCommitteeMember,
    removeStudentCommitteeMember,
  } = useAdmin();

  const allowed =
    adminProfile?.role === "super_admin" && adminProfile?.is_active === true;

  const officePhotoRef = useRef(null);
  const counsellorPhotoRef = useRef(null);
  const sacPhotoRef = useRef(null);

  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showForms, setShowForms] = useState(false);
  const [officeForm, setOfficeForm] = useState(emptyMember);
  const [editingOfficeId, setEditingOfficeId] = useState(null);
  const [officeEditOpen, setOfficeEditOpen] = useState(false);
  const [draggedOfficeId, setDraggedOfficeId] = useState(null);
  const [counsellorForm, setCounsellorForm] = useState({
    name: "",
    image: "",
    email: "",
    linkedin: "",
  });
  const [committeeName, setCommitteeName] = useState("");
  const [selectedCommittee, setSelectedCommittee] = useState("");
  const [sacMember, setSacMember] = useState({ name: "", image: "" });
  const [editingSacMember, setEditingSacMember] = useState(null);
  const [sacEditOpen, setSacEditOpen] = useState(false);
  const [committeeEdits, setCommitteeEdits] = useState({});

  useEffect(() => {
    setCounsellorForm({
      name: branchCounsellor?.name || "",
      image: branchCounsellor?.image || "",
      email: branchCounsellor?.email || "",
      linkedin: branchCounsellor?.linkedin || "",
    });
  }, [branchCounsellor]);

  useEffect(() => {
    if (!selectedCommittee && studentCommittees.length) {
      setSelectedCommittee(String(studentCommittees[0].id));
    }
    if (
      selectedCommittee &&
      !studentCommittees.some((item) => String(item.id) === String(selectedCommittee))
    ) {
      setSelectedCommittee(studentCommittees[0] ? String(studentCommittees[0].id) : "");
    }
  }, [studentCommittees, selectedCommittee]);

  const totalMembers = useMemo(
    () => studentCommittees.reduce((total, committee) => total + (committee.members || []).length, 0),
    [studentCommittees]
  );

  if (!allowed) {
    return (
      <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        Only an active Super Admin can access Team Management.
      </div>
    );
  }

  const notify = (result, successText) => {
    setNotice({
      type: result?.success ? "success" : "error",
      text: result?.success
        ? successText
        : result?.message || "Something went wrong. Please try again.",
    });
  };

  const run = async (callback, successText) => {
    setBusy(true);
    try {
      const result = await callback();
      notify(result, successText);
      return result;
    } catch (error) {
      notify({ success: false, message: error.message }, successText);
      return { success: false };
    } finally {
      setBusy(false);
    }
  };

  const submitNewOfficeBearer = async (event) => {
    event.preventDefault();
    const result = await run(() => addExecomMember(officeForm), "Office Bearer added.");
    if (result.success) {
      setOfficeForm(emptyMember);
      if (officePhotoRef.current) officePhotoRef.current.value = "";
    }
  };

  const submitOfficeBearerEdit = async (event) => {
    event.preventDefault();
    if (!editingOfficeId) return;
    const result = await run(
      () => updateExecomMember(editingOfficeId, officeForm),
      "Office Bearer updated."
    );
    if (result.success) {
      setOfficeEditOpen(false);
      setEditingOfficeId(null);
      setOfficeForm(emptyMember);
    }
  };

  const editOfficeBearer = (member) => {
    setOfficeForm({
      name: member.name || "",
      role: member.role || "Student Chair",
      email: member.email || "",
      linkedin: member.linkedin || "",
      image: member.image || "",
    });
    setEditingOfficeId(member.id);
    setOfficeEditOpen(true);
  };

  const submitCounsellor = async (event) => {
    event.preventDefault();
    await run(() => updateBranchCounsellor(counsellorForm), "Branch Counsellor details updated.");
  };

  const submitCommittee = async (event) => {
    event.preventDefault();
    const result = await run(
      () => addStudentCommittee({ name: committeeName }),
      "SAC committee created."
    );
    if (result.success) setCommitteeName("");
  };

  const submitSacMember = async (event) => {
    event.preventDefault();
    if (!selectedCommittee) {
      setNotice({ type: "error", text: "Create a committee before adding members." });
      return;
    }

    const result = await run(
      () =>
        editingSacMember
          ? updateStudentCommitteeMember(selectedCommittee, editingSacMember, sacMember)
          : addStudentCommitteeMember(selectedCommittee, sacMember),
      editingSacMember ? "SAC member updated." : "SAC member added."
    );

    if (result.success) {
      setSacMember({ name: "", image: "" });
      setEditingSacMember(null);
      setSacEditOpen(false);
      if (sacPhotoRef.current) sacPhotoRef.current.value = "";
    }
  };

  const startEditSacMember = (committee, member) => {
    setSelectedCommittee(String(committee.id));
    setSacMember({ name: member.name || "", image: member.image || "" });
    setEditingSacMember(member.id);
    setSacEditOpen(true);
  };

  const removeOfficeBearer = async (member) => {
    if (!window.confirm(`Remove ${member.name} from Office Bearers?`)) return;
    await run(() => removeExecomMember(member.id), "Office Bearer removed.");
  };

  const handleOfficeBearerDrop = async (targetMemberId) => {
    if (!draggedOfficeId || draggedOfficeId === targetMemberId || busy) {
      setDraggedOfficeId(null);
      return;
    }

    const ordered = [...executiveCommittee];
    const fromIndex = ordered.findIndex((member) => String(member.id) === String(draggedOfficeId));
    const toIndex = ordered.findIndex((member) => String(member.id) === String(targetMemberId));
    if (fromIndex < 0 || toIndex < 0) {
      setDraggedOfficeId(null);
      return;
    }

    const [movedMember] = ordered.splice(fromIndex, 1);
    ordered.splice(toIndex, 0, movedMember);
    setDraggedOfficeId(null);

    await run(
      () => reorderExecomMembers(ordered.map((member) => member.id)),
      "Office Bearer order saved."
    );
  };

  const removeCommittee = async (committee) => {
    if (!window.confirm(`Delete ${committee.name} and all its members?`)) return;
    await run(() => removeStudentCommittee(committee.id), "Committee deleted.");
  };

  const removeSacMember = async (committee, member) => {
    if (!window.confirm(`Remove ${member.name} from ${committee.name}?`)) return;
    await run(
      () => removeStudentCommitteeMember(committee.id, member.id),
      "SAC member removed."
    );
  };

  return (
    <section className="mt-4 space-y-4 sm:mt-7 sm:space-y-6">
      {officeEditOpen && (
        <EditModal
          title="Edit Office Bearer"
          description="Update the profile details shown on the public Team page."
          onClose={() => {
            if (busy) return;
            setOfficeEditOpen(false);
            setEditingOfficeId(null);
            setOfficeForm(emptyMember);
          }}
        >
          <form onSubmit={submitOfficeBearerEdit} className="space-y-4">
            <PhotoPicker value={officeForm.image} onChange={(image) => setOfficeForm((prev) => ({ ...prev, image }))} inputRef={officePhotoRef} cropEnabled cropAspect={4 / 5} />
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">Full name *</label>
              <input className={inputClass} value={officeForm.name} onChange={(event) => setOfficeForm((prev) => ({ ...prev, name: event.target.value }))} required />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">Role / Position *</label>
              <input className={inputClass} value={officeForm.role} onChange={(event) => setOfficeForm((prev) => ({ ...prev, role: event.target.value }))} required />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <input type="email" className={inputClass} placeholder="Email (optional)" value={officeForm.email} onChange={(event) => setOfficeForm((prev) => ({ ...prev, email: event.target.value }))} />
              <input type="url" className={inputClass} placeholder="LinkedIn URL (optional)" value={officeForm.linkedin} onChange={(event) => setOfficeForm((prev) => ({ ...prev, linkedin: event.target.value }))} />
            </div>
            <div className="flex justify-end gap-2 border-t border-[#EDF2F6] pt-4">
              <button type="button" className={secondaryButton} disabled={busy} onClick={() => { setOfficeEditOpen(false); setEditingOfficeId(null); setOfficeForm(emptyMember); }}>Cancel</button>
              <button className={primaryButton} disabled={busy}><Save size={15} /> Save Changes</button>
            </div>
          </form>
        </EditModal>
      )}

      {sacEditOpen && (
        <EditModal
          title="Edit SAC Member"
          description="Update this member's name and profile photo."
          onClose={() => {
            if (busy) return;
            setSacEditOpen(false);
            setEditingSacMember(null);
            setSacMember({ name: "", image: "" });
          }}
        >
          <form onSubmit={submitSacMember} className="space-y-4">
            <PhotoPicker value={sacMember.image} onChange={(image) => setSacMember((prev) => ({ ...prev, image }))} inputRef={sacPhotoRef} cropEnabled cropAspect={4 / 5} />
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">Member name *</label>
              <input className={inputClass} value={sacMember.name} onChange={(event) => setSacMember((prev) => ({ ...prev, name: event.target.value }))} required />
            </div>
            <div className="flex justify-end gap-2 border-t border-[#EDF2F6] pt-4">
              <button type="button" className={secondaryButton} disabled={busy} onClick={() => { setSacEditOpen(false); setEditingSacMember(null); setSacMember({ name: "", image: "" }); }}>Cancel</button>
              <button className={primaryButton} disabled={busy}><Save size={15} /> Save Changes</button>
            </div>
          </form>
        </EditModal>
      )}

      <header className="flex flex-col gap-3 rounded-2xl border border-[#DCE6EF] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-[#10243A] sm:text-2xl">
              Manage Team
            </h2>
            <span className="hidden rounded-full bg-[#EAF6FC] px-2.5 py-1 text-[10px] font-semibold text-[#00629B] sm:inline-flex">
              Team workspace
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage Office Bearers, the Branch Counsellor and SAC committees.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#CDE7F4] bg-[#F1FAFE] px-3 py-1.5 text-[11px] font-semibold text-[#00629B]">
          <ShieldCheck size={13} /> Super Admin access
        </span>
      </header>

      {notice && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${
            notice.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {notice.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notice.text}</span>
          <button
            type="button"
            className="ml-auto"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
        <StatCard icon={UserCheck} label="Office Bearers" value={executiveCommittee.length} />
        <StatCard icon={Layers3} label="SAC Committees" value={studentCommittees.length} tone="orange" />
        <StatCard icon={Users} label="SAC Members" value={totalMembers} />
      </div>

      <div className="flex items-center justify-between gap-3 sm:hidden">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#10243A]">Team details</p>
          <p className="text-xs text-slate-500">Add or update people and committees</p>
        </div>
        <button
          type="button"
          className={secondaryButton}
          aria-expanded={showForms}
          onClick={() => setShowForms((value) => !value)}
        >
          {showForms ? <X size={15} /> : <Plus size={15} />}
          {showForms ? "Close" : "Manage"}
        </button>
      </div>

      <div className={`${showForms ? "grid" : "hidden"} items-stretch gap-4 sm:grid xl:grid-cols-3`}>
        <FormCard
          title="Add Office Bearer"
          description="Add a student leader with their photo, name and position."
          icon={UserCheck}
        >
          <form onSubmit={submitNewOfficeBearer} className="space-y-3.5">
            <PhotoPicker
              value={officeForm.image}
              onChange={(image) => setOfficeForm((prev) => ({ ...prev, image }))}
              inputRef={officePhotoRef}
              cropEnabled
              cropAspect={4 / 5}
            />
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Full name *
              </label>
              <input
                className={inputClass}
                placeholder="e.g. Suhan Ganesh"
                value={officeForm.name}
                onChange={(event) => setOfficeForm((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Role / Position *
              </label>
              <input
                className={inputClass}
                placeholder="Student Chair"
                value={officeForm.role}
                onChange={(event) => setOfficeForm((prev) => ({ ...prev, role: event.target.value }))}
                required
              />
            </div>
            <div className="grid min-w-0 gap-2 sm:grid-cols-2">
              <input
                type="email"
                className={inputClass}
                placeholder="Email (optional)"
                value={officeForm.email}
                onChange={(event) => setOfficeForm((prev) => ({ ...prev, email: event.target.value }))}
              />
              <input
                type="url"
                className={inputClass}
                placeholder="LinkedIn URL (optional)"
                value={officeForm.linkedin}
                onChange={(event) => setOfficeForm((prev) => ({ ...prev, linkedin: event.target.value }))}
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button className={`${primaryButton} flex-1`} disabled={busy}>
                <Plus size={16} /> Add Office Bearer
              </button>
            </div>
          </form>
        </FormCard>

        <FormCard
          title="Branch Counsellor"
          description="Update the counsellor details displayed on the public Team page."
          icon={UserRound}
          accent="cyan"
        >
          <form onSubmit={submitCounsellor} className="space-y-3.5">
            <PhotoPicker
              value={counsellorForm.image}
              onChange={(image) => setCounsellorForm((prev) => ({ ...prev, image }))}
              inputRef={counsellorPhotoRef}
            />
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Full name *
              </label>
              <input
                className={inputClass}
                placeholder="Branch Counsellor name"
                value={counsellorForm.name}
                onChange={(event) => setCounsellorForm((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
            </div>
            <input
              type="email"
              className={inputClass}
              placeholder="Email (optional)"
              value={counsellorForm.email}
              onChange={(event) => setCounsellorForm((prev) => ({ ...prev, email: event.target.value }))}
            />
            <input
              type="url"
              className={inputClass}
              placeholder="LinkedIn URL (optional)"
              value={counsellorForm.linkedin}
              onChange={(event) => setCounsellorForm((prev) => ({ ...prev, linkedin: event.target.value }))}
            />
            <button className={`${primaryButton} w-full`} disabled={busy}>
              <Save size={16} /> Save Branch Counsellor
            </button>
          </form>
        </FormCard>

        <FormCard
          title="Add SAC Member"
          description="Choose a committee, then add or update its member."
          icon={Users}
          accent="orange"
        >
          <form onSubmit={submitSacMember} className="space-y-3.5">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Select committee *
              </label>
              <CommitteeDropdown
                committees={studentCommittees}
                value={selectedCommittee}
                label="Select a committee"
                onChange={(value) => {
                  setSelectedCommittee(value);
                  setEditingSacMember(null);
                  setSacMember({ name: "", image: "" });
                }}
              />
            </div>
            <PhotoPicker
              value={sacMember.image}
              onChange={(image) => setSacMember((prev) => ({ ...prev, image }))}
              inputRef={sacPhotoRef}
              cropEnabled
              cropAspect={4 / 5}
            />
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Member name *
              </label>
              <input
                className={inputClass}
                placeholder="Full name"
                value={sacMember.name}
                onChange={(event) => setSacMember((prev) => ({ ...prev, name: event.target.value }))}
                required
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button className={`${primaryButton} flex-1`} disabled={busy || !studentCommittees.length}>
                <Plus size={16} /> Add SAC Member
              </button>
            </div>
            {!studentCommittees.length && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
                Create a committee below before adding members.
              </p>
            )}
          </form>
        </FormCard>
      </div>

      <section className="rounded-2xl border border-[#DCE6EF] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[#10243A]">
              Current Office Bearers <span className="text-[#00629B]">({executiveCommittee.length})</span>
            </h3>
            <p className="mt-1 text-xs text-slate-500">Drag the handle on a card to change its position on the public Team page.</p>
          </div>
        </div>

        {executiveCommittee.length ? (
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
            {executiveCommittee.map((member) => (
              <article
                key={member.id}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => handleOfficeBearerDrop(member.id)}
                className={`flex min-w-0 items-center gap-2.5 rounded-xl border bg-white p-2.5 transition hover:border-[#B8DCEC] hover:shadow-sm sm:gap-3 sm:p-3 ${
                  draggedOfficeId === member.id
                    ? "border-[#29A9E0] opacity-50"
                    : "border-[#E3ECF3]"
                }`}
              >
                <button
                  type="button"
                  draggable={!busy}
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", String(member.id));
                    setDraggedOfficeId(member.id);
                  }}
                  onDragEnd={() => setDraggedOfficeId(null)}
                  className="flex h-9 w-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg text-slate-400 transition hover:bg-[#F1FAFE] hover:text-[#00629B] active:cursor-grabbing"
                  title={`Drag to reorder ${member.name}`}
                  aria-label={`Drag to reorder ${member.name}`}
                >
                  <GripVertical size={18} />
                </button>
                <ProfileAvatar image={member.image} name={member.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#10243A]">{member.name}</p>
                  <p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-wide text-[#00629B]">
                    {member.role}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button type="button" onClick={() => editOfficeBearer(member)} className={iconButton} title="Edit Office Bearer" aria-label={`Edit ${member.name}`}>
                    <Pencil size={14} />
                  </button>
                  <button type="button" onClick={() => removeOfficeBearer(member)} className={dangerIconButton} title="Delete Office Bearer" aria-label={`Delete ${member.name}`}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[#DCE6EF] p-6 text-center text-sm text-slate-500">
            No Office Bearers have been added yet.
          </p>
        )}
      </section>

      <section className="max-w-2xl rounded-2xl border border-[#DCE6EF] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#10243A]">Current Branch Counsellor</h3>
            <p className="mt-1 text-xs text-slate-500">Current public-facing counsellor profile.</p>
          </div>
          <span className="rounded-full bg-cyan-50 px-3 py-1 text-[10px] font-semibold text-cyan-700">Branch Counsellor</span>
        </div>
        {counsellorForm.name ? (
          <div className="flex items-center gap-3 rounded-xl border border-[#E3ECF3] bg-[#F8FAFC] p-3">
            <ProfileAvatar image={counsellorForm.image} name={counsellorForm.name} size="lg" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#10243A]">{counsellorForm.name}</p>
              <p className="mt-0.5 text-xs text-slate-500">Branch Counsellor</p>
              {counsellorForm.email && <p className="mt-1 truncate text-xs text-slate-500">{counsellorForm.email}</p>}
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[#DCE6EF] p-6 text-center text-sm text-slate-500">
            Branch Counsellor details have not been configured yet.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-[#DCE6EF] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-[#10243A]">SAC Committees and Members</h3>
            <p className="mt-1 text-xs text-slate-500">Create committees, rename them and manage their members.</p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            {studentCommittees.length > 0 && (
              <CommitteeDropdown
                committees={studentCommittees}
                value={selectedCommittee}
                label="Choose committee to manage"
                className="w-full sm:w-48"
                onChange={setSelectedCommittee}
              />
            )}
            <form onSubmit={submitCommittee} className="flex w-full gap-2 sm:w-auto">
            <input
              className={`${inputClass} sm:w-64`}
              placeholder="New committee name"
              value={committeeName}
              onChange={(event) => setCommitteeName(event.target.value)}
              required
            />
            <button className={`${primaryButton} shrink-0`} disabled={busy}>
              <Plus size={15} /> Add Committee
            </button>
            </form>
          </div>
        </div>

        {studentCommittees.length ? (
          <div className="grid gap-4">
            {studentCommittees
              .filter((committee) => String(committee.id) === String(selectedCommittee))
              .map((committee) => (
              <article
                key={committee.id}
                className="min-w-0 overflow-hidden rounded-xl border border-[#E3ECF3] bg-white"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-2 border-b border-[#EDF2F6] bg-[#F8FAFC] p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF6FC] text-[#00629B]">
                    <Users size={17} />
                  </span>
                  <input
                    aria-label={`Committee name for ${committee.name}`}
                    className={`${inputClass} min-w-[120px] flex-1 bg-white font-semibold`}
                    value={committeeEdits[committee.id] ?? committee.name}
                    onChange={(event) =>
                      setCommitteeEdits((prev) => ({ ...prev, [committee.id]: event.target.value }))
                    }
                  />
                  <span className="hidden rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500 sm:inline-flex">
                    {(committee.members || []).length} members
                  </span>
                  <button
                    type="button"
                    className={iconButton}
                    title="Save committee name"
                    aria-label={`Save ${committee.name}`}
                    onClick={async () => {
                      const result = await run(
                        () =>
                          updateStudentCommittee(committee.id, {
                            name: committeeEdits[committee.id] ?? committee.name,
                          }),
                        "Committee name updated."
                      );
                      if (result.success) {
                        setCommitteeEdits((prev) => {
                          const next = { ...prev };
                          delete next[committee.id];
                          return next;
                        });
                      }
                    }}
                  >
                    <Save size={14} />
                  </button>
                  <button
                    type="button"
                    className={dangerIconButton}
                    title="Delete committee"
                    aria-label={`Delete ${committee.name}`}
                    onClick={() => removeCommittee(committee)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="p-3">
                  {(committee.members || []).length ? (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {committee.members.map((member) => (
                        <div
                          key={member.id}
                          className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[#EDF2F6] bg-white p-2.5 transition hover:border-[#CDE7F4]"
                        >
                          <ProfileAvatar image={member.image} name={member.name} size="sm" />
                          <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#10243A]">
                            {member.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => startEditSacMember(committee, member)}
                            className="rounded-lg p-2 text-[#00629B] transition hover:bg-[#EAF6FC]"
                            title="Edit member"
                            aria-label={`Edit ${member.name}`}
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeSacMember(committee, member)}
                            className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
                            title="Remove member"
                            aria-label={`Remove ${member.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#DCE6EF] bg-[#FBFCFD] px-4 py-5 text-center">
                      <Users size={19} className="mx-auto text-slate-300" />
                      <p className="mt-2 text-xs text-slate-400">No members added to this committee yet.</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#DCE6EF] p-8 text-center">
            <ImageIcon size={24} className="mx-auto text-slate-300" />
            <p className="mt-2 text-sm font-medium text-[#10243A]">No SAC committees yet</p>
            <p className="mt-1 text-xs text-slate-500">Create your first committee using the field above.</p>
          </div>
        )}
      </section>
    </section>
  );
}
